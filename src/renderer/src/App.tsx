import { ThemeToggle } from "./components/ThemeToggle";
import { EncodeForm } from "./features/encoding/EncodeForm";
import { useAsyncValue } from "./hooks/use-async-value";
import "./App.css";

const loadEncoders = () => window.appApi.listVideoEncoders();

export function App() {
  const { value: encoders, errorMessage } = useAsyncValue(loadEncoders);

  if (errorMessage) return <p role="alert">{errorMessage}</p>;
  if (!encoders) return <p className="muted">Loading…</p>;
  if (!encoders.length) return <p role="alert">FFmpeg has no supported video encoder.</p>;

  return (
    <main>
      <header>
        <div>
          <h1>Kima Bulk Media Encoder</h1>
          <p className="muted">Compress videos in bulk</p>
        </div>
        <ThemeToggle />
      </header>
      <EncodeForm encoders={encoders} />
    </main>
  );
}
