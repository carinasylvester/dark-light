import { it, expect } from "vitest";
import {
  price,
  contrast,
  defaults,
  advance,
  useStore,
  set,
  reset,
  initial,
} from "./store";
it.each([
  [false, false, 95],
  [true, false, 104],
  [false, true, 110],
  [true, true, 119],
] as const)("prices protection %s and priority %s", (a, b, n) =>
  expect(price(a, b)).toBe(n),
);
it("applies mode defaults only to untouched keys", () => {
  const v = { a: false, b: true };
  expect(defaults(v, ["a", "b", "c"], true)).toEqual([false, true, true]);
  expect(defaults(v, ["a", "b", "c"], false)).toEqual([false, true, false]);
});
it("counts elapsed time, decisions and transitions", () => {
  expect(
    advance(
      advance({ clicks: 0, screens: 1, ms: 0, extra: 0 }, 200, true),
      150,
      false,
    ),
  ).toEqual({ clicks: 2, screens: 3, ms: 350, extra: 1 });
});
it("computes sRGB contrast", () => {
  expect(contrast(255)).toBe(1);
  expect(contrast(0)).toBe(21);
  expect(contrast(118)).toBeGreaterThan(4.5);
  expect(contrast(119)).toBeLessThan(4.5);
});
it("resets just one demo or the whole session", () => {
  set({ mode: "light", choice: true, hero: false });
  reset("choice");
  expect(useStore.getState()).toMatchObject({
    choice: null,
    hero: false,
    mode: "light",
  });
  set(initial());
  expect(useStore.getState()).toEqual(initial());
});
import { record, decisionCount, replay } from "./store";
it("counts committed outcomes separately and forgets a reset example", () => {
  set(initial());
  record("cookies", { insight: "", decision: "Yes" });
  record("cookies", { insight: "", decision: "No" });
  record("access", { insight: "" });
  expect(decisionCount(useStore.getState().history)).toBe(1);
  set({ mode: "light" });
  expect(decisionCount(useStore.getState().history)).toBe(1);
  record("cookies", { insight: "", decision: "Yes" });
  expect(decisionCount(useStore.getState().history)).toBe(2);
  reset("cookies");
  expect(decisionCount(useStore.getState().history)).toBe(0);
  set(initial());
});
it("preserves partial input when comparing and retains the receipt when replaying", () => {
  set(initial());
  set({ pricing: { step: 1, values: { Protection: true }, paid: null } });
  expect(replay("pricing", useStore.getState())).toEqual({});
  set({ pricing: { step: 3, paid: 104, values: { Protection: true } } });
  record("pricing", { decision: "$104", extra: 9, insight: "" });
  set((s) => replay("pricing", s));
  expect(useStore.getState().pricing.step).toBe(0);
  expect(useStore.getState().history.pricing.dark?.extra).toBe(9);
  set(initial());
});
