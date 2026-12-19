import { useSystemStatus } from "./use-system-status";

export function App() {
  const { status, errorMessage } = useSystemStatus();

  if (errorMessage) return <p role="alert">{errorMessage}</p>;
  if (!status) return <p>Loading…</p>;

  return (
    <main>
      <h1>Kima Bulk Media Encoder</h1>
      <p>SQLite {status.sqliteVersion}</p>
      <p>FFmpeg encoders: {status.ffmpegEncoderCount}</p>
    </main>
  );
}
