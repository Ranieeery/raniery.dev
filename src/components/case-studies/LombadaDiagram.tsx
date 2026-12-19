import type { CaseStudyCopy } from "@/content/case-studies/types";
import type { Dictionary } from "@/i18n/get-dictionary";
import { DiagramViewer } from "./DiagramViewer";

type LombadaDiagramProps = {
  title: string;
  ariaLabel: string;
  caption: string;
  labels: CaseStudyCopy["architecture"]["diagram"];
  controls: Dictionary["caseStudy"]["diagram"];
};

/**
 * Architecture diagram for Lombada: three columns on desktop (md+) and a
 * vertical flow on mobile. Each arrow is a real call, from who starts it to
 * who receives it. The API only signs upload URLs, so it has no arrow to R2;
 * covers are read by the Next.js image optimizer.
 */
export function LombadaDiagram({
  title,
  ariaLabel,
  caption,
  labels,
  controls,
}: LombadaDiagramProps) {
  return (
    <DiagramViewer
      caption={caption}
      modalTitle={title}
      aspectClassName="aspect-[356/612] md:aspect-[950/438] print:aspect-[950/438]"
      labels={controls}
      expandedContent={
        <>
          <DesktopDiagram
            ariaLabel={ariaLabel}
            labels={labels}
            idPrefix="lombada-modal"
          />
          <MobileDiagram
            ariaLabel={ariaLabel}
            labels={labels}
            idPrefix="lombada-modal"
          />
        </>
      }
    >
      <DesktopDiagram
        ariaLabel={ariaLabel}
        labels={labels}
        idPrefix="lombada-inline"
      />
      <MobileDiagram
        ariaLabel={ariaLabel}
        labels={labels}
        idPrefix="lombada-inline"
      />
    </DiagramViewer>
  );
}

type VariantProps = {
  ariaLabel: string;
  labels: CaseStudyCopy["architecture"]["diagram"];
  idPrefix: string;
};

function DesktopDiagram({ ariaLabel, labels: t, idPrefix }: VariantProps) {
  const arrow = `${idPrefix}-arr-d`;
  const column = { w: 205, h: 72 };

  return (
    <svg
      viewBox="0 0 950 438"
      role="img"
      aria-label={ariaLabel}
      className="hidden h-auto w-full md:block print:block"
    >
      <ArrowMarker id={arrow} />

      {/* Browser -> Next.js, API, Google, R2 */}
      <Edge d="M112 240 V108 Q112 98 122 98 H383" arrow={arrow} />
      <Edge d="M215 276 H383" arrow={arrow} />
      <Edge d="M112 312 V394 Q112 404 122 404 H733" arrow={arrow} />
      <Edge d="M75 240 V44 Q75 34 85 34 H733" arrow={arrow} dashed />
      {/* Next.js -> API, R2, Sentry */}
      <Edge d="M487 124 V238" arrow={arrow} />
      <Edge d="M590 74 H733" arrow={arrow} />
      <Edge
        d="M590 108 H652 Q662 108 662 118 V154 Q662 164 672 164 H733"
        arrow={arrow}
      />
      {/* API -> OpenTelemetry + Sentry, PostgreSQL, Google */}
      <Edge
        d="M590 260 H652 Q662 260 662 250 V200 Q662 190 672 190 H733"
        arrow={arrow}
      />
      <Edge d="M590 290 H733" arrow={arrow} />
      <Edge d="M530 312 V364 Q530 374 540 374 H733" arrow={arrow} />

      <EdgeLabel x={248} y={98} text={t.edgeHttps} />
      <EdgeLabel x={299} y={276} text={t.edgeRest} />
      <EdgeLabel x={340} y={404} text={t.edgeLogin} />
      <EdgeLabel x={248} y={34} text={t.edgeUpload} />
      <EdgeLabel x={487} y={181} text={t.edgeSsr} />
      <EdgeLabel x={658} y={74} text={t.edgeCovers} />
      <EdgeLabel x={662} y={136} text={t.edgeErrors} />
      <EdgeLabel x={662} y={225} text={t.edgeObs} />
      <EdgeLabel x={658} y={290} text={t.edgeSql} />
      <EdgeLabel x={634} y={374} text={t.edgeAuth} />

      <Node
        {...column}
        x={10}
        y={240}
        title={t.browserTitle}
        sub={t.browserSub}
      />
      <Node {...column} x={385} y={52} title={t.webTitle} sub={t.webSub} />
      <Node
        {...column}
        x={385}
        y={240}
        title={t.apiTitle}
        sub={t.apiSub}
        accent
      />
      <Node
        {...column}
        x={735}
        y={18}
        title={t.storageTitle}
        sub={t.storageSub}
      />
      <Node {...column} x={735} y={140} title={t.obsTitle} sub={t.obsSub} />
      <Node
        {...column}
        x={735}
        y={240}
        title={t.dbTitle}
        sub={t.dbSub}
        accent
      />
      <Node {...column} x={735} y={352} title={t.authTitle} sub={t.authSub} />
    </svg>
  );
}

