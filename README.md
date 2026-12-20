# Kima Bulk Media Encoder

Desktop app that compresses many videos in one go. Built with Electron, React, TypeScript and FFmpeg.

## Features

- Pick one or many videos and an output folder
- Encoders: H.264, H.265, VP9, AV1
- GPU encoders: VideoToolbox on macOS; NVIDIA, AMD and Intel on Windows. Only ones that work on your machine are listed. No Vulkan, and no GPU encoding on Linux, with the bundled FFmpeg
- Compression level or fixed bitrate, and frame rate
- Progress per file and overall, with cancel
- Light theme by default, with a dark mode toggle

## Development

Needs Node.js `^20.19.0` or `>=22.12.0`.

```sh
npm install
npm run dev        # run with hot reload
npm test           # typecheck, build, Playwright tests (opens real windows)
npm run build      # build into out/
npm start          # preview the build
```

FFmpeg comes from `ffmpeg-static`; no system install is needed.

## Packaging

```sh
npm run dist
```

Downloads FFmpeg for each target and writes portable builds to `release/`:

| Platform | File |
|---|---|
| macOS (Apple Silicon, Intel) | `.zip` containing the app |
| Windows x64 | single `.exe` |
| Linux x64 | `.AppImage` |

The builds are not signed with a certificate:

- **macOS:** try to open the app, then System Settings → Privacy & Security → **Open Anyway**.
- **Windows:** **More info → Run anyway**.
- **Linux:** `chmod +x` the AppImage. It may need `libfuse2`, and some distributions (Ubuntu 24.04+) may require `--no-sandbox`.

## Output

- Files are encoded one at a time; a failed file does not stop the rest.
- Existing files are never overwritten: `name.mp4`, then `name (1).mp4`.
- Output is MP4 with AAC audio, or WebM with Opus audio for VP9.
- H.264 output is 8-bit 4:2:0, with no HDR tone mapping.
- Cancelling or quitting removes the unfinished file.

## Troubleshooting

Errors, and the reason a GPU encoder was hidden, are written to `logs/error.log` in the app data folder:

| Platform | Folder |
|---|---|
| Windows | `%APPDATA%\kima-bulk-media-encoder` |
| macOS | `~/Library/Application Support/kima-bulk-media-encoder` |
| Linux | `~/.config/kima-bulk-media-encoder` |

NVIDIA encoders need a recent driver; AV1 (NVIDIA) needs an RTX 40-series card or newer.

## Licensing note

The bundled FFmpeg build is GPL licensed. Check its terms before distributing the app.
