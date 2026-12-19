// ffmpeg-static only installs the binary for this machine, so fetch one per packaged target.
const { execFileSync } = require("node:child_process");
const { mkdirSync } = require("node:fs");
const path = require("node:path");

// `folder` must match `${os}-${arch}` in electron-builder.yml.
const TARGETS = [
  { folder: "mac-arm64", platform: "darwin", arch: "arm64", file: "ffmpeg" },
  { folder: "mac-x64", platform: "darwin", arch: "x64", file: "ffmpeg" },
  { folder: "linux-x64", platform: "linux", arch: "x64", file: "ffmpeg" },
  { folder: "win-x64", platform: "win32", arch: "x64", file: "ffmpeg.exe" },
];

for (const { folder, platform, arch, file } of TARGETS) {
  const directory = path.join(__dirname, "..", "vendor", "ffmpeg", folder);
  mkdirSync(directory, { recursive: true });
  execFileSync(process.execPath, [require.resolve("ffmpeg-static/install.js")], {
    stdio: "inherit",
    env: {
      ...process.env,
      FFMPEG_BIN: path.join(directory, file),
      npm_config_platform: platform,
      npm_config_arch: arch,
    },
  });
}
