import { useEffect, useState } from "react";
import { toErrorMessage } from "../../../shared/error-message";

// `load` must keep the same identity between renders, or it reloads forever.
export function useAsyncValue<Value>(load: () => Promise<Value>) {
  const [value, setValue] = useState<Value | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadValue() {
      try {
        setValue(await load());
      } catch (error) {
        setErrorMessage(toErrorMessage(error));
      }
    }
    void loadValue();
  }, [load]);

  return { value, errorMessage };
}
