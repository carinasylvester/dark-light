import { create } from "zustand";
export type Mode = "dark" | "light";
export const price = (protect: boolean, priority: boolean) =>
  95 + 9 * Number(protect) + 15 * Number(priority);
export const contrast = (gray: number) => {
  const c = gray / 255;
  return (
    1.05 / ((c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) + 0.05)
  );
};
export function defaults(
  values: Record<string, boolean>,
  keys: string[],
  dark: boolean,
) {
  return keys.map((k) => values[k] ?? dark);
}
export type Score = {
  clicks: number;
  screens: number;
  extra: number;
  ms: number;
};
export const advance = (score: Score, ms: number, extra: boolean): Score => ({
  clicks: score.clicks + 1,
  screens: score.screens + 1,
  extra: score.extra + Number(extra),
  ms: score.ms + ms,
});
export const initial = () => ({
  mode: "dark" as Mode,
  explain: false,
  switches: 0,
  hero: null as boolean | null,
  choice: null as boolean | null,
  cookies: {
    step: 0,
    count: 0,
    values: {} as Record<string, boolean>,
    result: "",
  },
  pricing: {
    step: 0,
    values: {} as Record<string, boolean>,
    paid: null as number | null,
  },
  urgency: { revealed: false, seconds: 120, paused: false },
  prefs: { values: {} as Record<string, boolean>, saved: "" },
  words: 0,
  cancel: {
    step: 0,
    score: { clicks: 0, screens: 1, extra: 0, ms: 0 },
    origin: "" as string,
    results: {} as Record<string, Score>,
  },
  form: { data: {} as Record<string, string>, errors: [] as string[], step: 0 },
  access: { gray: null as number | null, hit: false },
  news: { extra: null as boolean | null, accepted: null as boolean | null },
});
export type State = ReturnType<typeof initial>;
export const useStore = create<State>(initial);
export const set = useStore.setState;
export function reset<K extends keyof State>(key: K) {
  set({ [key]: initial()[key] });
}
