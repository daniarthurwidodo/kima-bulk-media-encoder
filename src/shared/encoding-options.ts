export interface VideoEncoder {
  name: string;
  label: string;
  supportsQuality: boolean;
}

export const VIDEO_ENCODERS: VideoEncoder[] = [
  { name: "libx264", label: "H.264 (x264)", supportsQuality: true },
  { name: "libx265", label: "H.265 (x265)", supportsQuality: true },
  { name: "libvpx-vp9", label: "VP9", supportsQuality: true },
  { name: "libsvtav1", label: "AV1 (SVT)", supportsQuality: true },
  { name: "libaom-av1", label: "AV1 (libaom)", supportsQuality: true },
  { name: "h264_videotoolbox", label: "H.264 (Mac hardware)", supportsQuality: false },
  { name: "hevc_videotoolbox", label: "H.265 (Mac hardware)", supportsQuality: false },
];

export const RATE_MODES = { QUALITY: "quality", BITRATE: "bitrate" } as const;
export type RateMode = (typeof RATE_MODES)[keyof typeof RATE_MODES];

export const QUALITY_OPTIONS = [
  { value: "high", label: "Light (best quality)" },
  { value: "medium", label: "Balanced" },
  { value: "small", label: "Strong (smallest file)" },
];

export const BITRATE_OPTIONS = [
  { value: "1000", label: "1 Mbps" },
  { value: "2500", label: "2.5 Mbps" },
  { value: "5000", label: "5 Mbps" },
  { value: "8000", label: "8 Mbps" },
  { value: "16000", label: "16 Mbps" },
];

export const FPS_OPTIONS = [
  { value: "source", label: "Same as source" },
  { value: "24", label: "24" },
  { value: "30", label: "30" },
  { value: "60", label: "60" },
];

export const VIDEO_FILE_EXTENSIONS = ["mp4", "mov", "mkv", "avi", "webm", "m4v", "wmv", "flv"];
