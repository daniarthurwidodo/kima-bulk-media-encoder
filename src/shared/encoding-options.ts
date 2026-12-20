export type Quality = "high" | "medium" | "small";

export const CONTAINERS = {
  MP4: { extension: "mp4", audioCodec: "aac", outputOptions: ["-movflags", "+faststart"] },
  WEBM: { extension: "webm", audioCodec: "libopus", outputOptions: [] },
};

export interface VideoEncoder {
  name: string;
  label: string;
  container: (typeof CONTAINERS)[keyof typeof CONTAINERS];
  outputOptions: string[];
  isHardware?: boolean;
  // Encoders without `crf` only support a fixed bitrate.
  crf?: Record<Quality, number>;
  qualityOptions?: string[];
}

// 4:2:0 encoders reject odd widths or heights.
const EVEN_SIZE = ["-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2"];
const H264_OPTIONS = [...EVEN_SIZE, "-pix_fmt", "yuv420p"];
// Apple players only open H.265 tagged as hvc1.
const H265_OPTIONS = [...EVEN_SIZE, "-tag:v", "hvc1"];
const ZERO_BITRATE = ["-b:v", "0"];
const { MP4, WEBM } = CONTAINERS;

// GPU encoders are bitrate only: their quality flags differ per vendor.
const gpuEncoder = (name: string, label: string, outputOptions: string[]): VideoEncoder => ({
  name, label, outputOptions, container: MP4, isHardware: true,
});
// Quick Sync takes NV12 rather than planar 4:2:0.
const QSV_H264_OPTIONS = [...EVEN_SIZE, "-pix_fmt", "nv12"];

export const VIDEO_ENCODERS: VideoEncoder[] = [
  { name: "libx264", label: "H.264 (x264)", container: MP4, outputOptions: H264_OPTIONS,
    crf: { high: 18, medium: 23, small: 28 } },
  { name: "libx265", label: "H.265 (x265)", container: MP4, outputOptions: H265_OPTIONS,
    crf: { high: 22, medium: 28, small: 32 } },
  { name: "libvpx-vp9", label: "VP9", container: WEBM, outputOptions: ["-row-mt", "1"],
    crf: { high: 24, medium: 31, small: 38 }, qualityOptions: ZERO_BITRATE },
  { name: "libsvtav1", label: "AV1 (SVT)", container: MP4, outputOptions: EVEN_SIZE,
    crf: { high: 24, medium: 32, small: 40 } },
  { name: "libaom-av1", label: "AV1 (libaom)", container: MP4, outputOptions: ["-cpu-used", "6"],
    crf: { high: 24, medium: 30, small: 38 }, qualityOptions: ZERO_BITRATE },
  gpuEncoder("h264_videotoolbox", "H.264 (Mac hardware)", H264_OPTIONS),
  gpuEncoder("hevc_videotoolbox", "H.265 (Mac hardware)", H265_OPTIONS),
  gpuEncoder("h264_nvenc", "H.264 (NVIDIA)", H264_OPTIONS),
  gpuEncoder("hevc_nvenc", "H.265 (NVIDIA)", H265_OPTIONS),
  gpuEncoder("av1_nvenc", "AV1 (NVIDIA)", EVEN_SIZE),
  gpuEncoder("h264_amf", "H.264 (AMD)", H264_OPTIONS),
  gpuEncoder("hevc_amf", "H.265 (AMD)", H265_OPTIONS),
  gpuEncoder("av1_amf", "AV1 (AMD)", EVEN_SIZE),
  gpuEncoder("h264_qsv", "H.264 (Intel)", QSV_H264_OPTIONS),
  gpuEncoder("hevc_qsv", "H.265 (Intel)", H265_OPTIONS),
  gpuEncoder("av1_qsv", "AV1 (Intel)", EVEN_SIZE),
];

export const RATE_MODES = { QUALITY: "quality", BITRATE: "bitrate" } as const;
export type RateMode = (typeof RATE_MODES)[keyof typeof RATE_MODES];

export const QUALITY_OPTIONS = [
  { value: "high", label: "Light (best quality)" },
  { value: "medium", label: "Balanced" },
  { value: "small", label: "Strong (smallest file)" },
];

export const DEFAULT_BITRATE_KBPS = "5000";

export const BITRATE_OPTIONS = [
  { value: "1000", label: "1 Mbps" },
  { value: "2500", label: "2.5 Mbps" },
  { value: "3000", label: "3 Mbps" },
  { value: "5000", label: "5 Mbps" },
  { value: "8000", label: "8 Mbps" },
  { value: "16000", label: "16 Mbps" },
];

export const SOURCE_FPS = "source";

export const FPS_OPTIONS = [
  { value: SOURCE_FPS, label: "Same as source" },
  { value: "24", label: "24" },
  { value: "30", label: "30" },
  { value: "60", label: "60" },
];

export const VIDEO_FILE_EXTENSIONS = ["mp4", "mov", "mkv", "avi", "webm", "m4v", "wmv", "flv"];
