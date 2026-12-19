import { EncodeForm } from "./EncodeForm";
import { useAsyncValue } from "./use-async-value";

const loadEncoders = () => window.appApi.listVideoEncoders();

export function App() {
  const { value: encoders, errorMessage } = useAsyncValue(loadEncoders);

  if (errorMessage) return <p role="alert">{errorMessage}</p>;
  if (!encoders) return <p className="muted">Loading…</p>;
  if (!encoders.length) return <p role="alert">FFmpeg has no supported video encoder.</p>;

  return (
    <main>
      <header>
        <h1>Kima Bulk Media Encoder</h1>
        <p className="muted">Compress videos in bulk</p>
      </header>
      <EncodeForm encoders={encoders} />
    </main>
  );
}
