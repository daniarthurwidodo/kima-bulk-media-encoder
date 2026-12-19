import { EncodeForm } from "./EncodeForm";
import { useAsyncValue } from "./use-async-value";

const loadEncoders = () => window.appApi.listVideoEncoders();
const loadStatus = () => window.appApi.getSystemStatus();

export function App() {
  const encoders = useAsyncValue(loadEncoders);
  const status = useAsyncValue(loadStatus);
  const errorMessage = encoders.errorMessage || status.errorMessage;

  if (errorMessage) return <p role="alert">{errorMessage}</p>;
  if (!encoders.value || !status.value) return <p>Loading…</p>;
  if (!encoders.value.length) return <p role="alert">FFmpeg has no supported video encoder.</p>;

  return (
    <main>
      <h1>Kima Bulk Media Encoder</h1>
      <EncodeForm encoders={encoders.value} />
      <footer>
        SQLite {status.value.sqliteVersion} · FFmpeg encoders: {status.value.ffmpegEncoderCount}
      </footer>
    </main>
  );
}
