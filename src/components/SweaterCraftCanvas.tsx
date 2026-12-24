import React from 'react';
import type {
  HostTier,
  KnitPattern,
  LayoutMode,
  PaperConfig,
  PatchCutStyle,
  PatchPackId,
  SweaterColorId,
  SweaterStyle,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { SweaterVector } from './SweaterVector';
import { PatchTile } from './PatchArtwork';
import { PATCH_PACK_OPTIONS, getPatchColors } from './patchPalettes';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white coloring line art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1C1C1C]', 'bg-[#94A3B8]'],
  },
  {
    id: 'pastel-storybook',
    name: 'Pastel Storybook',
    description: 'Soft lavender & pastel color patches on crisp white paper',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#B788D4]', 'bg-[#F09DC2]'],
  },
  {
    id: 'warm-craft',
    name: 'Warm Craft Studio',
    description: 'Warm cream paper with muted craft tones & classic serif title',
    isPro: true,
    swatchClasses: ['bg-[#FCF8F2]', 'bg-[#DF8B57]', 'bg-[#472D20]'],
  },
  {
    id: 'classroom-color',
    name: 'Classroom Color',
    description: 'Vibrant high-contrast hues built for lively classroom handouts',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#60A5FA]', 'bg-[#F59E0B]'],
  },
];

interface SheetThemeStyle {
  pageFill: string;
  headingFill: string;
  subtitleFill: string;
  mutedFill: string;
  nameLineStroke: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
}

