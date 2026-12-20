/**
 * Prints `/[lang]/resume` to the PDFs in `public/cv/`, with the Chrome or Edge
 * already installed. Run it through `npm run resume`, which builds first.
 * Set `CHROME_PATH` if the browser is somewhere else.
 */
import { execFile } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import next from "next";

const locales = ["pt", "en"];
const maxPages = 1;

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((file) => file && existsSync(file));

if (!browser) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

/** A PDF text string in UTF-16BE, so accents survive. */
function pdfString(value) {
  const utf16 = Buffer.from(value, "utf16le").swap16().toString("hex");
  return `<FEFF${utf16.toUpperCase()}>`;
}

/**
 * Chrome leaves the PDF's author empty. Appends an incremental update that
 * rewrites the document information dictionary with `/Author` added.
 */
function withAuthor(pdf, author) {
  const text = pdf.toString("latin1");
  const trailer = text.slice(text.lastIndexOf("trailer"));
  const size = /\/Size (\d+)/.exec(trailer)?.[1];
  const root = /\/Root (\d+ \d+ R)/.exec(trailer)?.[1];
  const info = /\/Info (\d+) 0 R/.exec(trailer)?.[1];
  const previous = /startxref\s+(\d+)/.exec(trailer)?.[1];
  const dict = new RegExp(
    `\\n${info} 0 obj\\s*(<<[\\s\\S]*?>>)\\s*endobj`
  ).exec(text)?.[1];
  if (!size || !root || !info || !previous || !dict) {
    throw new Error("Unexpected PDF structure: cannot set the author.");
  }

  const object = `${info} 0 obj\n${dict.slice(0, -2)}\n/Author ${pdfString(author)}>>\nendobj\n`;
  const objectOffset = pdf.length + 1;
  const xrefOffset = objectOffset + Buffer.byteLength(object, "latin1");
  const update =
    `\n${object}xref\n0 1\n0000000000 65535 f \n${info} 1\n${String(objectOffset).padStart(10, "0")} 00000 n \n` +
    `trailer\n<</Size ${size} /Root ${root} /Info ${info} 0 R /Prev ${previous}>>\n` +
    `startxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.concat([pdf, Buffer.from(update, "latin1")]);
}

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
    const url = `http://127.0.0.1:${port}/${locale}/resume`;
    const html = await (await fetch(url)).text();
    const author = /<meta name="author" content="([^"]+)"/.exec(html)?.[1];
    if (!author) throw new Error(`No author meta tag in ${url}.`);

    const args = [
      "--headless",
      "--disable-gpu",
      "--no-first-run",
      "--disable-extensions",
      "--disable-background-networking",
      `--user-data-dir=${path.join(temp, "profile")}`,
      "--no-pdf-header-footer",
      `--print-to-pdf=${output}`,
      url,
    ];
    // The browser sometimes hangs on exit: fail instead of waiting forever.
    await promisify(execFile)(browser, args, { timeout: 60_000 });

    const pdf = readFileSync(output);
    const pages = pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length ?? 0;
    if (pages < 1 || pages > maxPages) {
      throw new Error(
        `The ${locale} resume has ${pages} pages; the limit is ${maxPages}. Check src/content/resume/${locale}.ts.`
      );
    }

    writeFileSync(target, withAuthor(pdf, author));
    console.log(`${target}: ${pages} page(s)`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 5 });
  server.close();
  await app.close();
}
process.exit();
