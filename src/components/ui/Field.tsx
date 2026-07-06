// components/ui/Field.tsx
import { Field as ArkField } from "@ark-ui/solid";
import { type JSX, Show } from "solid-js";
import type { CommonStatus, FieldInfo } from "@/components/ui/index.ts";
import { fieldStyles } from "./sharedStyles.ts";

/** FieldProps */
export interface FieldProps {
  field: FieldInfo;
  status?: CommonStatus;
  children: JSX.Element;
  className?: string;
}

export const Field = (props: FieldProps) => {
  const styles = fieldStyles();

  return (
    <ArkField.Root
      // 状態を明示的に Ark UI へ注入
      invalid={props.status?.invalid ?? false}
      disabled={props.status?.disabled ?? false}
      required={props.status?.required ?? false}
      class={styles.root({ class: props.className })}
    >
      <Show when={props.field.label}>
        <div class="flex justify-between items-center">
          <ArkField.Label class={styles.label()}>
            {props.field.label}
          </ArkField.Label>
        </div>
      </Show>

      <Show when={props.field.helperText}>
        <ArkField.HelperText class={styles.helperText()}>
          {props.field.helperText}
        </ArkField.HelperText>
      </Show>

      {/* 入力コンポーネント本体 (Combobox等) */}
      {props.children}

      <Show when={props.field.error}>
        <ArkField.ErrorText class={styles.errorText()}>
          {props.field.error}
        </ArkField.ErrorText>
      </Show>
    </ArkField.Root>
  );
};
