import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { SweaterCraftCanvas, THEME_OPTIONS } from './components/SweaterCraftCanvas';
import { SWEATER_COLOR_OPTIONS } from './components/SweaterVector';
import { PATCH_PACK_OPTIONS } from './components/patchPalettes';
import type {
  HostContext,
  HostTier,
  KnitPattern,
  LayoutMode,
  PaperSize,
  PatchCutStyle,
  PatchPackId,
  SweaterColorId,
  SweaterStyle,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface SweaterCraftFormState extends Record<string, unknown> {
  title: string;
  subtitle: string;
  showNameLine: boolean;
  layoutMode: LayoutMode;
  sweaterStyle: SweaterStyle;
  knitPattern: KnitPattern;
  sweaterColor: SweaterColorId;
  patchPack: PatchPackId;
  showSweaterCutLine: boolean;
  patchCutStyle: PatchCutStyle;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'cut-and-paste-sweater-craft-maker';
const TOOL_TITLE = 'Cut & Paste Sweater Craft Maker';
const TOOL_SUBTITLE = 'Customize sweater styles, patch themes, layout & print themes';

const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: SweaterCraftFormState = {
  title: 'Cut & Paste Sweater Craft',
  subtitle: 'Cut out the pictures and paste them onto the sweater!',
  showNameLine: true,
  layoutMode: 'single-sheet',
  sweaterStyle: 'crewneck',
  knitPattern: 'ribbed',
  sweaterColor: 'lavender',
  patchPack: 'fairy-tale',
  showSweaterCutLine: true,
  patchCutStyle: 'contour',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_SWEATER_STYLES = new Set<SweaterStyle>(['crewneck', 'turtleneck', 'cardigan']);
const VALID_KNIT_PATTERNS = new Set<KnitPattern>(['ribbed', 'cable', 'argyle', 'smooth']);
const VALID_SWEATER_COLORS = new Set<SweaterColorId>(
  SWEATER_COLOR_OPTIONS.map((option) => option.id)
);
const VALID_PATCH_PACKS = new Set<PatchPackId>(
  PATCH_PACK_OPTIONS.map((option) => option.id)
);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: SweaterCraftFormState
): SweaterCraftFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 60) : defaults.title;
  const subtitle =
    typeof raw.subtitle === 'string' ? raw.subtitle.slice(0, 90) : defaults.subtitle;
  const showNameLine =
    typeof raw.showNameLine === 'boolean' ? raw.showNameLine : defaults.showNameLine;
  const layoutMode: LayoutMode =
    raw.layoutMode === 'single-sheet' || raw.layoutMode === 'two-page-kit'
      ? raw.layoutMode
      : defaults.layoutMode;
  const sweaterStyle: SweaterStyle =
    typeof raw.sweaterStyle === 'string' &&
    VALID_SWEATER_STYLES.has(raw.sweaterStyle as SweaterStyle)
      ? (raw.sweaterStyle as SweaterStyle)
      : defaults.sweaterStyle;
  const knitPattern: KnitPattern =
    typeof raw.knitPattern === 'string' &&
    VALID_KNIT_PATTERNS.has(raw.knitPattern as KnitPattern)
      ? (raw.knitPattern as KnitPattern)
      : defaults.knitPattern;
  const sweaterColor: SweaterColorId =
    typeof raw.sweaterColor === 'string' &&
    VALID_SWEATER_COLORS.has(raw.sweaterColor as SweaterColorId)
      ? (raw.sweaterColor as SweaterColorId)
      : defaults.sweaterColor;
  const patchPack: PatchPackId =
    typeof raw.patchPack === 'string' &&
    VALID_PATCH_PACKS.has(raw.patchPack as PatchPackId)
      ? (raw.patchPack as PatchPackId)
      : defaults.patchPack;
  const showSweaterCutLine =
    typeof raw.showSweaterCutLine === 'boolean'
      ? raw.showSweaterCutLine
      : defaults.showSweaterCutLine;
  const patchCutStyle: PatchCutStyle =
    raw.patchCutStyle === 'contour' || raw.patchCutStyle === 'square'
      ? raw.patchCutStyle
      : defaults.patchCutStyle;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title,
    subtitle,
    showNameLine,
    layoutMode,
    sweaterStyle,
    knitPattern,
    sweaterColor,
    patchPack,
    showSweaterCutLine,
    patchCutStyle,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

const SWEATER_STYLE_OPTIONS: { id: SweaterStyle; label: string }[] = [
  { id: 'crewneck', label: 'Crewneck' },
  { id: 'turtleneck', label: 'Turtleneck' },
  { id: 'cardigan', label: 'Cardigan' },
];

const KNIT_PATTERN_OPTIONS: { id: KnitPattern; label: string }[] = [
  { id: 'ribbed', label: 'Classic Rib' },
  { id: 'cable', label: 'Cable Knit' },
  { id: 'argyle', label: 'Argyle' },
  { id: 'smooth', label: 'Smooth Blank' },
];

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    title,
    subtitle,
    showNameLine,
    layoutMode,
    sweaterStyle,
    knitPattern,
    sweaterColor,
    patchPack,
    showSweaterCutLine,
    patchCutStyle,
    paperSize,
    themeId,
  } = formState;

  const pageCount = layoutMode === 'two-page-kit' ? 2 : 1;

  const updateFormField = useCallback(
    <K extends keyof SweaterCraftFormState>(field: K, value: SweaterCraftFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default sweater style, Fairy Tale Magic pack, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';
  const isInkSaver = themeId === 'ink-saver';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Sheet Details & Layout */}
      <section aria-labelledby="section-sheet" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-sheet" className="text-xs font-semibold text-slate-900">
            1. Sheet Details &amp; Layout
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Sheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/60
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={60}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Cut & Paste Sweater Craft"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-subtitle" className="text-xs font-medium text-slate-700">
              Instruction Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {subtitle.length}/90
            </span>
          </div>
          <input
            id="sheet-subtitle"
            type="text"
            value={subtitle}
            maxLength={90}
            onChange={(e) => updateFormField('subtitle', e.target.value)}
            placeholder="Cut out the pictures and paste them onto the sweater!"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Layout Mode Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Sheet Layout</span>
          <div
            role="group"
            aria-label="Sheet layout mode"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'single-sheet', label: '1-Page Sheet' },
                { id: 'two-page-kit', label: '2-Page Large Kit' },
              ] as const
            ).map((opt) => {
              const selected = layoutMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateFormField('layoutMode', opt.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    selected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 leading-snug">
            {layoutMode === 'single-sheet'
              ? 'All-in-one worksheet with sweater above and 15 patches below.'
              : 'Page 1 oversized sweater base + Page 2 enlarged scissor-friendly patches.'}
          </p>
        </div>

        <label className="flex items-center justify-between gap-3 pt-0.5 cursor-pointer select-none">
          <span className="text-xs font-medium text-slate-700">
            Show classroom Name line
          </span>
          <input
            type="checkbox"
            checked={showNameLine}
            onChange={(e) => updateFormField('showNameLine', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
          />
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Sweater Design */}
      <section aria-labelledby="section-sweater" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-sweater" className="text-xs font-semibold text-slate-900">
            2. Sweater Design
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Vector knit
          </span>
        </div>

        {/* Neckline / Garment Style */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Sweater Style</span>
          <div
            role="group"
            aria-label="Sweater style"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {SWEATER_STYLE_OPTIONS.map((opt) => {
              const selected = sweaterStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateFormField('sweaterStyle', opt.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    selected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Knit Pattern */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Knit Texture</span>
          <div
            role="group"
            aria-label="Knit texture"
            className="grid grid-cols-2 gap-1.5"
          >
            {KNIT_PATTERN_OPTIONS.map((opt) => {
              const selected = knitPattern === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateFormField('knitPattern', opt.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-medium text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    selected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sweater Yarn Palette */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Yarn Color</span>
            <span className="text-[11px] text-slate-500">
              {SWEATER_COLOR_OPTIONS.find((c) => c.id === sweaterColor)?.name}
            </span>
          </div>
          <div
            role="radiogroup"
            aria-label="Sweater yarn color"
            className="grid grid-cols-3 gap-1.5"
          >
            {SWEATER_COLOR_OPTIONS.map((colorOpt) => {
              const selected = sweaterColor === colorOpt.id;
              return (
                <button
                  key={colorOpt.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateFormField('sweaterColor', colorOpt.id)}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    selected
                      ? 'border-slate-900 bg-slate-50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 rounded-full border border-slate-900/15 shrink-0 flex overflow-hidden"
                  >
                    <span className={`w-1/2 h-full block ${colorOpt.swatchBgClass}`} />
                    <span className={`w-1/2 h-full block ${colorOpt.ribBgClass}`} />
                  </span>
                  <span className="truncate">{colorOpt.name}</span>
                </button>
              );
            })}
          </div>
          {isInkSaver ? (
            <p className="text-[11px] text-slate-500 leading-snug">
              Ink Saver prints as black &amp; white coloring line art. Switch to a Pro color theme below to preview yarn colors.
            </p>
          ) : null}
        </div>

        <label className="flex items-center justify-between gap-3 pt-0.5 cursor-pointer select-none">
          <span className="text-xs font-medium text-slate-700">
            Show dashed cut outline around sweater
          </span>
          <input
            type="checkbox"
            checked={showSweaterCutLine}
            onChange={(e) => updateFormField('showSweaterCutLine', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
          />
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Cut-Out Patches & Guides */}
      <section aria-labelledby="section-patches" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-patches" className="text-xs font-semibold text-slate-900">
            3. Cut-Out Patches &amp; Guides
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            15 per pack
          </span>
        </div>

        <div role="radiogroup" aria-label="Patch theme pack" className="grid grid-cols-2 gap-2">
          {PATCH_PACK_OPTIONS.map((pack) => {
            const selected = patchPack === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => updateFormField('patchPack', pack.id)}
                className={`p-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  selected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span className="text-xs font-semibold text-slate-900 block leading-snug">
                  {pack.name}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500 block leading-snug">
                  {pack.tagline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Patch Cut Guide Style */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Patch Scissor Guide
          </span>
          <div
            role="group"
            aria-label="Patch cut guide style"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'contour', label: 'Rounded Contour' },
                { id: 'square', label: 'Square Boxes' },
              ] as const
            ).map((opt) => {
              const selected = patchCutStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateFormField('patchCutStyle', opt.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    selected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Craft Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–65 lb (90–176 gsm) matte paper or light cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; so the 36 pt (0.5 in) safe margin and dashed scissor
          lines stay crisp and unclipped on US Letter or A4 sheets.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Match Paper to Age Group
          </strong>
          Use standard 24 lb copy paper for coloring and glue-stick handouts, or 65 lb cardstock
          for sturdy display sweaters and reusable craft cutouts.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Tailor for Scissor Skills
          </strong>
          Pick Square Boxes and the 2-Page Large Kit for toddlers practicing straight cuts, or
          1-Page Rounded Contour sheets for independent elementary crafters.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <SweaterCraftCanvas
          title={title}
          subtitle={subtitle}
          showNameLine={showNameLine}
          layoutMode={layoutMode}
          sweaterStyle={sweaterStyle}
          knitPattern={knitPattern}
          sweaterColor={sweaterColor}
          patchPack={patchPack}
          showSweaterCutLine={showSweaterCutLine}
          patchCutStyle={patchCutStyle}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