function MobileDiagram({ ariaLabel, labels: t, idPrefix }: VariantProps) {
  const arrow = `${idPrefix}-arr-m`;

  return (
    <svg
      viewBox="0 0 356 612"
      role="img"
      aria-label={ariaLabel}
      className="block h-auto w-full md:hidden print:hidden"
    >
      <ArrowMarker id={arrow} />

      {/* Browser -> Next.js, API, Google (inner rail), R2 (outer rail) */}
      <Edge d="M241 70 V116" arrow={arrow} />
      <Edge d="M100 70 V222" arrow={arrow} />
      <Edge d="M46 54 H42 Q34 54 34 62 V351 Q34 359 42 359 H44" arrow={arrow} />
      <Edge
        d="M46 30 H16 Q8 30 8 38 V510 Q8 518 16 518 H119 Q127 518 127 526 V540"
        arrow={arrow}
        dashed
      />
      {/* Next.js -> API, Sentry (middle rail), R2 (outer rail) */}
      <Edge d="M241 176 V222" arrow={arrow} />
      <Edge
        d="M322 156 H331 Q339 156 339 164 V457 Q339 465 331 465 H252"
        arrow={arrow}
      />
      <Edge
        d="M322 138 H340 Q348 138 348 146 V563 Q348 571 340 571 H224"
        arrow={arrow}
      />
      {/* API -> Google, PostgreSQL, OpenTelemetry (inner rail) */}
      <Edge d="M105 282 V328" arrow={arrow} />
      <Edge d="M246 282 V328" arrow={arrow} />
      <Edge
        d="M322 253 Q330 253 330 261 V404 Q330 412 322 412 H178 Q170 412 170 420 V434"
        arrow={arrow}
      />

      <EdgeLabel compact x={241} y={92} text={t.edgeHttps} />
      <EdgeLabel compact x={100} y={147} text={t.edgeRest} />
      <EdgeLabel compact x={241} y={198} text={t.edgeSsr} />
      <EdgeLabel compact x={34} y={304} text={t.edgeLogin} />
      <EdgeLabel compact x={105} y={304} text={t.edgeAuth} />
      <EdgeLabel compact x={246} y={304} text={t.edgeSql} />
      <EdgeLabel compact x={252} y={412} text={t.edgeObs} />
      <EdgeLabel compact x={298} y={465} text={t.edgeErrors} />
      <EdgeLabel compact x={290} y={571} text={t.edgeCovers} />
      <EdgeLabel compact x={140} y={516} text={t.edgeUpload} />

      <Node
        compact
        x={46}
        y={12}
        w={276}
        h={58}
        title={t.browserTitle}
        sub={t.browserSub}
      />
      <Node
        compact
        x={160}
        y={118}
        w={162}
        h={58}
        title={t.webTitle}
        sub={t.webSub}
      />
      <Node
        compact
        x={46}
        y={224}
        w={276}
        h={58}
        title={t.apiTitle}
        sub={t.apiSub}
        accent
      />
      <Node
        compact
        x={46}
        y={330}
        w={118}
        h={58}
        title={t.authTitle}
        sub={t.authSub}
      />
      <Node
        compact
        x={170}
        y={330}
        w={152}
        h={58}
        title={t.dbTitle}
        sub={t.dbSub}
        accent
      />
      <Node
        compact
        x={76}
        y={436}
        w={174}
        h={58}
        title={t.obsTitle}
        sub={t.obsSub}
      />
      <Node
        compact
        x={32}
        y={542}
        w={190}
        h={58}
        title={t.storageTitle}
        sub={t.storageSub}
      />
    </svg>
  );
}

function ArrowMarker({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 8 8"
        refX="7"
        refY="4"
        markerWidth="6"
        markerHeight="6"
        orient="auto"
      >
        <path
          d="M1 1.2 L7 4 L1 6.8"
          fill="none"
          stroke="var(--fg-subtle)"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
    </defs>
  );
}

type EdgeProps = {
  d: string;
  arrow: string;
  /** Admin-only flow: the one dashed, moving line. */
  dashed?: boolean;
};

function Edge({ d, arrow, dashed }: EdgeProps) {
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--fg-subtle)"
      strokeWidth="1.4"
      strokeDasharray={dashed ? "4 4" : undefined}
      className={dashed ? "diagram-flow" : undefined}
      markerEnd={`url(#${arrow})`}
    />
  );
}

type EdgeLabelProps = { x: number; y: number; text: string; compact?: boolean };

/** Width of a JetBrains Mono character, relative to the font size. */
const MONO_WIDTH = 0.6;

function EdgeLabel({ x, y, text, compact }: EdgeLabelProps) {
  const fontSize = compact ? 11.2 : 13;
  const width = text.length * fontSize * MONO_WIDTH + (compact ? 12 : 16);
  const height = compact ? 20 : 26;

  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - height / 2}
        width={width}
        height={height}
        rx={4}
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth={1}
      />
      <text
        x={x}
        y={y + fontSize * 0.35}
        textAnchor="middle"
        fill="var(--fg-muted)"
        fontSize={fontSize}
        className="font-mono"
      >
        {text}
      </text>
    </g>
  );
}

type NodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  accent?: boolean;
  compact?: boolean;
};

function Node({ x, y, w, h, title, sub, accent, compact }: NodeProps) {
  const cx = x + w / 2;
  const cy = y + h / 2;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill="var(--bg)"
        stroke={accent ? "var(--accent)" : "var(--border)"}
        strokeWidth={accent ? 1.85 : 1.25}
      />
      <text
        x={cx}
        y={cy - (compact ? 4 : 5)}
        textAnchor="middle"
        fill="var(--fg)"
        fontSize={compact ? 12 : 16}
        className="font-mono font-medium"
      >
        {title}
      </text>
      <text
        x={cx}
        y={cy + (compact ? 14 : 17)}
        textAnchor="middle"
        fill="var(--fg-subtle)"
        fontSize={compact ? 11.2 : 13}
        className="font-mono"
      >
        {sub}
      </text>
    </g>
  );
}
