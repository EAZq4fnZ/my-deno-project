// src/lib/zip/index.ts
import { zipRegistry } from "./registry.ts";

export { zipCodeSchema, zipUtils } from "./core.ts";
export { zipRegistry } from "./registry.ts";
export { useZip } from "./useZip.ts";

export type { StAddrInfo, ZipModule, ZipResult } from "@/types/zip.ts";

/** アクティブな日付モジュール */
export const activeZipModule = zipRegistry.yubinbango;

// 既存のロジックをアクティブなモジュール経由に一新
export const searchAddress = (zip: string) => activeZipModule.fetchByZip(zip);

export const getZipSuggestions = (input: string) =>
  activeZipModule.fetchSuggestions(input);
