import React from 'react';
import type { PatchCutStyle } from '../types/print';
import type { PatchColorSet } from './patchPalettes';

export interface PatchTileProps {
  patchId: string;
  x: number;
  y: number;
  size: number;
  colors: PatchColorSet;
  cutStyle: PatchCutStyle;
}

/**
 * Renders one self-contained 100x100 pure-vector cut-out patch with its dashed scissor outline.
 * Strictly flat fills + clean strokes (no filters, clipPaths, or foreignObjects).
 */
export function PatchTile({
  patchId,
  x,
  y,
  size,
  colors: c,
  cutStyle,
}: PatchTileProps) {
  const scale = size / 100;
  const sw = 2.1;

  const renderGraphic = () => {
    switch (patchId) {
      // =====================================================================
      // 1. FAIRY TALE MAGIC (15 patches inspired by the reference sheet)
      // =====================================================================
      case 'unicorn':
        return (
          <g>
            {/* Tail */}
            <path
              d="M 24 58 C 12 58, 12 72, 22 76 C 17 70, 22 65, 28 65 Z"
              fill={c.purple}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Legs */}
            <rect x={28} y={66} width={9} height={18} rx={4} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <rect x={41} y={67} width={9} height={17} rx={4} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <rect x={58} y={66} width={9} height={18} rx={4} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Body */}
            <ellipse cx={45} cy={59} rx={22} ry={14} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Heart mark */}
            <path
              d="M 38 58 C 36 55, 32 57, 34 61 L 38 64 L 42 61 C 44 57, 40 55, 38 58 Z"
              fill={c.pink}
              stroke={c.ink}
              strokeWidth={1.3}
            />
            {/* Neck & Head */}
            <path
              d="M 55 52 L 58 34 C 60 28, 72 28, 76 35 L 82 42 C 85 46, 82 52, 76 52 L 66 53 Z"
              fill={c.cream}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Horn */}
            <polygon points="69,30 78,13 76,33" fill={c.gold} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Ear */}
            <polygon points="59,32 61,21 67,29" fill={c.pinkSoft} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Mane */}
            <path
              d="M 58 33 C 48 34, 46 43, 52 47 C 46 49, 48 56, 56 54 Z"
              fill={c.pink}
              stroke={c.ink}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <circle cx={71} cy={41} r={2} fill={c.ink} />
            <path d="M 76 47 Q 79 49 81 47" fill="none" stroke={c.ink} strokeWidth={1.5} strokeLinecap="round" />
          </g>
        );

      case 'fairy':
        return (
          <g>
            {/* Wings */}
            <ellipse cx={31} cy={44} rx={16} ry={10} transform="rotate(-18 31 44)" fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={69} cy={44} rx={16} ry={10} transform="rotate(18 69 44)" fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={34} cy={57} rx={11} ry={7} transform="rotate(15 34 57)" fill={c.blueSoft} stroke={c.ink} strokeWidth={1.8} />
            <ellipse cx={66} cy={57} rx={11} ry={7} transform="rotate(-15 66 57)" fill={c.blueSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Dress */}
            <polygon points="50,48 34,76 66,76" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Legs */}
            <line x1={44} y1={76} x2={42} y2={85} stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={56} y1={76} x2={58} y2={85} stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
            {/* Arms */}
            <line x1={44} y1={54} x2={30} y2={62} stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={56} y1={54} x2={70} y2={62} stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
            {/* Hair back */}
            <circle cx={50} cy={32} r={15} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            {/* Face */}
            <circle cx={50} cy={35} r={12} fill={c.skin} stroke={c.ink} strokeWidth={sw} />
            {/* Hair bangs */}
            <path d="M 38 33 C 42 23, 58 23, 62 33 C 56 29, 44 29, 38 33 Z" fill={c.brown} stroke={c.ink} strokeWidth={1.6} />
            {/* Flower crown */}
            <circle cx={42} cy={23} r={4.5} fill={c.pink} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={50} cy={21} r={4.5} fill={c.yellow} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={58} cy={23} r={4.5} fill={c.pink} stroke={c.ink} strokeWidth={1.5} />
            {/* Eyes & smile */}
            <circle cx={46} cy={36} r={1.8} fill={c.ink} />
            <circle cx={54} cy={36} r={1.8} fill={c.ink} />
            <path d="M 47 41 Q 50 44 53 41" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'mermaid':
        return (
          <g>
            {/* Wavy Hair Back */}
            <path
              d="M 34 26 C 22 36, 22 54, 34 60 L 66 60 C 78 54, 78 36, 66 26 C 58 18, 42 18, 34 26 Z"
              fill={c.pink}
              stroke={c.ink}
              strokeWidth={sw}
            />
            {/* Tail Fin */}
            <path
              d="M 46 74 C 34 74, 24 80, 22 86 C 32 87, 42 84, 48 79 C 52 86, 60 88, 68 84 C 62 78, 56 75, 46 74 Z"
              fill={c.teal}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Tail Body */}
            <path
              d="M 40 57 C 40 70, 44 76, 52 76 C 62 76, 66 68, 60 57 Z"
              fill={c.teal}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Torso & Shell Top */}
            <rect x={42} y={45} width={16} height={14} rx={5} fill={c.skin} stroke={c.ink} strokeWidth={sw} />
            <circle cx={46} cy={52} r={4} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={54} cy={52} r={4} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.5} />
            {/* Face */}
            <circle cx={50} cy={35} r={12} fill={c.skin} stroke={c.ink} strokeWidth={sw} />
            <path d="M 39 32 C 44 23, 56 23, 61 32 C 55 29, 45 29, 39 32 Z" fill={c.pink} stroke={c.ink} strokeWidth={1.5} />
            {/* Starfish hair clip */}
            <polygon
              points="39,23 41,27 45,27 42,30 43,34 39,31 35,34 36,30 33,27 37,27"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={1.3}
              strokeLinejoin="round"
            />
            <circle cx={46} cy={36} r={1.8} fill={c.ink} />
            <circle cx={54} cy={36} r={1.8} fill={c.ink} />
            <path d="M 47 41 Q 50 44 53 41" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'princess':
        return (
          <g>
            {/* Long Blonde Hair */}
            <path
              d="M 34 30 C 26 42, 28 56, 36 60 L 64 60 C 72 56, 74 42, 66 30 C 60 20, 40 20, 34 30 Z"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={sw}
            />
            {/* Ball Gown Skirt */}
            <path
              d="M 41 54 L 25 83 C 38 87, 62 87, 75 83 L 59 54 Z"
              fill={c.pink}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d="M 45 55 L 38 84 L 62 84 L 55 55 Z"
              fill={c.purpleSoft}
              stroke={c.ink}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            {/* Puff Sleeves */}
            <circle cx={38} cy={54} r={6} fill={c.pinkSoft} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={62} cy={54} r={6} fill={c.pinkSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Face */}
            <circle cx={50} cy={37} r={12} fill={c.skin} stroke={c.ink} strokeWidth={sw} />
            <path d="M 38 35 C 43 25, 57 25, 62 35 C 55 31, 45 31, 38 35 Z" fill={c.yellow} stroke={c.ink} strokeWidth={1.5} />
            {/* Mini Crown */}
            <polygon points="41,24 43,14 48,20 50,12 52,20 57,14 59,24" fill={c.gold} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            <circle cx={46} cy={38} r={1.8} fill={c.ink} />
            <circle cx={54} cy={38} r={1.8} fill={c.ink} />
            <path d="M 47 43 Q 50 46 53 43" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'crown':
        return (
          <g>
            {/* Crown Body */}
            <path
              d="M 22 72 L 16 36 L 34 50 L 50 26 L 66 50 L 84 36 L 78 72 Z"
              fill={c.gold}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Base Band */}
            <rect x={22} y={66} width={56} height={11} rx={4} fill={c.yellow} stroke={c.ink} strokeWidth={sw} />
            {/* Top Pearls */}
            <circle cx={16} cy={33} r={4.2} fill={c.yellow} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={50} cy={22} r={5} fill={c.yellow} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={84} cy={33} r={4.2} fill={c.yellow} stroke={c.ink} strokeWidth={1.8} />
            {/* Center Heart Gem */}
            <path
              d="M 50 47 C 46 41, 38 45, 41 52 L 50 61 L 59 52 C 62 45, 54 41, 50 47 Z"
              fill={c.pink}
              stroke={c.ink}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <circle cx={32} cy={56} r={3.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={68} cy={56} r={3.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.5} />
          </g>
        );

      case 'wand':
        return (
          <g>
            {/* Handle Stick */}
            <line x1={26} y1={82} x2={56} y2={48} stroke={c.ink} strokeWidth={9} strokeLinecap="round" />
            <line x1={26} y1={82} x2={56} y2={48} stroke={c.pinkSoft} strokeWidth={5} strokeLinecap="round" />
            {/* Ribbon Bow */}
            <ellipse cx={41} cy={53} rx={9} ry={5} transform="rotate(-35 41 53)" fill={c.pink} stroke={c.ink} strokeWidth={1.8} />
            <ellipse cx={54} cy={62} rx={9} ry={5} transform="rotate(20 54 62)" fill={c.pink} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={47} cy={57} r={4.2} fill={c.purple} stroke={c.ink} strokeWidth={1.7} />
            {/* Big Top Star */}
            <polygon
              points="64,14 70,29 86,30 74,40 78,56 64,47 50,56 54,40 42,30 58,29"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Sparkles */}
            <path d="M 28 32 L 28 42 M 23 37 L 33 37" stroke={c.ink} strokeWidth={1.8} strokeLinecap="round" />
            <path d="M 78 68 L 78 76 M 74 72 L 82 72" stroke={c.ink} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        );

      case 'castle':
        return (
          <g>
            {/* Left & Right Towers */}
            <rect x={18} y={44} width={17} height={38} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <rect x={65} y={44} width={17} height={38} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Center Keep */}
            <rect x={35} y={36} width={30} height={46} fill={c.pinkSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Roofs */}
            <polygon points="15,44 26.5,24 38,44" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="62,44 73.5,24 85,44" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="33,36 50,15 67,36" fill={c.pink} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Flags */}
            <line x1={50} y1={15} x2={50} y2={9} stroke={c.ink} strokeWidth={1.8} />
            <polygon points="50,9 60,12 50,15" fill={c.gold} stroke={c.ink} strokeWidth={1.4} />
            {/* Arched Door */}
            <path d="M 42 82 L 42 64 C 42 58, 58 58, 58 64 L 58 82 Z" fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            <line x1={50} y1={60} x2={50} y2={82} stroke={c.ink} strokeWidth={1.5} />
            {/* Windows */}
            <rect x={23} y={53} width={7} height={10} rx={3.5} fill={c.blueSoft} stroke={c.ink} strokeWidth={1.5} />
            <rect x={70} y={53} width={7} height={10} rx={3.5} fill={c.blueSoft} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={50} cy={46} r={4.5} fill={c.yellow} stroke={c.ink} strokeWidth={1.5} />
            {/* Bushes */}
            <circle cx={20} cy={80} r={6} fill={c.green} stroke={c.ink} strokeWidth={1.7} />
            <circle cx={80} cy={80} r={6} fill={c.green} stroke={c.ink} strokeWidth={1.7} />
          </g>
        );

      case 'carriage':
        return (
          <g>
            {/* Pumpkin Body */}
            <ellipse cx={50} cy={49} rx={27} ry={22} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={50} cy={49} rx={17} ry={22} fill={c.yellow} stroke={c.ink} strokeWidth={1.7} />
            {/* Crown Top Stem */}
            <path d="M 43 27 C 43 18, 57 18, 57 27 Z" fill={c.gold} stroke={c.ink} strokeWidth={1.8} />
            {/* Window */}
            <path d="M 41 57 L 41 44 C 41 37, 59 37, 59 44 L 59 57 Z" fill={c.blueSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Chassis Bar */}
            <line x1={22} y1={72} x2={78} y2={72} stroke={c.ink} strokeWidth={3} strokeLinecap="round" />
            {/* Wheels */}
            <circle cx={31} cy={74} r={11} fill={c.gold} stroke={c.ink} strokeWidth={sw} />
            <circle cx={31} cy={74} r={6} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={69} cy={74} r={11} fill={c.gold} stroke={c.ink} strokeWidth={sw} />
            <circle cx={69} cy={74} r={6} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
            <line x1={31} y1={63} x2={31} y2={85} stroke={c.ink} strokeWidth={1.3} />
            <line x1={69} y1={63} x2={69} y2={85} stroke={c.ink} strokeWidth={1.3} />
          </g>
        );

      case 'dragon':
        return (
          <g>
            {/* Wings */}
            <path d="M 55 48 C 72 34, 86 40, 82 54 C 74 52, 66 56, 58 60 Z" fill={c.pink} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Tail */}
            <path d="M 60 72 C 74 74, 82 68, 84 62 C 78 64, 72 64, 64 65 Z" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Seated Body */}
            <ellipse cx={48} cy={64} rx={18} ry={17} fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={45} cy={66} rx={10} ry={12} fill={c.pinkSoft} stroke={c.ink} strokeWidth={1.6} />
            {/* Head */}
            <circle cx={42} cy={38} r={15} fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            {/* Snout */}
            <ellipse cx={30} cy={43} rx={9} ry={6.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Ears/Horns */}
            <polygon points="36,24 31,15 41,22" fill={c.yellow} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            <polygon points="48,24 53,15 44,23" fill={c.yellow} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            {/* Feet */}
            <ellipse cx={36} cy={80} rx={7} ry={4.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.8} />
            <ellipse cx={58} cy={80} rx={7} ry={4.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Face */}
            <circle cx={40} cy={36} r={2.2} fill={c.ink} />
            <circle cx={27} cy={41} r={1.3} fill={c.ink} />
            <path d="M 28 46 Q 32 49 36 46" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'pegasus':
        return (
          <g>
            {/* Tail */}
            <path d="M 73 56 C 86 56, 86 70, 76 75 C 79 68, 76 64, 70 63 Z" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Legs */}
            <line x1={32} y1={65} x2={22} y2={80} stroke={c.ink} strokeWidth={7} strokeLinecap="round" />
            <line x1={32} y1={65} x2={22} y2={80} stroke={c.cream} strokeWidth={3.5} strokeLinecap="round" />
            <line x1={43} y1={66} x2={40} y2={83} stroke={c.ink} strokeWidth={7} strokeLinecap="round" />
            <line x1={43} y1={66} x2={40} y2={83} stroke={c.cream} strokeWidth={3.5} strokeLinecap="round" />
            <line x1={64} y1={65} x2={72} y2={82} stroke={c.ink} strokeWidth={7} strokeLinecap="round" />
            <line x1={64} y1={65} x2={72} y2={82} stroke={c.cream} strokeWidth={3.5} strokeLinecap="round" />
            {/* Body */}
            <ellipse cx={52} cy={58} rx={21} ry={13} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Head & Neck */}
            <path
              d="M 40 50 L 36 31 C 32 25, 22 28, 19 36 L 16 42 C 15 47, 20 50, 26 48 L 34 48 Z"
              fill={c.cream}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Mane */}
            <path d="M 37 29 C 46 28, 48 38, 43 44 C 48 45, 46 52, 39 51 Z" fill={c.purple} stroke={c.ink} strokeWidth={1.7} />
            {/* Feathered Wing */}
            <path
              d="M 46 51 C 52 26, 74 20, 82 28 C 76 34, 78 40, 72 44 C 66 49, 56 54, 46 51 Z"
              fill={c.pinkSoft}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path d="M 55 44 L 74 33 M 58 48 L 71 40" stroke={c.ink} strokeWidth={1.4} strokeLinecap="round" />
            <circle cx={26} cy={38} r={1.8} fill={c.ink} />
          </g>
        );

      case 'slipper':
        return (
          <g>
            {/* Cushion Tassels */}
            <circle cx={19} cy={76} r={4.5} fill={c.gold} stroke={c.ink} strokeWidth={1.6} />
            <circle cx={81} cy={76} r={4.5} fill={c.gold} stroke={c.ink} strokeWidth={1.6} />
            {/* Velvet Cushion */}
            <path
              d="M 20 62 C 34 52, 66 52, 80 62 L 82 76 C 64 84, 36 84, 18 76 Z"
              fill={c.pink}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <line x1={21} y1={69} x2={79} y2={69} stroke={c.gold} strokeWidth={2.5} strokeDasharray="5 3" />
            {/* Glass Slipper */}
            <path
              d="M 26 54 C 38 56, 52 50, 62 34 L 74 26 L 74 56 L 68 56 L 68 44 C 58 56, 46 60, 26 58 C 20 58, 20 53, 26 54 Z"
              fill={c.blueSoft}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Sparkle Star on Toe */}
            <circle cx={34} cy={52} r={4.2} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
            <path d="M 46 22 L 46 30 M 42 26 L 50 26" stroke={c.ink} strokeWidth={1.7} strokeLinecap="round" />
          </g>
        );

      case 'spellbook':
        return (
          <g>
            {/* Bookmark Ribbon */}
            <polygon points="44,76 44,89 50,84 56,89 56,76" fill={c.pink} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Pages Block */}
            <rect x={24} y={24} width={54} height={54} rx={5} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Front Book Cover */}
            <rect x={22} y={19} width={52} height={52} rx={5} fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            {/* Spine */}
            <rect x={22} y={19} width={11} height={52} rx={3} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Golden Corners */}
            <polygon points="62,21 72,21 72,31" fill={c.gold} stroke={c.ink} strokeWidth={1.4} />
            <polygon points="62,69 72,69 72,59" fill={c.gold} stroke={c.ink} strokeWidth={1.4} />
            {/* Emblem Star */}
            <polygon
              points="53,33 56,41 64,42 58,47 60,55 53,50 46,55 48,47 42,42 50,41"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            <line x1={32} y1={74} x2={72} y2={74} stroke={c.ink} strokeWidth={1.3} />
          </g>
        );

      case 'potion':
        return (
          <g>
            {/* Cork Stopper */}
            <rect x={42} y={14} width={16} height={10} rx={2.5} fill={c.tan} stroke={c.ink} strokeWidth={sw} />
            {/* Bottle Neck */}
            <rect x={39} y={24} width={22} height={11} rx={3} fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Round Flask */}
            <circle cx={50} cy={61} r={25} fill={c.purpleSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Magic Liquid Half */}
            <path d="M 27 64 C 36 58, 64 68, 73 61 C 72 76, 62 85, 50 85 C 38 85, 28 76, 27 64 Z" fill={c.pink} stroke={c.ink} strokeWidth={1.7} />
            {/* Ribbon Bow */}
            <ellipse cx={38} cy={36} rx={8} ry={4.5} fill={c.purple} stroke={c.ink} strokeWidth={1.7} />
            <ellipse cx={62} cy={36} rx={8} ry={4.5} fill={c.purple} stroke={c.ink} strokeWidth={1.7} />
            {/* Star Tag */}
            <polygon
              points="50,34 52,39 58,40 53,43 55,49 50,45 45,49 47,43 42,40 48,39"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            {/* Bubbles */}
            <circle cx={42} cy={71} r={2.5} fill={c.paper} stroke={c.ink} strokeWidth={1.2} />
            <circle cx={57} cy={69} r={3.2} fill={c.yellow} stroke={c.ink} strokeWidth={1.2} />
            <circle cx={50} cy={77} r={2} fill={c.paper} stroke={c.ink} strokeWidth={1.2} />
          </g>
        );

      case 'butterfly':
        return (
          <g>
            {/* Upper Wings */}
            <ellipse cx={31} cy={41} rx={19} ry={15} transform="rotate(-20 31 41)" fill={c.pink} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={69} cy={41} rx={19} ry={15} transform="rotate(20 69 41)" fill={c.pink} stroke={c.ink} strokeWidth={sw} />
            {/* Lower Wings */}
            <ellipse cx={34} cy={64} rx={14} ry={12} transform="rotate(20 34 64)" fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={66} cy={64} rx={14} ry={12} transform="rotate(-20 66 64)" fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Wing Spots */}
            <circle cx={28} cy={39} r={5.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={72} cy={39} r={5.5} fill={c.purpleSoft} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={34} cy={65} r={4} fill={c.yellow} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={66} cy={65} r={4} fill={c.yellow} stroke={c.ink} strokeWidth={1.5} />
            {/* Body & Head */}
            <rect x={45} y={34} width={10} height={42} rx={5} fill={c.yellow} stroke={c.ink} strokeWidth={sw} />
            <circle cx={50} cy={30} r={6.5} fill={c.yellow} stroke={c.ink} strokeWidth={sw} />
            {/* Antennae */}
            <path d="M 47 24 Q 40 15 35 18" fill="none" stroke={c.ink} strokeWidth={1.8} strokeLinecap="round" />
            <path d="M 53 24 Q 60 15 65 18" fill="none" stroke={c.ink} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        );

      case 'swan':
        return (
          <g>
            {/* Water Ripples */}
            <ellipse cx={50} cy={78} rx={32} ry={8} fill={c.blueSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Swan Body */}
            <path
              d="M 36 58 C 36 46, 56 46, 70 50 L 82 46 C 80 62, 72 74, 54 74 C 40 74, 36 68, 36 58 Z"
              fill={c.cream}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Wing Feather Curve */}
            <path d="M 48 56 C 58 52, 68 54, 72 62 C 62 66, 52 65, 48 56 Z" fill={c.paper} stroke={c.ink} strokeWidth={1.6} />
            {/* Curved Neck & Head */}
            <path
              d="M 40 62 C 34 48, 32 28, 42 26 C 49 25, 50 32, 46 36 C 41 40, 44 50, 49 56"
              fill={c.cream}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={38} cy={31} r={8.5} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Beak */}
            <polygon points="30,31 20,35 30,37" fill={c.orange} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            {/* Mini Crown */}
            <polygon points="33,22 35,14 38,19 41,14 43,22" fill={c.gold} stroke={c.ink} strokeWidth={1.6} strokeLinejoin="round" />
            <circle cx={36} cy={31} r={1.6} fill={c.ink} />
            {/* Pink Lotus Flower */}
            <ellipse cx={28} cy={74} rx={8} ry={5} fill={c.pink} stroke={c.ink} strokeWidth={1.6} />
            <ellipse cx={28} cy={71} rx={4.5} ry={5.5} fill={c.pinkSoft} stroke={c.ink} strokeWidth={1.5} />
          </g>
        );

      // =====================================================================
      // 2. COZY WINTER & HOLIDAY (15 patches)
      // =====================================================================
      case 'snowman':
        return (
          <g>
            <circle cx={50} cy={68} r={18} fill={c.paper} stroke={c.ink} strokeWidth={sw} />
            <circle cx={50} cy={43} r={13} fill={c.paper} stroke={c.ink} strokeWidth={sw} />
            {/* Scarf */}
            <rect x={38} y={51} width={24} height={6} rx={3} fill={c.red} stroke={c.ink} strokeWidth={1.8} />
            <path d="M 55 56 L 62 67 L 54 69 L 49 57 Z" fill={c.red} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            {/* Top Hat */}
            <line x1={33} y1={31} x2={67} y2={31} stroke={c.ink} strokeWidth={3.5} strokeLinecap="round" />
            <rect x={39} y={14} width={22} height={17} rx={2.5} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            <rect x={39} y={25} width={22} height={5} fill={c.red} stroke={c.ink} strokeWidth={1.4} />
            {/* Carrot Nose & Eyes */}
            <polygon points="50,43 62,46 50,48" fill={c.orange} stroke={c.ink} strokeWidth={1.5} strokeLinejoin="round" />
            <circle cx={45} cy={40} r={1.8} fill={c.ink} />
            <circle cx={54} cy={40} r={1.8} fill={c.ink} />
            {/* Buttons */}
            <circle cx={50} cy={63} r={2.2} fill={c.ink} />
            <circle cx={50} cy={72} r={2.2} fill={c.ink} />
          </g>
        );

      case 'gingerbread':
        return (
          <g>
            {/* Arms & Legs */}
            <line x1={22} y1={52} x2={78} y2={52} stroke={c.ink} strokeWidth={15} strokeLinecap="round" />
            <line x1={22} y1={52} x2={78} y2={52} stroke={c.brown} strokeWidth={10.5} strokeLinecap="round" />
            <line x1={42} y1={66} x2={34} y2={82} stroke={c.ink} strokeWidth={15} strokeLinecap="round" />
            <line x1={42} y1={66} x2={34} y2={82} stroke={c.brown} strokeWidth={10.5} strokeLinecap="round" />
            <line x1={58} y1={66} x2={66} y2={82} stroke={c.ink} strokeWidth={15} strokeLinecap="round" />
            <line x1={58} y1={66} x2={66} y2={82} stroke={c.brown} strokeWidth={10.5} strokeLinecap="round" />
            {/* Torso & Head */}
            <rect x={36} y={44} width={28} height={28} rx={10} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <circle cx={50} cy={31} r={15} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            {/* Icing Bow Tie */}
            <polygon points="41,45 50,49 41,53" fill={c.red} stroke={c.ink} strokeWidth={1.5} />
            <polygon points="59,45 50,49 59,53" fill={c.red} stroke={c.ink} strokeWidth={1.5} />
            {/* Face & Gumdrop Buttons */}
            <circle cx={45} cy={29} r={2.2} fill={c.paper} stroke={c.ink} strokeWidth={1.2} />
            <circle cx={55} cy={29} r={2.2} fill={c.paper} stroke={c.ink} strokeWidth={1.2} />
            <path d="M 44 36 Q 50 41 56 36" fill="none" stroke={c.paper} strokeWidth={2.2} strokeLinecap="round" />
            <circle cx={50} cy={57} r={3} fill={c.green} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={50} cy={65} r={3} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'pine-tree':
        return (
          <g>
            <rect x={44} y={73} width={12} height={13} rx={2} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <polygon points="50,38 22,74 78,74" fill={c.green} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="50,27 28,58 72,58" fill={c.green} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="50,18 35,42 65,42" fill={c.green} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="50,10 52,16 58,16 53,20 55,25 50,22 45,25 47,20 42,16 48,16" fill={c.yellow} stroke={c.ink} strokeWidth={1.5} strokeLinejoin="round" />
            <circle cx={44} cy={46} r={3.5} fill={c.red} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={57} cy={52} r={3.5} fill={c.gold} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={38} cy={65} r={3.5} fill={c.blue} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={60} cy={66} r={3.5} fill={c.red} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'snow-globe':
        return (
          <g>
            <circle cx={50} cy={46} r={28} fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Inner Mini Tree & Snow Ground */}
            <path d="M 26 58 C 38 54, 62 54, 74 58 C 68 68, 59 73, 50 73 C 41 73, 32 68, 26 58 Z" fill={c.paper} stroke={c.ink} strokeWidth={1.6} />
            <polygon points="50,29 37,56 63,56" fill={c.green} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Snow Dots */}
            <circle cx={35} cy={38} r={2} fill={c.paper} stroke={c.ink} strokeWidth={1} />
            <circle cx={63} cy={35} r={2} fill={c.paper} stroke={c.ink} strokeWidth={1} />
            <circle cx={38} cy={29} r={1.8} fill={c.paper} stroke={c.ink} strokeWidth={1} />
            <circle cx={66} cy={46} r={1.8} fill={c.paper} stroke={c.ink} strokeWidth={1} />
            {/* Wooden Base */}
            <path d="M 28 70 L 72 70 L 77 84 L 23 84 Z" fill={c.red} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <rect x={39} y={74} width={22} height={6} rx={2} fill={c.gold} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'reindeer':
        return (
          <g>
            {/* Antlers */}
            <path d="M 38 30 L 30 14 M 34 22 L 24 20 M 36 25 L 40 16" fill="none" stroke={c.ink} strokeWidth={3} strokeLinecap="round" />
            <path d="M 62 30 L 70 14 M 66 22 L 76 20 M 64 25 L 60 16" fill="none" stroke={c.ink} strokeWidth={3} strokeLinecap="round" />
            {/* Ears */}
            <ellipse cx={27} cy={38} rx={9} ry={5} transform="rotate(-20 27 38)" fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={73} cy={38} rx={9} ry={5} transform="rotate(20 73 38)" fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            {/* Body & Collar */}
            <path d="M 34 65 C 34 58, 66 58, 66 65 L 68 83 L 32 83 Z" fill={c.brown} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <rect x={36} y={62} width={28} height={7} rx={3} fill={c.green} stroke={c.ink} strokeWidth={1.7} />
            <circle cx={50} cy={70} r={4} fill={c.gold} stroke={c.ink} strokeWidth={1.5} />
            {/* Head */}
            <ellipse cx={50} cy={45} rx={19} ry={17} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={50} cy={52} rx={12} ry={9} fill={c.tan} stroke={c.ink} strokeWidth={1.6} />
            {/* Red Nose & Eyes */}
            <circle cx={50} cy={50} r={5} fill={c.red} stroke={c.ink} strokeWidth={1.7} />
            <circle cx={42} cy={41} r={2.2} fill={c.ink} />
            <circle cx={58} cy={41} r={2.2} fill={c.ink} />
          </g>
        );

      case 'mittens':
        return (
          <g>
            {/* Yarn Cord */}
            <path d="M 33 24 C 42 12, 58 12, 67 24" fill="none" stroke={c.ink} strokeWidth={2.2} strokeDasharray="4 3" strokeLinecap="round" />
            {/* Left Mitten */}
            <path
              d="M 24 38 C 24 26, 44 26, 44 38 L 44 52 L 50 47 C 53 45, 56 49, 53 53 L 44 63 L 44 74 L 24 74 Z"
              fill={c.red}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <rect x={22} y={70} width={24} height={10} rx={3} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Right Mitten */}
            <path
              d="M 76 38 C 76 26, 56 26, 56 38 L 56 52 L 50 47 C 47 45, 44 49, 47 53 L 56 63 L 56 74 L 76 74 Z"
              fill={c.blue}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <rect x={54} y={70} width={24} height={10} rx={3} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <circle cx={34} cy={45} r={4} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={66} cy={45} r={4} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'snowflake':
        return (
          <g>
            {[0, 60, 120].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 50 50)`}>
                <line x1={50} y1={16} x2={50} y2={84} stroke={c.ink} strokeWidth={4.2} strokeLinecap="round" />
                <line x1={50} y1={16} x2={50} y2={84} stroke={c.blueSoft} strokeWidth={1.8} strokeLinecap="round" />
                <polyline points="42,27 50,35 58,27" fill="none" stroke={c.ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="42,73 50,65 58,73" fill="none" stroke={c.ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
            <polygon points="50,40 59,45 59,55 50,60 41,55 41,45" fill={c.blue} stroke={c.ink} strokeWidth={sw} />
          </g>
        );

      case 'cocoa':
        return (
          <g>
            {/* Steam */}
            <path d="M 38 26 Q 34 20 39 14" fill="none" stroke={c.ink} strokeWidth={2} strokeLinecap="round" />
            <path d="M 50 24 Q 46 18 51 12" fill="none" stroke={c.ink} strokeWidth={2} strokeLinecap="round" />
            <path d="M 62 26 Q 58 20 63 14" fill="none" stroke={c.ink} strokeWidth={2} strokeLinecap="round" />
            {/* Mug Handle */}
            <path d="M 70 46 C 84 46, 84 68, 70 68" fill="none" stroke={c.ink} strokeWidth={7} strokeLinecap="round" />
            <path d="M 70 46 C 84 46, 84 68, 70 68" fill="none" stroke={c.teal} strokeWidth={3.5} strokeLinecap="round" />
            {/* Mug Body */}
            <path d="M 24 40 L 72 40 L 68 78 C 68 82, 64 84, 58 84 L 38 84 C 32 84, 28 82, 28 78 Z" fill={c.teal} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Cocoa Rim & Marshmallows */}
            <ellipse cx={48} cy={40} rx={24} ry={6.5} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <rect x={34} y={32} width={10} height={8} rx={3} fill={c.paper} stroke={c.ink} strokeWidth={1.6} />
            <rect x={45} y={30} width={10} height={8} rx={3} fill={c.paper} stroke={c.ink} strokeWidth={1.6} />
            <rect x={55} y={33} width={9} height={7} rx={3} fill={c.paper} stroke={c.ink} strokeWidth={1.6} />
            {/* Heart on Mug */}
            <path d="M 48 58 C 44 53, 38 57, 41 63 L 48 69 L 55 63 C 58 57, 52 53, 48 58 Z" fill={c.pink} stroke={c.ink} strokeWidth={1.6} />
          </g>
        );

      case 'candy-cane':
        return (
          <g>
            <path
              d="M 66 36 C 66 16, 36 16, 36 36 L 36 82"
              fill="none"
              stroke={c.ink}
              strokeWidth={18}
              strokeLinecap="round"
            />
            <path
              d="M 66 36 C 66 16, 36 16, 36 36 L 36 82"
              fill="none"
              stroke={c.paper}
              strokeWidth={13}
              strokeLinecap="round"
            />
            <path
              d="M 66 36 C 66 16, 36 16, 36 36 L 36 82"
              fill="none"
              stroke={c.red}
              strokeWidth={13}
              strokeDasharray="8 9"
              strokeLinecap="butt"
            />
            {/* Festive Bow */}
            <ellipse cx={48} cy={52} rx={9} ry={5} transform="rotate(-20 48 52)" fill={c.green} stroke={c.ink} strokeWidth={1.8} />
            <ellipse cx={25} cy={52} rx={9} ry={5} transform="rotate(20 25 52)" fill={c.green} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={36} cy={52} r={4.5} fill={c.yellow} stroke={c.ink} strokeWidth={1.7} />
          </g>
        );

      case 'gift-box':
        return (
          <g>
            {/* Bow Loops */}
            <ellipse cx={40} cy={26} rx={11} ry={7} transform="rotate(-22 40 26)" fill={c.red} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={60} cy={26} rx={11} ry={7} transform="rotate(22 60 26)" fill={c.red} stroke={c.ink} strokeWidth={sw} />
            {/* Box Base */}
            <rect x={23} y={40} width={54} height={44} rx={4} fill={c.yellow} stroke={c.ink} strokeWidth={sw} />
            {/* Lid */}
            <rect x={19} y={31} width={62} height={13} rx={3} fill={c.gold} stroke={c.ink} strokeWidth={sw} />
            {/* Vertical Ribbon */}
            <rect x={44} y={31} width={12} height={53} fill={c.red} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={50} cy={30} r={5} fill={c.red} stroke={c.ink} strokeWidth={1.8} />
          </g>
        );

      case 'penguin':
        return (
          <g>
            {/* Feet */}
            <ellipse cx={38} cy={82} rx={9} ry={4.5} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={62} cy={82} rx={9} ry={4.5} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            {/* Flippers */}
            <ellipse cx={25} cy={55} rx={7} ry={15} transform="rotate(18 25 55)" fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={75} cy={55} rx={7} ry={15} transform="rotate(-18 75 55)" fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            {/* Body */}
            <ellipse cx={50} cy={53} rx={23} ry={29} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            {/* White Belly */}
            <ellipse cx={50} cy={59} rx={15} ry={20} fill={c.paper} stroke={c.ink} strokeWidth={1.7} />
            {/* Beak & Eyes */}
            <polygon points="44,39 56,39 50,47" fill={c.orange} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            <circle cx={42} cy={34} r={2.2} fill={c.ink} />
            <circle cx={58} cy={34} r={2.2} fill={c.ink} />
            {/* Scarf */}
            <rect x={31} y={47} width={38} height={7} rx={3.5} fill={c.blue} stroke={c.ink} strokeWidth={1.8} />
            <rect x={57} y={53} width={7} height={13} rx={2.5} fill={c.blue} stroke={c.ink} strokeWidth={1.7} />
          </g>
        );

      case 'beanie':
        return (
          <g>
            {/* Pom-pom */}
            <circle cx={50} cy={22} r={10} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Dome */}
            <path d="M 22 62 C 22 30, 78 30, 78 62 Z" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Decorative Stripe */}
            <path d="M 25 51 L 75 51" stroke={c.yellow} strokeWidth={6} />
            <line x1={25} y1={48} x2={75} y2={48} stroke={c.ink} strokeWidth={1.5} />
            <line x1={25} y1={54} x2={75} y2={54} stroke={c.ink} strokeWidth={1.5} />
            {/* Ribbed Brim */}
            <rect x={18} y={60} width={64} height={18} rx={7} fill={c.pink} stroke={c.ink} strokeWidth={sw} />
            {[28, 38, 50, 62, 72].map((rx) => (
              <line key={rx} x1={rx} y1={62} x2={rx} y2={76} stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
            ))}
          </g>
        );

      case 'sleigh':
        return (
          <g>
            {/* Runners */}
            <path d="M 16 74 L 78 74 C 86 74, 88 64, 81 61" fill="none" stroke={c.ink} strokeWidth={4} strokeLinecap="round" />
            <line x1={32} y1={63} x2={32} y2={74} stroke={c.ink} strokeWidth={3} />
            <line x1={62} y1={63} x2={62} y2={74} stroke={c.ink} strokeWidth={3} />
            {/* Sleigh Body */}
            <path
              d="M 20 36 C 24 36, 32 42, 36 50 L 66 50 C 72 50, 76 42, 80 42 C 78 58, 70 65, 58 65 L 28 65 C 20 65, 16 54, 20 36 Z"
              fill={c.red}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <line x1={26} y1={57} x2={68} y2={57} stroke={c.gold} strokeWidth={3.5} strokeLinecap="round" />
            {/* Gift inside */}
            <rect x={42} y={32} width={18} height={18} rx={2} fill={c.green} stroke={c.ink} strokeWidth={1.8} />
            <line x1={51} y1={32} x2={51} y2={50} stroke={c.yellow} strokeWidth={3.2} />
          </g>
        );

      case 'bell':
        return (
          <g>
            {/* Clapper */}
            <circle cx={50} cy={76} r={7} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            {/* Bell Dome */}
            <path
              d="M 50 22 C 34 22, 28 38, 25 58 L 19 72 L 81 72 L 75 58 C 72 38, 66 22, 50 22 Z"
              fill={c.gold}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Shine Line */}
            <path d="M 38 35 C 35 44, 34 52, 32 60" fill="none" stroke={c.paper} strokeWidth={3} strokeLinecap="round" />
            {/* Top Ribbon & Holly */}
            <ellipse cx={39} cy={24} rx={9} ry={5} transform="rotate(-25 39 24)" fill={c.green} stroke={c.ink} strokeWidth={1.7} />
            <ellipse cx={61} cy={24} rx={9} ry={5} transform="rotate(25 61 24)" fill={c.green} stroke={c.ink} strokeWidth={1.7} />
            <circle cx={47} cy={25} r={3.5} fill={c.red} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={53} cy={25} r={3.5} fill={c.red} stroke={c.ink} strokeWidth={1.5} />
          </g>
        );

      case 'shooting-star':
        return (
          <g>
            {/* Comet Tail */}
            <path d="M 16 74 Q 34 62 52 54" fill="none" stroke={c.gold} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M 24 82 Q 42 70 58 60" fill="none" stroke={c.pink} strokeWidth={4} strokeLinecap="round" />
            <path d="M 16 74 Q 34 62 52 54" fill="none" stroke={c.ink} strokeWidth={1.5} strokeDasharray="5 4" strokeLinecap="round" />
            {/* Star */}
            <polygon
              points="61,16 68,33 86,34 72,45 76,63 61,53 46,63 50,45 36,34 54,33"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <circle cx={57} cy={41} r={1.8} fill={c.ink} />
            <circle cx={65} cy={41} r={1.8} fill={c.ink} />
            <path d="M 58 46 Q 61 49 64 46" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      // =====================================================================
      // 3. WOODLAND CRITTERS (15 patches)
      // =====================================================================
      case 'fox':
        return (
          <g>
            {/* Fluffy Tail */}
            <path d="M 56 72 C 74 74, 86 64, 82 50 C 74 52, 68 58, 60 62 Z" fill={c.orange} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <path d="M 74 54 L 82 50 C 84 56, 82 61, 77 64 Z" fill={c.cream} stroke={c.ink} strokeWidth={1.6} />
            {/* Body */}
            <ellipse cx={46} cy={66} rx={16} ry={16} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={46} cy={70} rx={9} ry={11} fill={c.cream} stroke={c.ink} strokeWidth={1.5} />
            {/* Ears */}
            <polygon points="30,36 27,16 42,27" fill={c.orange} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="62,36 65,16 50,27" fill={c.orange} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Head */}
            <path d="M 26 39 C 26 24, 66 24, 66 39 C 66 51, 56 56, 46 56 C 36 56, 26 51, 26 39 Z" fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            {/* White Cheeks */}
            <path d="M 27 42 C 34 40, 42 46, 46 55 C 35 55, 28 49, 27 42 Z" fill={c.cream} stroke={c.ink} strokeWidth={1.5} />
            <path d="M 65 42 C 58 40, 50 46, 46 55 C 57 55, 64 49, 65 42 Z" fill={c.cream} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={46} cy={52} r={2.8} fill={c.ink} />
            <circle cx={38} cy={38} r={2.1} fill={c.ink} />
            <circle cx={54} cy={38} r={2.1} fill={c.ink} />
          </g>
        );

      case 'owl':
        return (
          <g>
            {/* Branch */}
            <line x1={18} y1={80} x2={82} y2={80} stroke={c.brown} strokeWidth={5} strokeLinecap="round" />
            {/* Ear Tufts */}
            <polygon points="31,29 27,17 39,24" fill={c.brown} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="69,29 73,17 61,24" fill={c.brown} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Body */}
            <ellipse cx={50} cy={51} rx={24} ry={28} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            {/* Belly */}
            <ellipse cx={50} cy={62} rx={15} ry={14} fill={c.cream} stroke={c.ink} strokeWidth={1.6} />
            {/* Big Owl Eyes */}
            <circle cx={40} cy={40} r={9.5} fill={c.paper} stroke={c.ink} strokeWidth={sw} />
            <circle cx={60} cy={40} r={9.5} fill={c.paper} stroke={c.ink} strokeWidth={sw} />
            <circle cx={41} cy={40} r={3.5} fill={c.ink} />
            <circle cx={59} cy={40} r={3.5} fill={c.ink} />
            <polygon points="46,45 54,45 50,52" fill={c.gold} stroke={c.ink} strokeWidth={1.6} strokeLinejoin="round" />
          </g>
        );

      case 'hedgehog':
        return (
          <g>
            {/* Spiky Back */}
            <path
              d="M 18 65 L 15 53 L 24 47 L 23 35 L 35 33 L 40 22 L 52 26 L 62 20 L 68 31 L 78 33 L 76 46 L 84 56 L 76 68 Z"
              fill={c.brown}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Smooth Face & Belly */}
            <path
              d="M 22 66 C 22 50, 38 42, 54 44 C 66 46, 76 56, 78 66 C 68 74, 34 74, 22 66 Z"
              fill={c.tan}
              stroke={c.ink}
              strokeWidth={sw}
            />
            {/* Nose & Eye */}
            <circle cx={78} cy={64} r={3.5} fill={c.ink} />
            <circle cx={62} cy={56} r={2.2} fill={c.ink} />
            <circle cx={58} cy={63} r={3.5} fill={c.pinkSoft} />
            {/* Feet */}
            <ellipse cx={36} cy={74} rx={6} ry={4} fill={c.brown} stroke={c.ink} strokeWidth={1.7} />
            <ellipse cx={60} cy={74} rx={6} ry={4} fill={c.brown} stroke={c.ink} strokeWidth={1.7} />
          </g>
        );

      case 'bear':
        return (
          <g>
            {/* Ears */}
            <circle cx={32} cy={27} r={8.5} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <circle cx={68} cy={27} r={8.5} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <circle cx={32} cy={27} r={4} fill={c.tan} />
            <circle cx={68} cy={27} r={4} fill={c.tan} />
            {/* Body */}
            <ellipse cx={50} cy={68} rx={20} ry={16} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={50} cy={70} rx={11} ry={10} fill={c.tan} stroke={c.ink} strokeWidth={1.5} />
            {/* Head */}
            <circle cx={50} cy={41} r={19} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={50} cy={47} rx={9.5} ry={7} fill={c.tan} stroke={c.ink} strokeWidth={1.6} />
            <ellipse cx={50} cy={44} rx={3.8} ry={2.8} fill={c.ink} />
            <circle cx={42} cy={38} r={2.2} fill={c.ink} />
            <circle cx={58} cy={38} r={2.2} fill={c.ink} />
            <path d="M 46 50 Q 50 53 54 50" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'bunny':
        return (
          <g>
            {/* Tall Ears */}
            <ellipse cx={40} cy={25} rx={6.5} ry={16} transform="rotate(-10 40 25)" fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={60} cy={25} rx={6.5} ry={16} transform="rotate(10 60 25)" fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={40} cy={26} rx={3} ry={10} transform="rotate(-10 40 26)" fill={c.pinkSoft} />
            <ellipse cx={60} cy={26} rx={3} ry={10} transform="rotate(10 60 26)" fill={c.pinkSoft} />
            {/* Fluffy Tail */}
            <circle cx={70} cy={70} r={7} fill={c.paper} stroke={c.ink} strokeWidth={sw} />
            {/* Body & Head */}
            <ellipse cx={48} cy={68} rx={17} ry={15} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <circle cx={50} cy={47} r={15} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            <polygon points="47,48 53,48 50,52" fill={c.pink} stroke={c.ink} strokeWidth={1.3} />
            <circle cx={43} cy={44} r={2} fill={c.ink} />
            <circle cx={57} cy={44} r={2} fill={c.ink} />
            <line x1={28} y1={49} x2={37} y2={50} stroke={c.ink} strokeWidth={1.4} strokeLinecap="round" />
            <line x1={63} y1={50} x2={72} y2={49} stroke={c.ink} strokeWidth={1.4} strokeLinecap="round" />
          </g>
        );

      case 'acorn':
        return (
          <g>
            <path d="M 50 24 L 53 14" stroke={c.ink} strokeWidth={4} strokeLinecap="round" />
            {/* Nut Body */}
            <path d="M 28 44 L 72 44 C 72 68, 60 80, 50 84 C 40 80, 28 68, 28 44 Z" fill={c.tan} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Cap */}
            <path d="M 22 44 C 22 24, 78 24, 78 44 C 66 49, 34 49, 22 44 Z" fill={c.brown} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <line x1={35} y1={31} x2={44} y2={45} stroke={c.ink} strokeWidth={1.4} />
            <line x1={50} y1={28} x2={58} y2={45} stroke={c.ink} strokeWidth={1.4} />
            <line x1={64} y1={31} x2={55} y2={45} stroke={c.ink} strokeWidth={1.4} />
            <line x1={48} y1={29} x2={38} y2={45} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'mushroom':
        return (
          <g>
            {/* Stem */}
            <path d="M 38 52 L 62 52 L 66 80 C 66 84, 34 84, 34 80 Z" fill={c.cream} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Spotted Cap */}
            <path d="M 16 54 C 16 20, 84 20, 84 54 C 66 59, 34 59, 16 54 Z" fill={c.red} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <circle cx={34} cy={41} r={5.5} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={52} cy={32} r={6} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={68} cy={43} r={5} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
          </g>
        );

      case 'maple-leaf':
        return (
          <g>
            <line x1={50} y1={66} x2={50} y2={86} stroke={c.ink} strokeWidth={3.5} strokeLinecap="round" />
            <polygon
              points="50,15 58,34 77,28 68,46 83,55 64,62 68,72 50,67 32,72 36,62 17,55 32,46 23,28 42,34"
              fill={c.orange}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <line x1={50} y1={24} x2={50} y2={67} stroke={c.ink} strokeWidth={1.6} />
            <line x1={50} y1={52} x2={32} y2={39} stroke={c.ink} strokeWidth={1.4} />
            <line x1={50} y1={52} x2={68} y2={39} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'pinecone':
        return (
          <g>
            {/* Pine Needles */}
            <line x1={50} y1={26} x2={30} y2={16} stroke={c.green} strokeWidth={4} strokeLinecap="round" />
            <line x1={50} y1={26} x2={70} y2={16} stroke={c.green} strokeWidth={4} strokeLinecap="round" />
            <line x1={50} y1={26} x2={50} y2={12} stroke={c.green} strokeWidth={4} strokeLinecap="round" />
            {/* Cone Body */}
            <ellipse cx={50} cy={56} rx={22} ry={27} fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            {/* Scale Scallops */}
            <path d="M 32 45 Q 41 53 50 45 Q 59 53 68 45" fill="none" stroke={c.ink} strokeWidth={1.8} />
            <path d="M 29 58 Q 39 66 50 58 Q 61 66 71 58" fill="none" stroke={c.ink} strokeWidth={1.8} />
            <path d="M 34 71 Q 42 78 50 71 Q 58 78 66 71" fill="none" stroke={c.ink} strokeWidth={1.8} />
          </g>
        );

      case 'squirrel':
        return (
          <g>
            {/* Big Curled Tail */}
            <path
              d="M 56 72 C 80 74, 88 48, 76 30 C 66 18, 52 24, 54 36 C 62 34, 68 42, 64 54 C 62 60, 56 64, 52 66 Z"
              fill={c.orange}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Body */}
            <ellipse cx={43} cy={65} rx={15} ry={16} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={38} cy={66} rx={8} ry={10} fill={c.cream} stroke={c.ink} strokeWidth={1.4} />
            {/* Head */}
            <circle cx={38} cy={41} r={13} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            <polygon points="36,28 42,18 46,29" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Acorn Held */}
            <circle cx={26} cy={61} r={5.5} fill={c.brown} stroke={c.ink} strokeWidth={1.6} />
            <circle cx={34} cy={39} r={2} fill={c.ink} />
            <circle cx={26} cy={43} r={1.8} fill={c.ink} />
          </g>
        );

      case 'deer':
        return (
          <g>
            {/* Ears */}
            <ellipse cx={28} cy={32} rx={9} ry={5} transform="rotate(-25 28 32)" fill={c.tan} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={64} cy={32} rx={9} ry={5} transform="rotate(25 64 32)" fill={c.tan} stroke={c.ink} strokeWidth={sw} />
            {/* Legs */}
            <rect x={36} y={66} width={7} height={18} rx={3} fill={c.tan} stroke={c.ink} strokeWidth={1.9} />
            <rect x={60} y={66} width={7} height={18} rx={3} fill={c.tan} stroke={c.ink} strokeWidth={1.9} />
            {/* Body */}
            <ellipse cx={53} cy={61} rx={21} ry={13} fill={c.tan} stroke={c.ink} strokeWidth={sw} />
            {/* Fawn Spots */}
            <circle cx={53} cy={56} r={2.5} fill={c.cream} />
            <circle cx={61} cy={58} r={2.5} fill={c.cream} />
            <circle cx={57} cy={63} r={2} fill={c.cream} />
            {/* Neck & Head */}
            <circle cx={46} cy={38} r={14} fill={c.tan} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={36} cy={42} rx={7} ry={5} fill={c.cream} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={32} cy={41} r={2.4} fill={c.ink} />
            <circle cx={44} cy={36} r={2} fill={c.ink} />
          </g>
        );

      case 'raccoon':
        return (
          <g>
            {/* Striped Tail */}
            <path d="M 60 72 C 76 74, 86 64, 82 52 C 74 52, 66 58, 60 64 Z" fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            <line x1={69} y1={58} x2={75} y2={68} stroke={c.ink} strokeWidth={3} />
            {/* Ears */}
            <circle cx={33} cy={27} r={7} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            <circle cx={61} cy={27} r={7} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            {/* Body */}
            <ellipse cx={47} cy={68} rx={17} ry={15} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            {/* Head */}
            <ellipse cx={47} cy={42} rx={19} ry={16} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            {/* Eye Mask */}
            <ellipse cx={38} cy={41} rx={7} ry={5} fill={c.ink} />
            <ellipse cx={56} cy={41} rx={7} ry={5} fill={c.ink} />
            <circle cx={38} cy={41} r={2} fill={c.paper} />
            <circle cx={56} cy={41} r={2} fill={c.paper} />
            <ellipse cx={47} cy={49} rx={8} ry={5.5} fill={c.paper} stroke={c.ink} strokeWidth={1.5} />
            <circle cx={47} cy={48} r={2.5} fill={c.ink} />
          </g>
        );

      case 'berries':
        return (
          <g>
            <path d="M 24 76 Q 48 58 70 24" fill="none" stroke={c.ink} strokeWidth={3} strokeLinecap="round" />
            <ellipse cx={36} cy={48} rx={12} ry={7} transform="rotate(-35 36 48)" fill={c.green} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={64} cy={56} rx={12} ry={7} transform="rotate(20 64 56)" fill={c.green} stroke={c.ink} strokeWidth={sw} />
            <circle cx={58} cy={34} r={7.5} fill={c.red} stroke={c.ink} strokeWidth={sw} />
            <circle cx={46} cy={64} r={7.5} fill={c.red} stroke={c.ink} strokeWidth={sw} />
            <circle cx={72} cy={42} r={7} fill={c.red} stroke={c.ink} strokeWidth={sw} />
            <circle cx={50} cy={42} r={7} fill={c.red} stroke={c.ink} strokeWidth={sw} />
          </g>
        );

      case 'songbird':
        return (
          <g>
            {/* Legs */}
            <line x1={44} y1={72} x2={42} y2={82} stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={54} y1={72} x2={56} y2={82} stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
            {/* Tail */}
            <polygon points="66,54 84,42 80,62" fill={c.blue} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Plump Body */}
            <ellipse cx={48} cy={54} rx={23} ry={19} fill={c.blue} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={44} cy={61} rx={14} ry={10} fill={c.cream} stroke={c.ink} strokeWidth={1.5} />
            {/* Wing */}
            <ellipse cx={54} cy={54} rx={12} ry={8} transform="rotate(-12 54 54)" fill={c.blueSoft} stroke={c.ink} strokeWidth={1.8} />
            {/* Beak & Eye */}
            <polygon points="26,48 16,52 26,56" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            <circle cx={35} cy={46} r={2.4} fill={c.ink} />
          </g>
        );

      case 'campfire':
        return (
          <g>
            {/* Outer Flame */}
            <path
              d="M 50 16 C 66 34, 74 48, 70 62 C 66 72, 34 72, 30 62 C 26 48, 34 34, 50 16 Z"
              fill={c.orange}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Inner Flame */}
            <path
              d="M 50 36 C 58 46, 61 55, 58 63 C 54 68, 46 68, 42 63 C 39 55, 42 46, 50 36 Z"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={1.7}
            />
            {/* Crossed Logs */}
            <rect x={20} y={66} width={60} height={11} rx={5} transform="rotate(12 50 71)" fill={c.brown} stroke={c.ink} strokeWidth={sw} />
            <rect x={20} y={66} width={60} height={11} rx={5} transform="rotate(-12 50 71)" fill={c.tan} stroke={c.ink} strokeWidth={sw} />
          </g>
        );

      // =====================================================================
      // 4. SPACE & DINOSAURS (15 patches)
      // =====================================================================
      case 'trex':
        return (
          <g>
            {/* Tail & Body */}
            <path
              d="M 20 68 C 28 68, 34 62, 38 52 L 38 30 C 38 20, 68 20, 72 30 L 72 42 C 72 47, 64 49, 58 49 L 58 72 C 58 78, 40 78, 20 68 Z"
              fill={c.green}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Belly */}
            <path d="M 52 50 L 58 50 L 58 70 C 50 70, 48 60, 52 50 Z" fill={c.yellow} stroke={c.ink} strokeWidth={1.5} />
            {/* Legs */}
            <rect x={39} y={70} width={9} height={14} rx={3} fill={c.green} stroke={c.ink} strokeWidth={sw} />
            <rect x={52} y={70} width={9} height={14} rx={3} fill={c.green} stroke={c.ink} strokeWidth={sw} />
            {/* Cute Tiny Arm */}
            <path d="M 58 54 L 68 56 L 68 60" fill="none" stroke={c.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={58} cy={31} r={2.3} fill={c.ink} />
            <path d="M 58 41 L 70 40" stroke={c.ink} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        );

      case 'triceratops':
        return (
          <g>
            {/* Legs */}
            <rect x={29} y={65} width={9} height={17} rx={3} fill={c.teal} stroke={c.ink} strokeWidth={sw} />
            <rect x={54} y={65} width={9} height={17} rx={3} fill={c.teal} stroke={c.ink} strokeWidth={sw} />
            {/* Body */}
            <ellipse cx={45} cy={59} rx={22} ry={15} fill={c.teal} stroke={c.ink} strokeWidth={sw} />
            {/* Frill */}
            <circle cx={63} cy={45} r={14} fill={c.yellow} stroke={c.ink} strokeWidth={sw} />
            {/* Head */}
            <ellipse cx={72} cy={52} rx={13} ry={10} fill={c.teal} stroke={c.ink} strokeWidth={sw} />
            {/* Horns */}
            <polygon points="69,43 76,30 75,45" fill={c.cream} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            <polygon points="79,48 86,42 82,52" fill={c.cream} stroke={c.ink} strokeWidth={1.7} strokeLinejoin="round" />
            <circle cx={72} cy={50} r={2} fill={c.ink} />
          </g>
        );

      case 'stegosaurus':
        return (
          <g>
            {/* Back Plates */}
            <polygon points="34,46 41,28 48,46" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            <polygon points="46,44 55,24 62,44" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            <polygon points="58,48 67,33 72,50" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Legs */}
            <rect x={34} y={66} width={9} height={16} rx={3} fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            <rect x={58} y={66} width={9} height={16} rx={3} fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            {/* Body */}
            <path d="M 22 64 C 28 44, 68 40, 78 62 L 84 66 L 26 70 Z" fill={c.purple} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Small Head */}
            <ellipse cx={23} cy={61} rx={9} ry={7} fill={c.purpleSoft} stroke={c.ink} strokeWidth={sw} />
            <circle cx={20} cy={59} r={1.8} fill={c.ink} />
          </g>
        );

      case 'brontosaurus':
        return (
          <g>
            {/* Legs */}
            <rect x={36} y={68} width={9} height={16} rx={3} fill={c.blue} stroke={c.ink} strokeWidth={sw} />
            <rect x={56} y={68} width={9} height={16} rx={3} fill={c.blue} stroke={c.ink} strokeWidth={sw} />
            {/* Tail & Body & Long Neck */}
            <path
              d="M 80 72 C 70 72, 66 56, 52 54 C 42 54, 38 46, 36 28 C 36 21, 22 21, 22 29 C 22 35, 29 36, 30 40 L 32 66 C 32 74, 68 76, 80 72 Z"
              fill={c.blue}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <circle cx={52} cy={60} r={3.2} fill={c.blueSoft} stroke={c.ink} strokeWidth={1.3} />
            <circle cx={60} cy={64} r={2.5} fill={c.blueSoft} stroke={c.ink} strokeWidth={1.3} />
            <circle cx={27} cy={27} r={1.9} fill={c.ink} />
          </g>
        );

      case 'dino-egg':
        return (
          <g>
            {/* Peeking Baby Dino Head */}
            <circle cx={50} cy={38} r={15} fill={c.green} stroke={c.ink} strokeWidth={sw} />
            <circle cx={44} cy={36} r={2} fill={c.ink} />
            <circle cx={56} cy={36} r={2} fill={c.ink} />
            <path d="M 46 42 Q 50 45 54 42" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
            {/* Cracked Bottom Shell */}
            <path
              d="M 27 52 L 36 45 L 44 53 L 52 44 L 60 53 L 73 48 C 75 68, 65 82, 50 82 C 35 82, 25 68, 27 52 Z"
              fill={c.cream}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <circle cx={40} cy={66} r={4} fill={c.orange} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={58} cy={62} r={3.5} fill={c.teal} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={52} cy={74} r={3} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'rocket':
        return (
          <g>
            {/* Exhaust Flame */}
            <polygon points="42,72 50,87 58,72" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
            {/* Side Fins */}
            <polygon points="34,56 20,74 36,70" fill={c.red} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            <polygon points="66,56 80,74 64,70" fill={c.red} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Fuselage */}
            <path d="M 50 14 C 64 26, 66 48, 64 72 L 36 72 C 34 48, 36 26, 50 14 Z" fill={c.cream} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Nose Cone */}
            <path d="M 50 14 C 57 20, 61 28, 62 34 L 38 34 C 39 28, 43 20, 50 14 Z" fill={c.red} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Porthole */}
            <circle cx={50} cy={49} r={9} fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            <circle cx={47} cy={46} r={2.2} fill={c.paper} />
          </g>
        );

      case 'saturn':
        return (
          <g>
            {/* Back Ring */}
            <ellipse cx={50} cy={50} rx={36} ry={11} transform="rotate(-22 50 50)" fill="none" stroke={c.ink} strokeWidth={6} />
            <ellipse cx={50} cy={50} rx={36} ry={11} transform="rotate(-22 50 50)" fill="none" stroke={c.yellow} strokeWidth={2.8} />
            {/* Planet Sphere */}
            <circle cx={50} cy={50} r={21} fill={c.orange} stroke={c.ink} strokeWidth={sw} />
            <path d="M 31 45 Q 50 40 69 45" fill="none" stroke={c.yellow} strokeWidth={4} />
            {/* Front Ring Arc */}
            <path d="M 18 63 C 34 65, 66 52, 82 37" fill="none" stroke={c.ink} strokeWidth={6} strokeLinecap="round" />
            <path d="M 18 63 C 34 65, 66 52, 82 37" fill="none" stroke={c.yellow} strokeWidth={2.8} strokeLinecap="round" />
          </g>
        );

      case 'helmet':
        return (
          <g>
            {/* Side Ear Pods */}
            <rect x={18} y={42} width={8} height={20} rx={4} fill={c.red} stroke={c.ink} strokeWidth={sw} />
            <rect x={74} y={42} width={8} height={20} rx={4} fill={c.red} stroke={c.ink} strokeWidth={sw} />
            {/* Helmet Shell */}
            <circle cx={50} cy={50} r={28} fill={c.cream} stroke={c.ink} strokeWidth={sw} />
            {/* Neck Ring */}
            <rect x={30} y={71} width={40} height={10} rx={4} fill={c.gray} stroke={c.ink} strokeWidth={sw} />
            {/* Visor */}
            <rect x={30} y={34} width={40} height={28} rx={13} fill={c.blue} stroke={c.ink} strokeWidth={sw} />
            <path d="M 38 41 C 42 38, 48 38, 52 40" fill="none" stroke={c.paper} strokeWidth={3} strokeLinecap="round" />
          </g>
        );

      case 'crescent-moon':
        return (
          <g>
            <path
              d="M 64 22 C 42 20, 24 36, 26 57 C 28 76, 48 86, 68 78 C 52 76, 42 64, 44 48 C 46 35, 54 27, 64 22 Z"
              fill={c.yellow}
              stroke={c.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <polygon
              points="69,36 72,43 79,43 73,47 75,54 69,50 63,54 65,47 59,43 66,43"
              fill={c.gold}
              stroke={c.ink}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            <circle cx={38} cy={52} r={2} fill={c.ink} />
            <path d="M 36 58 Q 40 61 43 58" fill="none" stroke={c.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'comet':
        return (
          <g>
            <path d="M 20 76 L 52 46" stroke={c.blue} strokeWidth={8} strokeLinecap="round" />
            <path d="M 32 82 L 62 54" stroke={c.purpleSoft} strokeWidth={6} strokeLinecap="round" />
            <path d="M 18 64 L 46 38" stroke={c.yellow} strokeWidth={5} strokeLinecap="round" />
            <circle cx={63} cy={38} r={17} fill={c.gold} stroke={c.ink} strokeWidth={sw} />
            <circle cx={58} cy={34} r={4} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={69} cy={43} r={3} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
          </g>
        );

      case 'ufo':
        return (
          <g>
            {/* Glass Dome */}
            <path d="M 32 48 C 32 24, 68 24, 68 48 Z" fill={c.blueSoft} stroke={c.ink} strokeWidth={sw} />
            {/* Tiny Alien */}
            <circle cx={50} cy={40} r={7.5} fill={c.green} stroke={c.ink} strokeWidth={1.7} />
            <circle cx={47} cy={39} r={1.6} fill={c.ink} />
            <circle cx={53} cy={39} r={1.6} fill={c.ink} />
            {/* Saucer Disk */}
            <ellipse cx={50} cy={54} rx={34} ry={13} fill={c.purple} stroke={c.ink} strokeWidth={sw} />
            {/* Blinking Lights */}
            <circle cx={30} cy={55} r={3.5} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={50} cy={59} r={3.5} fill={c.pink} stroke={c.ink} strokeWidth={1.4} />
            <circle cx={70} cy={55} r={3.5} fill={c.yellow} stroke={c.ink} strokeWidth={1.4} />
            {/* Landing Legs */}
            <line x1={34} y1={65} x2={28} y2={76} stroke={c.ink} strokeWidth={3} strokeLinecap="round" />
            <line x1={66} y1={65} x2={72} y2={76} stroke={c.ink} strokeWidth={3} strokeLinecap="round" />
          </g>
        );

      case 'volcano':
        return (
          <g>
            {/* Smoke Puff */}
            <circle cx={44} cy={22} r={7} fill={c.gray} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={55} cy={19} r={8.5} fill={c.gray} stroke={c.ink} strokeWidth={1.8} />
            <circle cx={65} cy={24} r={6} fill={c.gray} stroke={c.ink} strokeWidth={1.8} />
            {/* Mountain Cone */}
            <polygon points="36,36 64,36 82,82 18,82" fill={c.brown} stroke={c.ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Lava Crown */}
            <path d="M 36 36 L 64 36 L 68 48 L 58 44 L 52 54 L 44 44 L 33 49 Z" fill={c.orange} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" />
          </g>
        );

      case 'footprint':
        return (
          <g>
            {/* Three Dino Toes */}
            <ellipse cx={30} cy={32} rx={7} ry={13} transform="rotate(-18 30 32)" fill={c.green} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={50} cy={25} rx={7.5} ry={14} fill={c.green} stroke={c.ink} strokeWidth={sw} />
            <ellipse cx={70} cy={32} rx={7} ry={13} transform="rotate(18 70 32)" fill={c.green} stroke={c.ink} strokeWidth={sw} />
            {/* Heel Pad */}
            <path d="M 31 54 C 31 44, 69 44, 69 54 C 69 72, 60 82, 50 82 C 40 82, 31 72, 31 54 Z" fill={c.green} stroke={c.ink} strokeWidth={sw} />
          </g>
        );

      case 'palm-leaf':
        return (
          <g>
            <path d="M 24 82 Q 46 56 76 20" fill="none" stroke={c.ink} strokeWidth={3.2} strokeLinecap="round" />
            {[
              { cx: 36, cy: 52, rot: -55 },
              { cx: 47, cy: 38, rot: -45 },
              { cx: 60, cy: 26, rot: -35 },
              { cx: 52, cy: 64, rot: 20 },
              { cx: 63, cy: 51, rot: 12 },
              { cx: 73, cy: 38, rot: 5 },
            ].map((leaf, i) => (
              <ellipse
                key={i}
                cx={leaf.cx}
                cy={leaf.cy}
                rx={13}
                ry={5}
                transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
                fill={c.green}
                stroke={c.ink}
                strokeWidth={1.8}
              />
            ))}
          </g>
        );

      case 'constellation':
      default:
        return (
          <g>
            {/* Connecting Star Lines */}
            <polyline
              points="26,68 42,36 62,56 76,28"
              fill="none"
              stroke={c.ink}
              strokeWidth={1.8}
              strokeDasharray="4 3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              { cx: 26, cy: 68, r: 9, fill: c.yellow },
              { cx: 42, cy: 36, r: 12, fill: c.gold },
              { cx: 62, cy: 56, r: 10, fill: c.blueSoft },
              { cx: 76, cy: 28, r: 9, fill: c.yellow },
            ].map((s, idx) => (
              <polygon
                key={idx}
                points={`${s.cx},${s.cy - s.r} ${s.cx + s.r * 0.28},${s.cy - s.r * 0.28} ${s.cx + s.r},${s.cy - s.r * 0.2} ${s.cx + s.r * 0.42},${s.cy + s.r * 0.25} ${s.cx + s.r * 0.6},${s.cy + s.r * 0.9} ${s.cx},${s.cy + s.r * 0.5} ${s.cx - s.r * 0.6},${s.cy + s.r * 0.9} ${s.cx - s.r * 0.42},${s.cy + s.r * 0.25} ${s.cx - s.r},${s.cy - s.r * 0.2} ${s.cx - s.r * 0.28},${s.cy - s.r * 0.28}`}
                fill={s.fill}
                stroke={c.ink}
                strokeWidth={1.7}
                strokeLinejoin="round"
              />
            ))}
          </g>
        );
    }
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Scissor Cutting Guide Outline */}
      {cutStyle === 'contour' ? (
        <rect
          x={5}
          y={5}
          width={90}
          height={90}
          rx={28}
          ry={28}
          fill={c.paper}
          stroke={c.cutLine}
          strokeWidth={1.8}
          strokeDasharray="5.5 4"
          strokeLinecap="round"
        />
      ) : (
        <rect
          x={4}
          y={4}
          width={92}
          height={92}
          rx={4}
          ry={4}
          fill={c.paper}
          stroke={c.cutLine}
          strokeWidth={1.6}
          strokeDasharray="6 4"
          strokeLinecap="round"
        />
      )}

      {/* Centered Vector Illustration */}
      {renderGraphic()}
    </g>
  );
}
