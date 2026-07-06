// src/components/ui/DatePicker/registry.tsx
import type { DatePickerModule } from "./core.ts";
import { japanese } from "./modules/japanese.ts";

/**
 * 利用可能なカレンダーモジュールのレジストリ
 */
export const datePickerRegistry: Record<string, DatePickerModule> = {
  japanese: japanese,
  // 将来的に gregory: gregoryModule 等を追加可能
} as const;
