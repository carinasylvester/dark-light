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
export type Outcome = {
  insight: string;
  decision?: string;
  actions?: number;
  defaults?: number;
  extra?: number;
};
export type Log = Partial<Record<Mode, Outcome>> & { last?: Mode };
export const initial = () => ({
  history: {} as Record<string, Log>,
  unsubscribe: { step: 0, count: 0 },
  download: null as "guide" | "tools" | null,
  trial: null as boolean | null,
  prompts: { no: 0, allowed: false },
  password: { parts: [] as string[], attempted: false, done: false },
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
  const history = { ...useStore.getState().history };
  delete history[key];
  set({ [key]: initial()[key], history });
}

// Only an explicit interaction can record a result. Switching themes never does.
export function record(key: keyof State, result: Outcome) {
  set((s) => ({
    history: {
      ...s.history,
      [key]: { ...s.history[key], [s.mode]: result, last: s.mode },
    },
  }));
}
export function latest(log?: Log) {
  return log?.last ? log[log.last] : undefined;
}
export function decisionCount(history: State["history"]) {
  return Object.values(history).reduce(
    (n, log) =>
      n + Number(!!log.dark?.decision) + Number(!!log.light?.decision),
    0,
  );
}
export function replay(key: string, s: State): Partial<State> {
  const fresh = initial();
  switch (key) {
    case "hero":
      return { hero: null };
    case "cookies":
      return s.cookies.step === 2 ? { cookies: fresh.cookies } : {};
    case "pricing":
      return s.pricing.paid !== null ? { pricing: fresh.pricing } : {};
    case "news":
      return s.news.accepted !== null ? { news: fresh.news } : {};
    case "prefs":
      return s.prefs.saved ? { prefs: fresh.prefs } : {};
    case "form":
      return s.form.step === 2 ? { form: { ...s.form, step: 0 } } : {};
    case "cancel":
      return s.cancel.step === 6
        ? { cancel: { ...fresh.cancel, results: s.cancel.results } }
        : {};
    case "password":
      return s.password.done ? { password: fresh.password } : {};
    case "trial":
      return { trial: null };
    case "prompts":
      return (s.prompts.no || s.prompts.allowed) &&
        latest(s.history.prompts)?.decision
        ? { prompts: fresh.prompts }
        : {};
    case "unsubscribe":
      return s.unsubscribe.step === 2 ? { unsubscribe: fresh.unsubscribe } : {};
    case "download":
      return { download: null };
    default:
      return {};
  }
}
