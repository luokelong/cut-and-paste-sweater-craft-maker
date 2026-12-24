import React from 'react';
import type { KnitPattern, SweaterColorId, SweaterStyle } from '../types/print';

export interface SweaterPalette {
  id: SweaterColorId;
  name: string;
  swatchBgClass: string;
  ribBgClass: string;
  bodyFill: string;
  bodyHighlight: string;
  ribFill: string;
  ribInnerFill: string;
  knitStroke: string;
  argyleFill: string;
  outlineStroke: string;
  buttonFill: string;
}

export const SWEATER_COLOR_OPTIONS: SweaterPalette[] = [
  {
    id: 'lavender',
    name: 'Lavender',
    swatchBgClass: 'bg-[#CFA8DC]',
    ribBgClass: 'bg-[#9560AD]',
    bodyFill: '#D4B0E0',
    bodyHighlight: '#E3C8EC',
    ribFill: '#9B68B3',
    ribInnerFill: '#7C4B94',
    knitStroke: '#B588C7',
    argyleFill: '#E5CEF0',
    outlineStroke: '#4D2D61',
    buttonFill: '#F7EDFB',
  },
  {
    id: 'berry',
    name: 'Berry Rose',
    swatchBgClass: 'bg-[#E8A8BE]',
    ribBgClass: 'bg-[#B85C7B]',
    bodyFill: '#ECACC1',
    bodyHighlight: '#F6CAD9',
    ribFill: '#BF6281',
    ribInnerFill: '#96435F',
    knitStroke: '#D187A0',
    argyleFill: '#F7D2DF',
    outlineStroke: '#61263B',
    buttonFill: '#FFF2F6',
  },
  {
    id: 'sage',
    name: 'Sage Mint',
    swatchBgClass: 'bg-[#B3D6BE]',
    ribBgClass: 'bg-[#639474]',
    bodyFill: '#B9DAC3',
    bodyHighlight: '#D4EAD9',
    ribFill: '#6A9B7B',
    ribInnerFill: '#4C7A5C',
    knitStroke: '#8FB99C',
    argyleFill: '#D6ECE0',
    outlineStroke: '#2B4C38',
    buttonFill: '#F2FAF4',
  },
  {
    id: 'sky',
    name: 'Sky Blue',
    swatchBgClass: 'bg-[#A8CCE8]',
    ribBgClass: 'bg-[#5988B5]',
    bodyFill: '#AED1EC',
    bodyHighlight: '#CCE2F4',
    ribFill: '#608EBB',
    ribInnerFill: '#436E99',
    knitStroke: '#82AED4',
    argyleFill: '#D2E6F7',
    outlineStroke: '#264463',
    buttonFill: '#F1F8FE',
  },
  {
    id: 'buttercream',
    name: 'Buttercream',
    swatchBgClass: 'bg-[#F2DA9A]',
    ribBgClass: 'bg-[#C29440]',
    bodyFill: '#F5DF9F',
    bodyHighlight: '#FBF0CB',
    ribFill: '#C99B47',
    ribInnerFill: '#A3792B',
    knitStroke: '#D9BA6C',
    argyleFill: '#FCF1CE',
    outlineStroke: '#5E4315',
    buttonFill: '#FFFDF5',
  },
  {
    id: 'holiday-red',
    name: 'Holiday Red',
    swatchBgClass: 'bg-[#E38B8B]',
    ribBgClass: 'bg-[#AD4044]',
    bodyFill: '#E69191',
    bodyHighlight: '#F4BCBC',
    ribFill: '#B5474B',
    ribInnerFill: '#8C2F33',
    knitStroke: '#CC6E70',
    argyleFill: '#F5C2C2',
    outlineStroke: '#5C1E20',
    buttonFill: '#FFF4F4',
  },
];

const INK_SAVER_PALETTE: Omit<SweaterPalette, 'id' | 'name' | 'swatchBgClass' | 'ribBgClass'> = {
  bodyFill: '#FFFFFF',
  bodyHighlight: '#F8F8F8',
  ribFill: '#F2F2F2',
  ribInnerFill: '#E2E2E2',
  knitStroke: '#B8B8B8',
  argyleFill: '#F0F0F0',
  outlineStroke: '#1A1A1A',
  buttonFill: '#FFFFFF',
};

