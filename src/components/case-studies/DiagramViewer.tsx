"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { Dictionary } from "@/i18n/get-dictionary";

type Labels = Dictionary["caseStudy"]["diagram"];

type DiagramViewerProps = {
  caption: string;
  modalTitle: string;
  aspectClassName: string;
  labels: Labels;
  children: ReactNode;
  expandedContent: ReactNode;
};

const MIN_SCALE = 0.75;
const MAX_SCALE = 3;
const ZOOM_STEP = 0.25;
const PAN_STEP = 80;

const CENTER = { x: 0, y: 0 };

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function usePanZoom(
  stageRef: RefObject<HTMLDivElement | null>,
  alwaysDrag: boolean,
  plainWheelZoom: boolean
) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState(CENTER);
  const [dragging, setDragging] = useState(false);
  const [smooth, setSmooth] = useState(false);
  const dragOrigin = useRef(CENTER);
  const scaleRef = useRef(scale);

  useEffect(() => {
    scaleRef.current = scale;
  }, [scale]);

  const zoomTo = useCallback((next: number, animate = true) => {
    const clamped = clamp(Math.round(next * 100) / 100, MIN_SCALE, MAX_SCALE);
    setSmooth(animate);
    setScale(clamped);
    if (clamped <= 1) setOffset(CENTER);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    function onWheel(event: WheelEvent) {
      if (!plainWheelZoom && !event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      zoomTo(scaleRef.current + (event.deltaY < 0 ? 0.15 : -0.15), false);
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [stageRef, plainWheelZoom, zoomTo]);

  /** Keeps part of the diagram in view however far it is moved. */
  function moveTo(x: number, y: number) {
    const stage = stageRef.current;
    if (!stage) return;
    const maxX = (stage.clientWidth * scale) / 2;
    const maxY = (stage.clientHeight * scale) / 2;
    setOffset({ x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) });
  }

  function panBy(x: number, y: number) {
    setSmooth(true);
    moveTo(offset.x + x, offset.y + y);
  }

  const canDrag = alwaysDrag || scale > 1.01;

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !canDrag) return;
    setSmooth(false);
    setDragging(true);
    dragOrigin.current = {
      x: event.clientX - offset.x,
      y: event.clientY - offset.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    moveTo(
      event.clientX - dragOrigin.current.x,
      event.clientY - dragOrigin.current.y
    );
  }

  function endDrag() {
    if (dragging) setDragging(false);
  }

  return {
    scale,
    offset,
    dragging,
    smooth,
    canDrag,
    zoomTo,
    panBy,
    reset: () => zoomTo(1),
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onDoubleClick: () => zoomTo(scale > 1.05 ? 1 : 1.75),
    },
  };
}

type ControlButtonProps = {
  icon: IconName;
  label: string;
  onClick: () => void;
  /** Uses `aria-disabled` so the button keeps keyboard focus at the limit. */
  disabled?: boolean;
  className?: string;
};

function ControlButton({
  icon,
  label,
  onClick,
  disabled = false,
  className = "",
}: ControlButtonProps) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      aria-disabled={disabled}
      aria-label={label}
      title={label}
      className={`inline-flex size-11 items-center justify-center rounded-md border border-line bg-bg text-muted transition-colors hover:bg-surface-hover hover:text-fg aria-disabled:cursor-not-allowed aria-disabled:text-subtle/50 aria-disabled:hover:bg-bg ${className}`}
    >
      <Icon name={icon} size={16} />
    </button>
  );
}

type ControlPadProps = {
  labels: Labels;
  scale: number;
  zoomTo: (next: number) => void;
  panBy: (x: number, y: number) => void;
  reset: () => void;
  className?: string;
};

/**
 * Same layout as the Mermaid controls on GitHub: arrows around a reset button,
 * zoom on the right. Everything a drag or wheel does has a button here.
 */
function ControlPad({
  labels,
  scale,
  zoomTo,
  panBy,
  reset,
  className = "",
}: ControlPadProps) {
  return (
    <div
      role="group"
      aria-label={labels.controlsLabel}
      className={`grid shrink-0 grid-cols-3 gap-1 print:hidden ${className}`}
    >
      <ControlButton
        icon="chevronUp"
        label={labels.panUp}
        onClick={() => panBy(0, PAN_STEP)}
        className="col-start-2"
      />
      <ControlButton
        icon="zoomIn"
        label={labels.zoomIn}
        onClick={() => zoomTo(scale + ZOOM_STEP)}
        disabled={scale >= MAX_SCALE}
      />
      <ControlButton
        icon="chevronLeft"
        label={labels.panLeft}
        onClick={() => panBy(PAN_STEP, 0)}
      />
      <ControlButton icon="reset" label={labels.resetZoom} onClick={reset} />
      <ControlButton
        icon="chevronRight"
        label={labels.panRight}
        onClick={() => panBy(-PAN_STEP, 0)}
      />
      <ControlButton
        icon="chevronDown"
        label={labels.panDown}
        onClick={() => panBy(0, -PAN_STEP)}
        className="col-start-2"
      />
      <ControlButton
        icon="zoomOut"
        label={labels.zoomOut}
        onClick={() => zoomTo(scale - ZOOM_STEP)}
        disabled={scale <= MIN_SCALE}
      />
    </div>
  );
}

