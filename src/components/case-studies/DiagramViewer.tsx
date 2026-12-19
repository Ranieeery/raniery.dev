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
import { Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/i18n/get-dictionary";

type DiagramViewerProps = {
  caption: string;
  modalTitle: string;
  aspectClassName: string;
  labels: Dictionary["caseStudy"]["diagram"];
  children: ReactNode;
  expandedContent: ReactNode;
};

const MIN_SCALE = 0.75;
const MAX_SCALE = 3;
const STEP = 0.25;

function clampScale(value: number): number {
  return Math.min(
    MAX_SCALE,
    Math.max(MIN_SCALE, Math.round(value * 100) / 100)
  );
}

function usePanZoom(
  stageRef: RefObject<HTMLDivElement | null>,
  alwaysPan: boolean,
  plainWheelZoom: boolean
) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [smooth, setSmooth] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0 });
  const scaleRef = useRef(scale);

  useEffect(() => {
    scaleRef.current = scale;
  }, [scale]);

  const zoomTo = useCallback((next: number, animate = true) => {
    const clamped = clampScale(next);
    setSmooth(animate);
    setScale(clamped);
    if (clamped <= 1) setOffset({ x: 0, y: 0 });
  }, []);

  const reset = useCallback(() => {
    setSmooth(true);
    setScale(1);
    setOffset({ x: 0, y: 0 });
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

  const canPan = alwaysPan || scale > 1.01;

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !canPan) return;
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
    setOffset({
      x: event.clientX - dragOrigin.current.x,
      y: event.clientY - dragOrigin.current.y,
    });
  }

  function endDrag() {
    if (dragging) setDragging(false);
  }

  function onDoubleClick() {
    zoomTo(scale > 1.05 ? 1 : 1.75, true);
  }

  return {
    scale,
    offset,
    dragging,
    smooth,
    canPan,
    zoomIn: () => zoomTo(scale + STEP, true),
    zoomOut: () => zoomTo(scale - STEP, true),
    reset,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onDoubleClick,
    },
  };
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
  const expandBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const inlineStageRef = useRef<HTMLDivElement>(null);

  const {
    scale,
    offset,
    dragging,
    smooth,
    canPan,
    zoomIn,
    zoomOut,
    reset,
    handlers,
  } = usePanZoom(inlineStageRef, false, false);

  const closeModal = useCallback(() => {
    setExpanded(false);
    requestAnimationFrame(() => expandBtnRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded, closeModal]);

  return (
    <>
      <figure className="relative mt-8 overflow-hidden rounded-sm border border-line bg-surface">
        <div
          role="toolbar"
          aria-label={labels.controlsLabel}
          className="absolute top-3 right-3 z-10 inline-flex items-center gap-0.5 rounded-md border border-line bg-bg/95 p-1 shadow-sm"
        >
          <button
            type="button"
            onClick={zoomOut}
            disabled={scale <= MIN_SCALE}
            aria-label={labels.zoomOut}
            title={labels.zoomOut}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm font-mono text-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:cursor-not-allowed disabled:opacity-35"
          >
            −
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label={labels.resetZoom}
            title={labels.resetZoom}
            className="inline-flex h-11 min-w-13 cursor-pointer items-center justify-center rounded-sm px-2 font-mono text-xs text-muted transition-colors hover:bg-surface-hover hover:text-fg"
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            type="button"
            onClick={zoomIn}
            disabled={scale >= MAX_SCALE}
            aria-label={labels.zoomIn}
            title={labels.zoomIn}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm font-mono text-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:cursor-not-allowed disabled:opacity-35"
          >
            +
          </button>
          <span aria-hidden className="mx-0.5 h-5 w-px bg-line" />
          <button
            ref={expandBtnRef}
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={labels.expand}
            title={labels.expand}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg"
          >
            <Icon name="expand" size={16} />
          </button>
        </div>

        <div
          ref={inlineStageRef}
          {...handlers}
          className={`relative overflow-hidden px-4 pt-18 pb-4 sm:px-6 sm:pt-18 sm:pb-6 ${
            canPan ? "touch-none" : "touch-pan-y"
          } ${
            dragging
              ? "cursor-grabbing select-none"
              : canPan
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

        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line px-4 py-3.5 font-mono text-xs text-subtle sm:px-6">
          <span>{caption}</span>
          <span>{labels.hint}</span>
        </figcaption>
      </figure>

      {expanded && (
        <ExpandedDiagramModal
          title={modalTitle}
          labels={labels}
          closeBtnRef={closeBtnRef}
          onClose={closeModal}
        >
          {expandedContent}
        </ExpandedDiagramModal>
      )}
    </>
  );
}

type ExpandedDiagramModalProps = {
  title: string;
  labels: Dictionary["caseStudy"]["diagram"];
  closeBtnRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  children: ReactNode;
};

function ExpandedDiagramModal({
  title,
  labels,
  closeBtnRef,
  onClose,
  children,
}: ExpandedDiagramModalProps) {
  const modalStageRef = useRef<HTMLDivElement>(null);
  const { scale, offset, dragging, smooth, zoomIn, zoomOut, reset, handlers } =
    usePanZoom(modalStageRef, true, true);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/85 p-3 sm:p-6"
    >
      <div className="flex h-[min(88dvh,54rem)] w-full max-w-7xl flex-col overflow-hidden rounded-md border border-line bg-surface shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg px-4 py-2.5">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium text-fg">{title}</p>
            <p className="hidden font-mono text-xs text-subtle sm:block">
              {labels.modalHint}
            </p>
          </div>
          <div
            role="toolbar"
            aria-label={labels.controlsLabel}
            className="inline-flex items-center gap-0.5"
          >
            <button
              type="button"
              onClick={zoomOut}
              disabled={scale <= MIN_SCALE}
              aria-label={labels.zoomOut}
              title={labels.zoomOut}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm font-mono text-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:cursor-not-allowed disabled:opacity-35"
            >
              −
            </button>
            <button
              type="button"
              onClick={reset}
              aria-label={labels.resetZoom}
              title={labels.resetZoom}
              className="inline-flex h-11 min-w-13 cursor-pointer items-center justify-center rounded-sm px-2 font-mono text-xs text-muted transition-colors hover:bg-surface-hover hover:text-fg"
            >
              {Math.round(scale * 100)}%
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={scale >= MAX_SCALE}
              aria-label={labels.zoomIn}
              title={labels.zoomIn}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm font-mono text-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg disabled:cursor-not-allowed disabled:opacity-35"
            >
              +
            </button>
            <span aria-hidden className="mx-1 h-5 w-px bg-line" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={labels.closeModal}
              title={labels.closeModal}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        </div>

        <div
          ref={modalStageRef}
          {...handlers}
          className={`flex flex-1 touch-none items-center justify-center overflow-hidden p-4 sm:p-8 ${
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
      </div>
    </div>
  );
}
