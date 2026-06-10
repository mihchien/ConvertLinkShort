export type Platform = "facebook" | "instagram" | "tiktok" | "youtube";

export type MediaKind = "video" | "audio";

export interface MediaFormat {
  id: string;
  kind: MediaKind;
  label: string;
  container: "mp4" | "mp3";
  quality: string;
  resolution?: string;
  bitrate?: string;
  fileSize: string;
  hasAudio: boolean;
}

export interface MediaInfo {
  id: string;
  sourceUrl: string;
  platform: Platform;
  title: string;
  author: string;
  thumbnail: string;
  duration: number;
  formats: MediaFormat[];
  createdAt: string;
}

export interface PlatformMeta {
  id: Platform;
  name: string;
  description: string;
  color: string;
  supportsMp3: boolean;
  supportsMp4: boolean;
  urlPatterns: RegExp[];
}

export interface AnalyzeRequest {
  url: string;
}

export interface AnalyzeResponse {
  success: boolean;
  data?: MediaInfo;
  error?: string;
}

export type AdPlacement =
  | "banner-top"
  | "banner-middle"
  | "banner-bottom"
  | "sidebar-desktop";

export type AdProvider = "adsense" | "native" | "custom";

export interface AdSlot {
  id: string;
  name: string;
  placement: AdPlacement;
  provider: AdProvider;
  code: string;
  enabled: boolean;
  impressions: number;
  clicks: number;
}

export interface DailyStat {
  date: string;
  conversions: number;
  downloads: number;
}

export interface PlatformStat {
  platform: Platform;
  conversions: number;
  percentage: number;
}

export interface DashboardStats {
  totalConversions: number;
  totalDownloads: number;
  conversionsToday: number;
  downloadsToday: number;
  conversionGrowth: number;
  downloadGrowth: number;
  dailyStats: DailyStat[];
  platformStats: PlatformStat[];
  formatStats: { format: string; count: number }[];
}
