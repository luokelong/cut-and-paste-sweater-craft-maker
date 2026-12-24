import type { PatchPackId, ThemeId } from '../types/print';

export interface PatchColorSet {
  ink: string;
  paper: string;
  pink: string;
  pinkSoft: string;
  purple: string;
  purpleSoft: string;
  blue: string;
  blueSoft: string;
  teal: string;
  green: string;
  greenSoft: string;
  yellow: string;
  gold: string;
  orange: string;
  red: string;
  brown: string;
  tan: string;
  cream: string;
  gray: string;
  skin: string;
  cutLine: string;
}

export interface PatchPackMeta {
  id: PatchPackId;
  name: string;
  tagline: string;
  patchIds: readonly string[];
}

export const PATCH_PACK_OPTIONS: PatchPackMeta[] = [
  {
    id: 'fairy-tale',
    name: 'Fairy Tale Magic',
    tagline: 'Unicorn, mermaid, castle, dragon & royal charms',
    patchIds: [
      'unicorn',
      'fairy',
      'mermaid',
      'princess',
      'crown',
      'wand',
      'castle',
      'carriage',
      'dragon',
      'pegasus',
      'slipper',
      'spellbook',
      'potion',
      'butterfly',
      'swan',
    ],
  },
  {
    id: 'winter-holiday',
    name: 'Cozy Winter',
    tagline: 'Snowman, reindeer, cocoa, mittens & pine tree',
    patchIds: [
      'snowman',
      'gingerbread',
      'pine-tree',
      'snow-globe',
      'reindeer',
      'mittens',
      'snowflake',
      'cocoa',
      'candy-cane',
      'gift-box',
      'penguin',
      'beanie',
      'sleigh',
      'bell',
      'shooting-star',
    ],
  },
  {
    id: 'woodland',
    name: 'Woodland Critters',
    tagline: 'Fox, owl, hedgehog, bear cub, mushroom & leaf',
    patchIds: [
      'fox',
      'owl',
      'hedgehog',
      'bear',
      'bunny',
      'acorn',
      'mushroom',
      'maple-leaf',
      'pinecone',
      'squirrel',
      'deer',
      'raccoon',
      'berries',
      'songbird',
      'campfire',
    ],
  },
  {
    id: 'space-dino',
    name: 'Space & Dinos',
    tagline: 'T-Rex, triceratops, rocket, Saturn & UFO',
    patchIds: [
      'trex',
      'triceratops',
      'stegosaurus',
      'brontosaurus',
      'dino-egg',
      'rocket',
      'saturn',
      'helmet',
      'crescent-moon',
      'comet',
      'ufo',
      'volcano',
      'footprint',
      'palm-leaf',
      'constellation',
    ],
  },
];

export function getPatchColors(themeId: ThemeId): PatchColorSet {
  if (themeId === 'ink-saver') {
    return {
      ink: '#1C1C1C',
      paper: '#FFFFFF',
      pink: '#FFFFFF',
      pinkSoft: '#FFFFFF',
      purple: '#FFFFFF',
      purpleSoft: '#FFFFFF',
      blue: '#FFFFFF',
      blueSoft: '#FFFFFF',
      teal: '#FFFFFF',
      green: '#FFFFFF',
      greenSoft: '#FFFFFF',
      yellow: '#FFFFFF',
      gold: '#FFFFFF',
      orange: '#FFFFFF',
      red: '#FFFFFF',
      brown: '#FFFFFF',
      tan: '#FFFFFF',
      cream: '#FFFFFF',
      gray: '#F2F2F2',
      skin: '#FFFFFF',
      cutLine: '#2B2B2B',
    };
  }

  if (themeId === 'warm-craft') {
    return {
      ink: '#3F2D24',
      paper: '#FFFDF8',
      pink: '#E298A6',
      pinkSoft: '#F6CFD7',
      purple: '#A683B8',
      purpleSoft: '#D8C5E3',
      blue: '#7DA2C2',
      blueSoft: '#C5DAEC',
      teal: '#77B0A4',
      green: '#82A878',
      greenSoft: '#C4DBBE',
      yellow: '#F1D48A',
      gold: '#D9A74A',
      orange: '#DF8B57',
      red: '#C85E53',
      brown: '#9B6B4D',
      tan: '#D2AE8A',
      cream: '#FAF1E2',
      gray: '#B5ABA2',
      skin: '#F4CEB4',
      cutLine: '#6B5245',
    };
  }

  if (themeId === 'classroom-color') {
    return {
      ink: '#1E293B',
      paper: '#FFFFFF',
      pink: '#F472B6',
      pinkSoft: '#FBCFE8',
      purple: '#A78BFA',
      purpleSoft: '#DDD6FE',
      blue: '#60A5FA',
      blueSoft: '#BFDBFE',
      teal: '#2DD4BF',
      green: '#4ADE80',
      greenSoft: '#BBF7D0',
      yellow: '#FDE047',
      gold: '#F59E0B',
      orange: '#FB923C',
      red: '#F87171',
      brown: '#9A6340',
      tan: '#D6A97A',
      cream: '#FEF9EE',
      gray: '#94A3B8',
      skin: '#FBD3B6',
      cutLine: '#334155',
    };
  }

  // Default color palette: Pastel Storybook (matching reference sheet charm)
  return {
    ink: '#4A2F5E',
    paper: '#FFFFFF',
    pink: '#F09DC2',
    pinkSoft: '#FAD6E7',
    purple: '#B788D4',
    purpleSoft: '#DFC7EF',
    blue: '#8EC5EC',
    blueSoft: '#CBE5F8',
    teal: '#7BCAC0',
    green: '#8EC995',
    greenSoft: '#CBEAD0',
    yellow: '#FCE28D',
    gold: '#E5B454',
    orange: '#F4AE7A',
    red: '#E67C86',
    brown: '#A67558',
    tan: '#DFB995',
    cream: '#FFF8EE',
    gray: '#B6B4C4',
    skin: '#FAD4BA',
    cutLine: '#4A365C',
  };
}
