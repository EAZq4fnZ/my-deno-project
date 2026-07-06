// src/components/ui/index.ts

/** UI表示項目 */
export interface FieldInfo {
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
}
export type FieldLayout = "vertical" | "horizontal";

/** コンポーネントの状態 */
export interface CommonStatus {
  disabled?: boolean;
  invalid?: boolean;
  readOnly?: boolean;
  required?: boolean;
}
export type ComponentSize = "sm" | "md" | "lg";

/** バリデーション結果 */
export interface ValidationError {
  code: string;
  message: string;
  path?: string[];
}
