import { SplashScreen } from "./components/SplashScreen";
import { ThemeToggle } from "./components/ThemeToggle";
import { EncodeForm } from "./features/encoding/EncodeForm";
import { useAsyncValue } from "./hooks/use-async-value";
import { useTheme } from "./hooks/use-theme";
import "./App.css";

const loadEncoders = () => window.appApi.listVideoEncoders();

export function App() {
  const { value: encoders, errorMessage } = useAsyncValue(loadEncoders);
  // Applied here so the loading screen already uses the saved theme.
  const { theme, toggleTheme } = useTheme();

  if (errorMessage) return <p role="alert">{errorMessage}</p>;
  if (!encoders) return <SplashScreen />;
  if (!encoders.length) return <p role="alert">FFmpeg has no supported video encoder.</p>;

  return (
    <main>
      <header>
        <div>
          <h1>Kima Bulk Media Encoder</h1>
          <p className="muted">Compress videos in bulk</p>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>
      <EncodeForm encoders={encoders} />
    </main>
  );
}
