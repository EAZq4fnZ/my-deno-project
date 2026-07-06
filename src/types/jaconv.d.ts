// jaconv.d.ts
declare module "jaconv" {
  export function toHebon(s: string): string;
  export function toKatakana(s: string): string;
  export function toHiragana(s: string): string;
  export function toHanAscii(s: string): string;
  export function toZenAscii(s: string): string;
  export function toHanKana(s: string): string;
  export function toZenKana(s: string): string;
  export function toHan(s: string): string;
  export function toZen(s: string): string;
  export function normalize(s: string): string;
}