/**
 * GitHub-style pan/zoom/fullscreen wrapper for architecture diagrams.
 * Preserves native text selection at 100% and never hijacks normal page scroll.
 */
export function DiagramViewer({
  caption,
  modalTitle,
  aspectClassName,
  labels,
  children,
  expandedContent,
}: DiagramViewerProps) {
  const [expanded, setExpanded] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const {
    scale,
    offset,
    dragging,
    smooth,
    canDrag,
    zoomTo,
    panBy,
    reset,
    handlers,
  } = usePanZoom(stageRef, false, false);

  return (
    <>
      <figure className="relative mt-8 overflow-hidden rounded-sm border border-line bg-surface">
        <ControlButton
          icon="expand"
          label={labels.expand}
          onClick={() => setExpanded(true)}
          className="absolute top-3 right-3 z-10 print:hidden"
        />

        <div
          ref={stageRef}
          {...handlers}
          data-cursor-off
          className={`relative overflow-hidden px-2 pt-16 pb-4 sm:px-6 sm:pb-6 ${
            canDrag ? "touch-none" : "touch-pan-y"
          } ${
            dragging
              ? "cursor-grabbing select-none"
              : canDrag
                ? "cursor-grab"
                : "cursor-default"
          }`}
        >
          <div className={`relative w-full ${aspectClassName}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                style={{
                  width: `${scale * 100}%`,
                  transform: `translate(${offset.x}px, ${offset.y}px)`,
                }}
                className={`shrink-0 ${
                  smooth
                    ? "motion-safe:transition-[width,transform] motion-safe:duration-200 motion-safe:ease-out-soft"
                    : ""
                }`}
              >
                {children}
              </div>
            </div>
          </div>
        </div>

        <figcaption className="relative flex flex-col gap-4 border-t border-line bg-surface px-4 py-3.5 font-mono text-xs leading-relaxed text-subtle sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
          <div className="space-y-2">
            <p>{caption}</p>
            <p className="print:hidden">{labels.hint}</p>
          </div>
          <ControlPad
            labels={labels}
            scale={scale}
            zoomTo={zoomTo}
            panBy={panBy}
            reset={reset}
            className="self-end"
          />
        </figcaption>
      </figure>

      {expanded && (
        <DiagramDialog
          title={modalTitle}
          labels={labels}
          onClose={() => setExpanded(false)}
        >
          {expandedContent}
        </DiagramDialog>
      )}
    </>
  );
}

type DiagramDialogProps = {
  title: string;
  labels: Labels;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Native modal `<dialog>`: the browser keeps focus inside, closes on Escape
 * and returns focus to the button that opened it.
 */
function DiagramDialog({
  title,
  labels,
  onClose,
  children,
}: DiagramDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scale, offset, dragging, smooth, zoomTo, panBy, reset, handlers } =
    usePanZoom(stageRef, true, true);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto h-[calc(100dvh-1.5rem)] max-h-[54rem] w-[calc(100%-1.5rem)] max-w-7xl overflow-hidden rounded-md border border-line bg-surface text-fg shadow-2xl backdrop:bg-bg/85 sm:h-[88dvh] sm:w-[calc(100%-3rem)]"
    >
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-4 py-2.5">
          <div className="min-w-0 font-mono text-xs">
            <p className="font-medium">{title}</p>
            <p className="hidden text-subtle sm:block">{labels.modalHint}</p>
          </div>
          <ControlButton
            icon="close"
            label={labels.closeModal}
            onClick={() => dialogRef.current?.close()}
          />
        </div>

        <div
          ref={stageRef}
          {...handlers}
          className={`flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-4 sm:p-8 ${
            dragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          <div
            style={{
              width: `${scale * 100}%`,
              maxWidth: `${Math.round(scale * 1200)}px`,
              transform: `translate(${offset.x}px, ${offset.y}px)`,
            }}
            className={`shrink-0 ${
              smooth
                ? "motion-safe:transition-[width,max-width,transform] motion-safe:duration-200 motion-safe:ease-out-soft"
                : ""
            }`}
          >
            {children}
          </div>
        </div>

        <ControlPad
          labels={labels}
          scale={scale}
          zoomTo={zoomTo}
          panBy={panBy}
          reset={reset}
          className="border-t border-line p-2 max-sm:flex max-sm:justify-between sm:absolute sm:right-4 sm:bottom-4 sm:border-0 sm:p-0"
        />
      </div>
    </dialog>
  );
}
