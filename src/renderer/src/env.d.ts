import type { AppApi } from "../../shared/system-status";

declare global {
  interface Window {
    appApi: AppApi;
  }
}
