export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'pastel-storybook'
  | 'warm-craft'
  | 'classroom-color';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type LayoutMode = 'single-sheet' | 'two-page-kit';

export type SweaterStyle = 'crewneck' | 'turtleneck' | 'cardigan';

export type KnitPattern = 'ribbed' | 'cable' | 'argyle' | 'smooth';

export type SweaterColorId =
  | 'lavender'
  | 'berry'
  | 'sage'
  | 'sky'
  | 'buttercream'
  | 'holiday-red';

export type PatchPackId =
  | 'fairy-tale'
  | 'winter-holiday'
  | 'woodland'
  | 'space-dino';

export type PatchCutStyle = 'contour' | 'square';

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