export interface SweaterVectorProps {
  x: number;
  y: number;
  scale: number;
  style: SweaterStyle;
  knitPattern: KnitPattern;
  colorId: SweaterColorId;
  isInkSaver: boolean;
  showCutOutline: boolean;
  cutLineStroke: string;
}

/**
 * Pure-vector knitted sweater in a 500 x 340 local coordinate system (centered at x=250).
 * Uses only explicit SVG attributes and flat fills/strokes for 100% svg2pdf.js fidelity.
 */
export function SweaterVector({
  x,
  y,
  scale,
  style,
  knitPattern,
  colorId,
  isInkSaver,
  showCutOutline,
  cutLineStroke,
}: SweaterVectorProps) {
  const basePalette =
    SWEATER_COLOR_OPTIONS.find((item) => item.id === colorId) ?? SWEATER_COLOR_OPTIONS[0];
  const p = isInkSaver ? INK_SAVER_PALETTE : basePalette;

  const isCardigan = style === 'cardigan';
  const isTurtleneck = style === 'turtleneck';

  // Ribbed hem vertical groove x-positions
  const hemRibXs = [
    144, 156, 168, 180, 192, 204, 216, 228, 240, 250, 260, 272, 284, 296, 308, 320, 332, 344,
    356,
  ];

  // Classic ribbed knit stitch columns on torso
  const ribColumns = isCardigan
    ? [158, 174, 190, 206, 222, 278, 294, 310, 326, 342]
    : [158, 175, 192, 209, 226, 243, 257, 274, 291, 308, 325, 342];
  const ribRows = [96, 114, 132, 150, 168, 186, 204, 222, 240, 258];

  // Cable knit column centers
  const cableColumns = isCardigan ? [174, 208, 292, 326] : [178, 226, 274, 322];
  const cableSegments = [94, 128, 162, 196, 230];

  // Argyle diamond grid centers
  const argyleRows = [
    { cy: 118, xs: isCardigan ? [184, 214, 286, 316] : [176, 213, 250, 287, 324] },
    { cy: 162, xs: isCardigan ? [168, 198, 302, 332] : [158, 195, 232, 268, 305, 342] },
    { cy: 206, xs: isCardigan ? [184, 214, 286, 316] : [176, 213, 250, 287, 324] },
    { cy: 248, xs: isCardigan ? [168, 198, 302, 332] : [158, 195, 232, 268, 305, 342] },
  ];

  // Outer dashed cut outline path hugging ~13 units outside the garment silhouette
  const cutOutlinePath = isTurtleneck
    ? 'M 190 8 C 218 2, 282 2, 310 8 C 320 12, 322 30, 324 38 C 362 46, 386 64, 405 98 L 466 218 L 486 254 C 490 264, 486 274, 476 280 L 424 306 C 414 310, 404 306, 398 296 L 386 272 C 384 294, 380 314, 374 326 C 368 334, 358 336, 344 336 L 156 336 C 142 336, 132 334, 126 326 C 120 314, 116 294, 114 272 L 102 296 C 96 306, 86 310, 76 306 L 24 280 C 14 274, 10 264, 14 254 L 34 218 L 95 98 C 114 64, 138 46, 176 38 C 178 30, 180 12, 190 8 Z'
    : 'M 178 24 C 204 12, 296 12, 322 24 C 330 28, 336 36, 342 40 C 372 48, 392 68, 408 100 L 466 218 L 486 254 C 490 264, 486 274, 476 280 L 424 306 C 414 310, 404 306, 398 296 L 386 272 C 384 294, 380 314, 374 326 C 368 334, 358 336, 344 336 L 156 336 C 142 336, 132 334, 126 326 C 120 314, 116 294, 114 272 L 102 296 C 96 306, 86 310, 76 306 L 24 280 C 14 274, 10 264, 14 254 L 34 218 L 92 100 C 108 68, 128 48, 158 40 C 164 36, 170 28, 178 24 Z';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Optional Outer Scissor Cutting Guide */}
      {showCutOutline ? (
        <path
          d={cutOutlinePath}
          fill="none"
          stroke={cutLineStroke}
          strokeWidth={1.9}
          strokeDasharray="7 4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}

      {/* Left Ribbed Cuff */}
      <path
        d="M 48 220 L 108 250 L 89 286 C 86 291, 80 293, 74 290 L 34 270 C 28 267, 26 261, 29 255 Z"
        fill={p.ribFill}
        stroke={p.outlineStroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {[0.18, 0.34, 0.5, 0.66, 0.82].map((t, idx) => {
        const x1 = 48 + (108 - 48) * t;
        const y1 = 220 + (250 - 220) * t;
        const x2 = 31 + (87 - 31) * t;
        const y2 = 262 + (289 - 262) * t;
        return (
          <line
            key={`lcuff-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={p.outlineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
        );
      })}

      {/* Right Ribbed Cuff */}
      <path
        d="M 452 220 L 392 250 L 411 286 C 414 291, 420 293, 426 290 L 466 270 C 472 267, 474 261, 471 255 Z"
        fill={p.ribFill}
        stroke={p.outlineStroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {[0.18, 0.34, 0.5, 0.66, 0.82].map((t, idx) => {
        const x1 = 452 + (392 - 452) * t;
        const y1 = 220 + (250 - 220) * t;
        const x2 = 469 + (413 - 469) * t;
        const y2 = 262 + (289 - 262) * t;
        return (
          <line
            key={`rcuff-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={p.outlineStroke}
            strokeWidth={1.15}
            strokeLinecap="round"
          />
        );
      })}

      {/* Left Sleeve Body */}
      <path
        d="M 184 48 C 144 54, 118 76, 98 112 L 42 214 C 39 220, 41 226, 48 229 L 102 256 C 109 259, 116 256, 120 248 L 154 176 L 184 48 Z"
        fill={p.bodyFill}
        stroke={p.outlineStroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Right Sleeve Body */}
      <path
        d="M 316 48 C 356 54, 382 76, 402 112 L 458 214 C 461 220, 459 226, 452 229 L 398 256 C 391 259, 384 256, 380 248 L 346 176 L 316 48 Z"
        fill={p.bodyFill}
        stroke={p.outlineStroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Sleeve Knit Detail Lines (visible on ribbed/cable/argyle) */}
      {knitPattern !== 'smooth' ? (
        <g>
          {/* Left sleeve angled knit ribs */}
          {[
            { x1: 126, y1: 102, x2: 72, y2: 204 },
            { x1: 141, y1: 112, x2: 88, y2: 214 },
            { x1: 112, y1: 120, x2: 59, y2: 214 },
          ].map((seg, i) => (
            <line
              key={`lslv-${i}`}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={p.knitStroke}
              strokeWidth={1.35}
              strokeDasharray={knitPattern === 'ribbed' ? '5 4' : undefined}
              strokeLinecap="round"
            />
          ))}
          {/* Right sleeve angled knit ribs */}
          {[
            { x1: 374, y1: 102, x2: 428, y2: 204 },
            { x1: 359, y1: 112, x2: 412, y2: 214 },
            { x1: 388, y1: 120, x2: 441, y2: 214 },
          ].map((seg, i) => (
            <line
              key={`rslv-${i}`}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={p.knitStroke}
              strokeWidth={1.35}
              strokeDasharray={knitPattern === 'ribbed' ? '5 4' : undefined}
              strokeLinecap="round"
            />
          ))}
        </g>
      ) : null}

      {/* Main Sweater Torso Silhouette */}
      <path
        d="M 182 46 C 154 52, 144 82, 142 126 C 138 178, 128 232, 128 274 C 128 282, 134 286, 142 286 L 358 286 C 366 286, 372 282, 372 274 C 372 232, 362 178, 358 126 C 356 82, 346 52, 318 46 Z"
        fill={p.bodyFill}
        stroke={p.outlineStroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Raglan Armhole Seam Curves */}
      <path
        d="M 180 56 C 168 92, 158 134, 145 174"
        fill="none"
        stroke={p.outlineStroke}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <path
        d="M 320 56 C 332 92, 342 134, 355 174"
        fill="none"
        stroke={p.outlineStroke}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Torso Knit Patterns */}
      {knitPattern === 'ribbed' ? (
        <g>
          {ribColumns.map((colX) =>
            ribRows.map((rowY) => {
              // Keep clear of raglan shoulder corners & cardigan neck V
              if (rowY < 115 && (colX < 176 || colX > 324)) return null;
              if (isCardigan && rowY < 130 && colX > 214 && colX < 286) return null;
              return (
                <path
                  key={`v-${colX}-${rowY}`}
                  d={`M ${colX - 4.2} ${rowY} L ${colX} ${rowY + 6.5} L ${colX + 4.2} ${rowY}`}
                  fill="none"
                  stroke={p.knitStroke}
                  strokeWidth={1.35}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })
          )}
        </g>
      ) : null}

      {knitPattern === 'cable' ? (
        <g>
          {cableColumns.map((cx) => (
            <g key={`cable-${cx}`}>
              <line
                x1={cx - 12}
                y1={92}
                x2={cx - 12}
                y2={266}
                stroke={p.knitStroke}
                strokeWidth={1.15}
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <line
                x1={cx + 12}
                y1={92}
                x2={cx + 12}
                y2={266}
                stroke={p.knitStroke}
                strokeWidth={1.15}
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              {cableSegments.map((sy) => (
                <g key={`seg-${cx}-${sy}`}>
                  <path
                    d={`M ${cx - 7} ${sy} C ${cx - 7} ${sy + 14}, ${cx + 7} ${sy + 18}, ${cx + 7} ${sy + 34}`}
                    fill="none"
                    stroke={p.knitStroke}
                    strokeWidth={2.1}
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${cx + 7} ${sy} C ${cx + 7} ${sy + 14}, ${cx - 7} ${sy + 18}, ${cx - 7} ${sy + 34}`}
                    fill="none"
                    stroke={p.knitStroke}
                    strokeWidth={2.1}
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
          ))}
        </g>
      ) : null}

      {knitPattern === 'argyle' ? (
        <g>
          {argyleRows.map((row, rIdx) =>
            row.xs.map((dx) => (
              <g key={`arg-${rIdx}-${dx}`}>
                <polygon
                  points={`${dx},${row.cy - 18} ${dx + 14},${row.cy} ${dx},${row.cy + 18} ${dx - 14},${row.cy}`}
                  fill={p.argyleFill}
                  stroke={p.knitStroke}
                  strokeWidth={1}
                />
                <line
                  x1={dx - 13}
                  y1={row.cy - 15}
                  x2={dx + 13}
                  y2={row.cy + 15}
                  stroke={p.knitStroke}
                  strokeWidth={0.9}
                  strokeDasharray="3 3"
                />
                <line
                  x1={dx + 13}
                  y1={row.cy - 15}
                  x2={dx - 13}
                  y2={row.cy + 15}
                  stroke={p.knitStroke}
                  strokeWidth={0.9}
                  strokeDasharray="3 3"
                />
              </g>
            ))
          )}
        </g>
      ) : null}

      {/* Bottom Ribbed Hem Band */}
      <path
        d="M 131 274 L 369 274 L 365 314 C 364 319, 359 322, 352 322 L 148 322 C 141 322, 136 319, 135 314 Z"
        fill={p.ribFill}
        stroke={p.outlineStroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {hemRibXs.map((rx) => (
        <line
          key={`hem-${rx}`}
          x1={rx}
          y1={276}
          x2={rx}
          y2={320}
          stroke={p.outlineStroke}
          strokeWidth={1.15}
          strokeLinecap="round"
        />
      ))}

      {/* Cardigan Center Placket, Buttons & Pockets */}
      {isCardigan ? (
        <g>
          {/* Left & Right Hip Pockets */}
          <path
            d="M 152 214 L 208 214 L 208 252 C 208 260, 201 264, 193 264 L 167 264 C 159 264, 152 260, 152 252 Z"
            fill={p.bodyHighlight}
            stroke={p.outlineStroke}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <line
            x1={152}
            y1={223}
            x2={208}
            y2={223}
            stroke={p.outlineStroke}
            strokeWidth={1.3}
          />
          <path
            d="M 292 214 L 348 214 L 348 252 C 348 260, 341 264, 333 264 L 307 264 C 299 264, 292 260, 292 252 Z"
            fill={p.bodyHighlight}
            stroke={p.outlineStroke}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <line
            x1={292}
            y1={223}
            x2={348}
            y2={223}
            stroke={p.outlineStroke}
            strokeWidth={1.3}
          />

          {/* V-Neck Collar & Center Button Placket */}
          <path
            d="M 184 36 C 210 26, 290 26, 316 36 L 250 120 Z"
            fill={p.ribInnerFill}
            stroke={p.outlineStroke}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            d="M 176 42 L 192 34 L 250 112 L 308 34 L 324 42 L 263 128 L 263 322 L 237 322 L 237 128 Z"
            fill={p.ribFill}
            stroke={p.outlineStroke}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          <line
            x1={250}
            y1={122}
            x2={250}
            y2={322}
            stroke={p.outlineStroke}
            strokeWidth={1.3}
          />

          {/* 4 Stitched Cardigan Buttons */}
          {[148, 192, 236, 280].map((by) => (
            <g key={`btn-${by}`}>
              <circle
                cx={250}
                cy={by}
                r={7.5}
                fill={p.buttonFill}
                stroke={p.outlineStroke}
                strokeWidth={1.6}
              />
              <circle cx={247.5} cy={by} r={1.3} fill={p.outlineStroke} />
              <circle cx={252.5} cy={by} r={1.3} fill={p.outlineStroke} />
            </g>
          ))}
        </g>
      ) : null}

      {/* Crewneck Ribbed Collar (Default) */}
      {style === 'crewneck' ? (
        <g>
          {/* Outer Collar Ring */}
          <path
            d="M 182 40 C 194 24, 306 24, 318 40 C 324 48, 322 58, 316 64 C 296 82, 204 82, 184 64 C 178 58, 176 48, 182 40 Z"
            fill={p.ribFill}
            stroke={p.outlineStroke}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Inner Neck Opening */}
          <path
            d="M 200 40 C 216 32, 284 32, 300 40 C 290 56, 210 56, 200 40 Z"
            fill={p.ribInnerFill}
            stroke={p.outlineStroke}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* Collar Ribbing Lines */}
          {[
            { x1: 194, y1: 48, x2: 186, y2: 61 },
            { x1: 207, y1: 52, x2: 200, y2: 68 },
            { x1: 221, y1: 55, x2: 217, y2: 73 },
            { x1: 235, y1: 56, x2: 234, y2: 76 },
            { x1: 250, y1: 57, x2: 250, y2: 77 },
            { x1: 265, y1: 56, x2: 266, y2: 76 },
            { x1: 279, y1: 55, x2: 283, y2: 73 },
            { x1: 293, y1: 52, x2: 300, y2: 68 },
            { x1: 306, y1: 48, x2: 314, y2: 61 },
          ].map((seg, i) => (
            <line
              key={`crew-rib-${i}`}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={p.outlineStroke}
              strokeWidth={1.2}
              strokeLinecap="round"
            />
          ))}
        </g>
      ) : null}

      {/* Turtleneck Folded Ribbed Collar */}
      {isTurtleneck ? (
        <g>
          {/* Base Neck Tube */}
          <path
            d="M 192 42 L 308 42 L 314 68 C 292 80, 208 80, 186 68 Z"
            fill={p.ribInnerFill}
            stroke={p.outlineStroke}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Folded Upper Turtleneck Band */}
          <path
            d="M 194 20 C 216 14, 284 14, 306 20 C 312 22, 314 28, 314 36 L 312 56 C 288 64, 212 64, 188 56 L 186 36 C 186 28, 188 22, 194 20 Z"
            fill={p.ribFill}
            stroke={p.outlineStroke}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Turtleneck Ribbing Lines */}
          {[200, 212, 224, 236, 250, 264, 276, 288, 300].map((tx) => (
            <line
              key={`turtle-rib-${tx}`}
              x1={tx}
              y1={19}
              x2={tx}
              y2={58}
              stroke={p.outlineStroke}
              strokeWidth={1.2}
              strokeLinecap="round"
            />
          ))}
        </g>
      ) : null}
    </g>
  );
}
