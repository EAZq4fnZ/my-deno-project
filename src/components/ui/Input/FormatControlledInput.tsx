// src/components/ui/Input/FormatControlledInput.tsx
import { createSignal, splitProps } from "solid-js";

import { Input } from "./Input.tsx";

// フォームのインターフェースを定義（TanStack Form等を想定）
interface FormFieldAdapter {
  getFieldValue: (name: string) => unknown;
  setFieldValue: (name: string, value: string) => void;
}

// ジェネリクス T を導入
interface FormatControlledInputProps<T extends FormFieldAdapter> {
  form: T;
  name: string;
  label?: string;
  error?: string;
  format: (value: string) => string;
  parse: (text: string) => string;
}

export const FormatControlledInput = <T extends FormFieldAdapter>(
  props: FormatControlledInputProps<T>,
) => {
  const [local, rest] = splitProps(props, ["form", "name", "format", "parse"]);
  const [isFocused, setIsFocused] = createSignal(false);

  // unknown を string にキャストして使用（安全な型変換）
  const actualValue = () =>
    (local.form.getFieldValue(local.name) as string) ?? "";

  return (
    <Input
      {...rest}
      value={isFocused() ? actualValue() : local.format(actualValue())}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        setIsFocused(false);
        const parsedValue = local.parse(e.currentTarget.value);
        local.form.setFieldValue(local.name, parsedValue);
      }}
    />
  );
};
