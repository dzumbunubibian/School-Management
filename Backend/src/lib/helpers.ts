export const toInt = (v: unknown): number | null =>
  v === "" || v === null || v === undefined ? null : Number(v);

export const text = (v: unknown): string | null =>
  v === "" || v === null || v === undefined ? null : String(v);