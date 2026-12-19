/// <reference types="vite/client" />
import type { AppApi } from "../../shared/app-api";

declare global {
  interface Window {
    appApi: AppApi;
  }
}
