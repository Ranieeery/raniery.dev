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
 * Responsive flowchart SVG architecture diagram for Lombada:
 * horizontal on desktop (md+) and vertical on mobile, wrapped with GitHub-style
 * pan, zoom, and fullscreen controls.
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
      aspectClassName="aspect-[360/720] md:aspect-[1200/500] print:aspect-[1200/500]"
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

function DesktopDiagram({ ariaLabel, labels, idPrefix }: VariantProps) {
  const arrowId = `${idPrefix}-arr-d`;

  return (
    <svg
      viewBox="0 0 1200 500"
      role="img"
      aria-label={ariaLabel}
      className="hidden h-auto w-full md:block print:block"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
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

      {/* 1. Browser -> Next.js */}
      <path
        d="M126 168 V108 Q126 98 136 98 H302"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 2. Next.js -> API */}
      <path
        d="M524 98 H646 Q656 98 656 108 V164"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 3. Browser -> API (straight) */}
      <path
        d="M236 212 H594"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 4. API -> Google Identity */}
      <path
        d="M750 166 V72 Q750 62 760 62 H962"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 5. API -> PostgreSQL (straight) */}
      <path
        d="M820 190 H962"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 6. API -> OTel + Sentry */}
      <path
        d="M760 256 V298 Q760 308 770 308 H962"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 7. API -> Cloudflare R2 (RBAC URL) */}
      <path
        d="M684 256 V398 Q684 408 694 408 H962"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* 8. Browser -> Cloudflare R2 (direct PUT by admin) */}
      <path
        d="M126 254 V438 Q126 448 136 448 H962"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />

      {/* Edge labels */}
      <EdgeLabel x={213} y={98} text={labels.edgeHttps} />
      <EdgeLabel x={592} y={98} text={labels.edgeSsr} />
      <EdgeLabel x={415} y={212} text={labels.edgeRest} />
      <EdgeLabel x={856} y={62} text={labels.edgeAuth} />
      <EdgeLabel x={886} y={190} text={labels.edgeSql} />
      <EdgeLabel x={864} y={308} text={labels.edgeObs} />
      <EdgeLabel x={824} y={408} text={labels.edgePresign} />
      <EdgeLabel x={415} y={448} text={labels.edgeUpload} />

      {/* Nodes */}
      <DiagramNode
        x={16}
        y={168}
        w={220}
        h={86}
        title={labels.browserTitle}
        sub={labels.browserSub}
      />
      <DiagramNode
        x={304}
        y={54}
        w={220}
        h={86}
        title={labels.webTitle}
        sub={labels.webSub}
      />
      <DiagramNode
        x={596}
        y={166}
        w={224}
        h={90}
        title={labels.apiTitle}
        sub={labels.apiSub}
        accent
      />
      <DiagramNode
        x={964}
        y={22}
        w={220}
        h={80}
        title={labels.authTitle}
        sub={labels.authSub}
      />
      <DiagramNode
        x={964}
        y={148}
        w={220}
        h={84}
        title={labels.dbTitle}
        sub={labels.dbSub}
        accent
      />
      <DiagramNode
        x={964}
        y={268}
        w={220}
        h={80}
        title={labels.obsTitle}
        sub={labels.obsSub}
      />
      <DiagramNode
        x={964}
        y={388}
        w={220}
        h={84}
        title={labels.storageTitle}
        sub={labels.storageSub}
      />
    </svg>
  );
}