const SHEET_THEME_STYLES: Record<ThemeId, SheetThemeStyle> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    headingFill: '#141414',
    subtitleFill: '#4A4A4A',
    mutedFill: '#6B6B6B',
    nameLineStroke: '#525252',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'pastel-storybook': {
    pageFill: '#FFFFFF',
    headingFill: '#4A2B63',
    subtitleFill: '#6F5685',
    mutedFill: '#8B769E',
    nameLineStroke: '#9B7FB3',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-craft': {
    pageFill: '#FCF8F2',
    headingFill: '#472D20',
    subtitleFill: '#785A4A',
    mutedFill: '#8D7161',
    nameLineStroke: '#A38674',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
  },
  'classroom-color': {
    pageFill: '#FFFFFF',
    headingFill: '#0F172A',
    subtitleFill: '#334155',
    mutedFill: '#64748B',
    nameLineStroke: '#64748B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

export interface SweaterCraftCanvasProps {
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
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function SweaterCraftCanvas({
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
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: SweaterCraftCanvasProps) {
  const sheetStyle = SHEET_THEME_STYLES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const isInkSaver = themeId === 'ink-saver';
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;
  const patchColors = getPatchColors(themeId);
  const packMeta =
    PATCH_PACK_OPTIONS.find((pack) => pack.id === patchPack) ?? PATCH_PACK_OPTIONS[0];

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;
  const footerY = innerY + innerH - 4;

  const displayTitle = clampText(title || 'Cut & Paste Sweater Craft', 54);
  const displaySubtitle = subtitle.trim() ? clampText(subtitle, 86) : '';

  const pageCount = layoutMode === 'two-page-kit' ? 2 : 1;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Header vertical geometry
  const nameLineY = innerY + 12;
  const titleY = showNameLine ? innerY + 38 : innerY + 24;
  const subtitleY = titleY + 17;
  const headerBottomY = displaySubtitle ? subtitleY + 10 : titleY + 10;

  const contentTopY = headerBottomY + 8;
  const contentBottomY = footerY - 18;
  const availH = contentBottomY - contentTopY;

  const renderFooter = (pageNumber: number, leftNote: string) => (
    <g>
      <text
        x={innerX}
        y={footerY}
        fill={sheetStyle.mutedFill}
        fontFamily={sheetStyle.metaFont}
        fontSize={8}
        dominantBaseline="alphabetic"
      >
        {leftNote}
      </text>

      {showFreeWatermark ? (
        <text
          x={centerX}
          y={footerY}
          fill="#999999"
          fontFamily={sheetStyle.bodyFont}
          fontSize={8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}

      <text
        x={innerX + innerW}
        y={footerY}
        fill={sheetStyle.mutedFill}
        fontFamily={sheetStyle.metaFont}
        fontSize={8}
        fontWeight={600}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {pageCount > 1 ? `Page ${pageNumber} of ${pageCount}` : paper.shortLabel}
      </text>
    </g>
  );

  // =========================================================================
  // LAYOUT A: SINGLE-SHEET ALL-IN-ONE (Sweater Top + 3x5 Patches Bottom)
  // =========================================================================
  if (layoutMode === 'single-sheet') {
    const sweaterBoxH = Math.min(availH * 0.495, innerW * 0.64);
    const sweaterScale = Math.min((innerW - 10) / 500, sweaterBoxH / 340);
    const sweaterW = 500 * sweaterScale;
    const sweaterH = 340 * sweaterScale;
    const sweaterX = centerX - sweaterW / 2;
    const sweaterY = contentTopY + (sweaterBoxH - sweaterH) / 2;

    const cols = 5;
    const rows = 3;
    const gapX = 10;
    const gapY = 10;
    const gridTopY = contentTopY + sweaterBoxH + 14;
    const gridAvailH = contentBottomY - gridTopY;
    const tileSize = Math.min(
      (innerW - gapX * (cols - 1)) / cols,
      (gridAvailH - gapY * (rows - 1)) / rows
    );
    const totalGridW = cols * tileSize + (cols - 1) * gapX;
    const totalGridH = rows * tileSize + (rows - 1) * gapY;
    const gridStartX = centerX - totalGridW / 2;
    const gridStartY = gridTopY + Math.max(0, (gridAvailH - totalGridH) / 2);

    return (
      <div
        key={`${paper.id}-single`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(0, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`${displayTitle} - Printable Craft Sheet`}
        >
          {/* Full-bleed flat sheet background */}
          <rect x={0} y={0} width={widthPt} height={heightPt} fill={sheetStyle.pageFill} />

          {/* Optional Classroom Name Line */}
          {showNameLine ? (
            <g>
              <text
                x={innerX}
                y={nameLineY}
                fill={sheetStyle.mutedFill}
                fontFamily={sheetStyle.bodyFont}
                fontSize={9.5}
                fontWeight={500}
                dominantBaseline="alphabetic"
              >
                Name:
              </text>
              <line
                x1={innerX + 34}
                y1={nameLineY + 1}
                x2={innerX + 190}
                y2={nameLineY + 1}
                stroke={sheetStyle.nameLineStroke}
                strokeWidth={0.85}
              />
              <text
                x={innerX + innerW}
                y={nameLineY}
                fill={sheetStyle.mutedFill}
                fontFamily={sheetStyle.bodyFont}
                fontSize={9}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {packMeta.name}
              </text>
            </g>
          ) : null}

          {/* Sheet Title & Optional Subtitle */}
          <text
            x={centerX}
            y={titleY}
            fill={sheetStyle.headingFill}
            fontFamily={sheetStyle.titleFont}
            fontSize={themeId === 'warm-craft' ? 22 : 20}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayTitle}
          </text>

          {displaySubtitle ? (
            <text
              x={centerX}
              y={subtitleY}
              fill={sheetStyle.subtitleFill}
              fontFamily={sheetStyle.bodyFont}
              fontSize={10.5}
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
          ) : null}

          {/* Knitted Sweater Vector */}
          <SweaterVector
            x={sweaterX}
            y={sweaterY}
            scale={sweaterScale}
            style={sweaterStyle}
            knitPattern={knitPattern}
            colorId={sweaterColor}
            isInkSaver={isInkSaver}
            showCutOutline={showSweaterCutLine}
            cutLineStroke={patchColors.cutLine}
          />

          {/* 3x5 Grid of 15 Cut-Out Patches */}
          {packMeta.patchIds.map((patchId, idx) => {
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const px = gridStartX + col * (tileSize + gapX);
            const py = gridStartY + row * (tileSize + gapY);
            return (
              <PatchTile
                key={patchId}
                patchId={patchId}
                x={px}
                y={py}
                size={tileSize}
                colors={patchColors}
                cutStyle={patchCutStyle}
              />
            );
          })}

          {renderFooter(1, `${packMeta.name} · 15 Cut-Out Patches`)}
        </svg>
      </div>
    );
  }

  // =========================================================================
  // LAYOUT B: 2-PAGE LARGE KIT (Page 1 Oversized Sweater + Page 2 Large Patches)
  // =========================================================================
  const p1SweaterScale = Math.min((innerW - 8) / 500, (availH - 46) / 340);
  const p1SweaterW = 500 * p1SweaterScale;
  const p1SweaterH = 340 * p1SweaterScale;
  const p1SweaterX = centerX - p1SweaterW / 2;
  const p1SweaterY = contentTopY + (availH - 32 - p1SweaterH) / 2;

  const p2TopY = innerY + 56;
  const p2AvailH = contentBottomY - p2TopY;
  const p2Cols = 3;
  const p2Rows = 5;
  const p2GapX = 18;
  const p2GapY = 14;
  const p2TileSize = Math.min(
    (innerW - p2GapX * (p2Cols - 1)) / p2Cols,
    (p2AvailH - p2GapY * (p2Rows - 1)) / p2Rows
  );
  const p2GridW = p2Cols * p2TileSize + (p2Cols - 1) * p2GapX;
  const p2GridH = p2Rows * p2TileSize + (p2Rows - 1) * p2GapY;
  const p2GridStartX = centerX - p2GridW / 2;
  const p2GridStartY = p2TopY + Math.max(0, (p2AvailH - p2GridH) / 2);

  return (
    <>
      {/* PAGE 1: Oversized Sweater Base */}
      <div
        key={`${paper.id}-kit-p1`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(0, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`${displayTitle} - Page 1 of 2: Sweater Base`}
        >
          <rect x={0} y={0} width={widthPt} height={heightPt} fill={sheetStyle.pageFill} />

          {showNameLine ? (
            <g>
              <text
                x={innerX}
                y={nameLineY}
                fill={sheetStyle.mutedFill}
                fontFamily={sheetStyle.bodyFont}
                fontSize={9.5}
                fontWeight={500}
                dominantBaseline="alphabetic"
              >
                Name:
              </text>
              <line
                x1={innerX + 34}
                y1={nameLineY + 1}
                x2={innerX + 190}
                y2={nameLineY + 1}
                stroke={sheetStyle.nameLineStroke}
                strokeWidth={0.85}
              />
              <text
                x={innerX + innerW}
                y={nameLineY}
                fill={sheetStyle.mutedFill}
                fontFamily={sheetStyle.bodyFont}
                fontSize={9}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                Sweater Base
              </text>
            </g>
          ) : null}

          <text
            x={centerX}
            y={titleY}
            fill={sheetStyle.headingFill}
            fontFamily={sheetStyle.titleFont}
            fontSize={themeId === 'warm-craft' ? 23 : 21}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayTitle}
          </text>

          {displaySubtitle ? (
            <text
              x={centerX}
              y={subtitleY}
              fill={sheetStyle.subtitleFill}
              fontFamily={sheetStyle.bodyFont}
              fontSize={11}
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
          ) : null}

          <SweaterVector
            x={p1SweaterX}
            y={p1SweaterY}
            scale={p1SweaterScale}
            style={sweaterStyle}
            knitPattern={knitPattern}
            colorId={sweaterColor}
            isInkSaver={isInkSaver}
            showCutOutline={showSweaterCutLine}
            cutLineStroke={patchColors.cutLine}
          />

          <text
            x={centerX}
            y={p1SweaterY + p1SweaterH + 34}
            fill={sheetStyle.mutedFill}
            fontFamily={sheetStyle.bodyFont}
            fontSize={10}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            Glue your cut-out patches from Page 2 anywhere on this sweater.
          </text>

          {renderFooter(1, `${packMeta.name} · Large Sweater Base`)}
        </svg>
      </div>

      {/* PAGE 2: Oversized Cut-Out Patches */}
      <div
        key={`${paper.id}-kit-p2`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(1, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`${displayTitle} - Page 2 of 2: Cut-Out Patches`}
        >
          <rect x={0} y={0} width={widthPt} height={heightPt} fill={sheetStyle.pageFill} />

          <text
            x={centerX}
            y={innerY + 22}
            fill={sheetStyle.headingFill}
            fontFamily={sheetStyle.titleFont}
            fontSize={themeId === 'warm-craft' ? 19 : 18}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {`${packMeta.name} — Cut-Out Patches`}
          </text>

          <text
            x={centerX}
            y={innerY + 39}
            fill={sheetStyle.subtitleFill}
            fontFamily={sheetStyle.bodyFont}
            fontSize={10}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            Cut along the dashed lines and glue your favorite patches onto Page 1.
          </text>

          {packMeta.patchIds.map((patchId, idx) => {
            const col = idx % p2Cols;
            const row = Math.floor(idx / p2Cols);
            const px = p2GridStartX + col * (p2TileSize + p2GapX);
            const py = p2GridStartY + row * (p2TileSize + p2GapY);
            return (
              <PatchTile
                key={`p2-${patchId}`}
                patchId={patchId}
                x={px}
                y={py}
                size={p2TileSize}
                colors={patchColors}
                cutStyle={patchCutStyle}
              />
            );
          })}

          {renderFooter(2, `${packMeta.name} · 15 Large Cut-Out Patches`)}
        </svg>
      </div>
    </>
  );
}
