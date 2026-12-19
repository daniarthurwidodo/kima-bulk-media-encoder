import { useEffect, useState } from "react";
import type { SystemStatus } from "../../shared/system-status";

export function useSystemStatus() {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadStatus() {
      try {
        setStatus(await window.appApi.getSystemStatus());
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : String(error));
      }
    }
    void loadStatus();
  }, []);

  return { status, errorMessage };
}