function MobileDiagram({ ariaLabel, labels, idPrefix }: VariantProps) {
  const arrowId = `${idPrefix}-arr-m`;

  return (
    <svg
      viewBox="0 0 360 720"
      role="img"
      aria-label={ariaLabel}
      className="block h-auto w-full md:hidden print:hidden"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M1 1.2 L7 4 L1 6.8"
            fill="none"
            stroke="var(--fg-subtle)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {/* Browser -> Next.js */}
      <path
        d="M116 84 V142"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.35"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* Next.js -> API */}
      <path
        d="M116 210 V272"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.35"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* Browser -> API (direct REST) */}
      <path
        d="M260 84 V272"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.35"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* Browser -> R2 (left rail, direct PUT) */}
      <path
        d="M52 50 H20 Q12 50 12 58 V660 Q12 668 20 668 H62"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.35"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* API -> PostgreSQL */}
      <path
        d="M196 346 V402"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.35"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* API -> Google Identity */}
      <path
        d="M112 346 V374 Q112 380 106 380 H56 Q48 380 48 388 V530 Q48 538 56 538 H62"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.25"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* API -> OTel + Sentry */}
      <path
        d="M312 346 V508 Q312 516 304 516 H276 V526"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.25"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />
      {/* API -> R2 (right rail, RBAC URL) */}
      <path
        d="M332 310 H342 Q348 310 348 318 V660 Q348 668 340 668 H326"
        fill="none"
        stroke="var(--fg-subtle)"
        strokeWidth="1.35"
        strokeDasharray="4 4"
        className="diagram-flow"
        markerEnd={`url(#${arrowId})`}
      />

      {/* Edge labels */}
      <EdgeLabel x={116} y={112} text={labels.edgeHttps} compact />
      <EdgeLabel x={116} y={242} text={labels.edgeSsr} compact />
      <EdgeLabel x={260} y={176} text={labels.edgeRest} compact />
      <EdgeLabel x={196} y={374} text={labels.edgeSql} compact />
      <EdgeLabel x={194} y={616} text={labels.edgeUpload} compact />

      {/* Nodes */}
      <DiagramNode
        x={54}
        y={16}
        w={256}
        h={68}
        title={labels.browserTitle}
        sub={labels.browserSub}
        compact
      />
      <DiagramNode
        x={34}
        y={144}
        w={164}
        h={66}
        title={labels.webTitle}
        sub={labels.webSub}
        compact
      />
      <DiagramNode
        x={64}
        y={274}
        w={268}
        h={72}
        title={labels.apiTitle}
        sub={labels.apiSub}
        accent
        compact
      />
      <DiagramNode
        x={76}
        y={404}
        w={216}
        h={68}
        title={labels.dbTitle}
        sub={labels.dbSub}
        accent
        compact
      />
      <DiagramNode
        x={64}
        y={528}
        w={130}
        h={62}
        title={labels.authTitle}
        sub={labels.authSub}
        compact
      />
      <DiagramNode
        x={204}
        y={528}
        w={130}
        h={62}
        title={labels.obsTitle}
        sub={labels.obsSub}
        compact
      />
      <DiagramNode
        x={64}
        y={638}
        w={260}
        h={62}
        title={labels.storageTitle}
        sub={labels.storageSub}
        compact
      />
    </svg>
  );
}

type EdgeLabelProps = {
  x: number;
  y: number;
  text: string;
  compact?: boolean;
};

function EdgeLabel({ x, y, text, compact }: EdgeLabelProps) {
  const charWidth = compact ? 6.2 : 8.1;
  const width = Math.max(compact ? 54 : 64, text.length * charWidth + 22);
  const height = compact ? 20 : 28;

  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - height / 2}
        width={width}
        height={height}
        rx={compact ? 4 : 5}
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth={1}
      />
      <text
        x={x}
        y={y + (compact ? 3.5 : 4.5)}
        textAnchor="middle"
        fill="var(--fg-muted)"
        className={
          compact ? "font-mono text-[10px]" : "font-mono text-[12.5px]"
        }
      >
        {text}
      </text>
    </g>
  );
}

type DiagramNodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  accent?: boolean;
  compact?: boolean;
};

function DiagramNode({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent,
  compact,
}: DiagramNodeProps) {
  const cx = x + w / 2;
  const titleY = y + h / 2 - (compact ? 4 : 6);
  const subY = y + h / 2 + (compact ? 14 : 17);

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
        y={titleY}
        textAnchor="middle"
        fill="var(--fg)"
        className={
          compact
            ? "font-mono text-[11.5px] font-semibold"
            : "font-mono text-[15px] font-semibold"
        }
      >
        {title}
      </text>
      <text
        x={cx}
        y={subY}
        textAnchor="middle"
        fill="var(--fg-subtle)"
        className={compact ? "font-mono text-[9.5px]" : "font-mono text-[12px]"}
      >
        {sub}
      </text>
    </g>
  );
}
