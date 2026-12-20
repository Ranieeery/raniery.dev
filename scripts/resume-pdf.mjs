/**
 * Prints `/[lang]/resume` to the PDFs in `public/cv/`, with the Chrome or Edge
 * already installed. Run it through `npm run resume`, which builds first.
 * Set `CHROME_PATH` if the browser is somewhere else.
 */
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { copyFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import next from "next";

const locales = ["pt", "en"];
const maxPages = 2;

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((file) => file && existsSync(file));

if (!browser) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

const app = next({ dev: false });
await app.prepare();
const server = createServer(app.getRequestHandler());
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const temp = mkdtempSync(path.join(tmpdir(), "resume-"));

try {
  for (const locale of locales) {
    const output = path.join(temp, `${locale}.pdf`);
    const target = `public/cv/raniery-goulart-cv-${locale}.pdf`;

    const args = [
      "--headless",
      "--disable-gpu",
      "--no-first-run",
      "--disable-extensions",
      "--disable-background-networking",
      `--user-data-dir=${path.join(temp, "profile")}`,
      "--no-pdf-header-footer",
      `--print-to-pdf=${output}`,
      `http://127.0.0.1:${port}/${locale}/resume`,
    ];
    // The browser sometimes hangs on exit: fail instead of waiting forever.
    await promisify(execFile)(browser, args, { timeout: 60_000 });

    const pages =
      readFileSync(output, "latin1").match(/\/Type \/Page\b/g)?.length ?? 0;
    if (pages < 1 || pages > maxPages) {
      throw new Error(
        `The ${locale} resume has ${pages} pages; the limit is ${maxPages}. Check src/content/resume/${locale}.ts.`
      );
    }

    await copyFile(output, target);
    console.log(`${target}: ${pages} page(s)`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 5 });
  server.close();
  await app.close();
}
process.exit();
