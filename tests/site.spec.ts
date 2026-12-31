import { test, expect, type Page } from "@playwright/test";
const flip = (p: Page) => p.locator(".mode").click();
const btn = (p: Page, id: string, name: string) =>
  p
    .locator("#" + id)
    .getByRole("button", { name, exact: true })
    .click();
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => {
    throw e;
  });
  page.on("console", (m) => {
    if (m.type() === "error") throw Error(m.text());
  });
  page.on("request", (r) => {
    if (!r.url().startsWith("http://127.0.0.1:4196/dark-light/"))
      throw Error(r.url());
  });
  await page.goto("./");
  await page.locator("h1").waitFor();
});
test("consent and independent reset", async ({ page: p }) => {
  await btn(p, "cookies", "Preferences");
  const switches = p.locator("#cookies [role=switch]");
  await expect(switches).toHaveCount(3);
  for (const s of await switches.all()) await s.click();
  await btn(p, "cookies", "Save choices");
  await expect(p.locator("#cookies")).toContainText(
    "0 of 3 optional uses allowed in 5 actions",
  );
  await flip(p);
  await btn(p, "cookies", "Review choices");
  await btn(p, "cookies", "Reject optional");
  await expect(p.locator("#cookies")).toContainText("in 1 action.");
  await btn(p, "cookies", "Reset cookies");
  await expect(p.locator("#cookies")).toContainText("Accept all");
});
test("drip pricing, explicit options, final impact", async ({ page: p }) => {
  const box = p.locator("#pricing"),
    inputs = box.locator("input");
  await btn(p, "pricing", "Choose options");
  await expect(inputs.first()).toBeChecked();
  await flip(p);
  await expect(inputs.first()).not.toBeChecked();
  await inputs.first().check();
  await expect(box).toContainText("$104");
  await flip(p);
  await btn(p, "pricing", "Review reservation");
  await expect(box).toContainText("$119");
  await flip(p);
  await expect(box).toContainText("$104");
  await btn(p, "pricing", "Confirm simulation");
  await expect(p.locator(".impact")).toContainText("$9in optional");
});
test("cancel in both modes", async ({ page: p }) => {
  for (const name of [
    "Start subscription",
    "Account settings",
    "Billing & plan",
    "End membership",
    "Pass on savings",
    "Proceed",
  ])
    await btn(p, "cancel", name);
  await expect(p.locator("#cancel")).toContainText("5 actions · 6 screens");
  await flip(p);
  for (const name of [
    "Replay task",
    "Start subscription",
    "Cancel subscription",
    "Confirm cancellation",
  ])
    await btn(p, "cancel", name);
  await expect(p.locator("#cancel")).toContainText("Difference · 3 actions");
  await expect(p.locator(".impact")).toContainText("3difference");
});
test("timer pauses and reveals mechanism", async ({ page: p }) => {
  await p.clock.install();
  await p.reload();
  const clock = p.locator(".clock");
  await btn(p, "urgency", "Pause timer");
  const time = await clock.innerText();
  await p.clock.fastForward(3000);
  await expect(clock).toHaveText(time);
  await btn(p, "urgency", "Resume timer");
  await p.clock.fastForward(2000);
  await expect(clock).not.toHaveText(time);
  await flip(p);
  await expect(clock).toHaveText("48 / 60");
  await btn(p, "urgency", "Why show availability?");
  await expect(p.locator("#urgency .result")).toContainText("fixed price");
  await expect(p.locator("#urgency")).not.toContainText(
    /clock|viewer count|timer/i,
  );
  await btn(p, "urgency", "Try DARK");
  await expect(p.locator("#urgency")).toContainText("loops every two minutes");
});
test("keyboard, annotations, reset, reduced motion", async ({ page: p }) => {
  await p.keyboard.press("Tab");
  await expect(p.locator(".skip")).toBeFocused();
  await p.getByText("Explain changes", { exact: true }).click();
  await btn(p, "intro", "Explain Visual hierarchy");
  await expect(p.locator("dialog")).toBeVisible();
  await p.locator("dialog .primary").click();
  await expect(p.locator(".light")).toHaveCount(1);
  await expect(p.locator(".mode")).toHaveCSS("transition-duration", "0s");
  await p.getByLabel("Reset session").click();
  await p.getByText("Reset everything").click();
  await expect(p.locator(".dark")).toHaveCount(1);
  await expect(p.locator(".note")).toHaveCount(0);
});
test("form errors, sample data, target and slider", async ({ page: p }) => {
  await btn(p, "form", "Continue");
  await expect(p.locator("#form")).toContainText("Invalid value");
  await flip(p);
  await expect(p.locator("#form")).toContainText("Enter at least");
  await btn(p, "form", "Fill with sample data");
  await flip(p);
  await expect(p.locator("#field0")).toHaveValue("Alex Rivera");
  await btn(p, "form", "Continue");
  await btn(p, "form", "Confirm details");
  await expect(p.locator("#form")).toContainText("Practice complete");
  await p.locator("[type=range]").press("Home");
  await expect(p.locator("#access")).toContainText("21.00");
  await p.locator(".tiny").click();
  await expect(p.locator("#access")).toContainText("Target reached");
});
test("settings, messages and other choices", async ({ page: p }) => {
  await btn(p, "intro", "Allow notifications");
  await p.locator("#choice .secondary").click();
  await p.locator("#prefs [role=switch]").first().click();
  await expect(p.locator("#prefs")).toContainText("5 of 6");
  await btn(p, "words", "Offer");
  await flip(p);
  await expect(p.locator("#prefs")).toContainText("0 of 6");
  await expect(p.locator("#words")).toContainText("Decline offer");
  await expect(p.locator("#choice")).toContainText("stay private");
  await btn(p, "news", "Subscribe");
  await expect(p.locator("#news")).toContainText("No emails");
});
for (const width of [375, 430, 768, 1024, 1440, 1920])
  test("responsive anchor " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height: 850 });
    await p.goto("./#pricing");
    await p.reload();
    await p.evaluate(() => document.fonts.ready);
    await expect(p.locator("#pricing")).toBeInViewport();
    await btn(p, "pricing", "Choose options");
    const pos = () =>
      p.locator("#pricing").evaluate((e) => e.getBoundingClientRect().top);
    const top = await pos();
    for (let i = 0; i < 2; i++) {
      await flip(p);
      expect(Math.abs((await pos()) - top)).toBeLessThan(3);
      expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
        width,
      );
    }
  });
test("animated reveal preserves choices and context", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await btn(p, "cookies", "Preferences");
  await p.locator("#cookies [role=switch]").first().click();
  await flip(p);
  await expect(p.locator(".light")).toHaveCount(1);
  await expect(p.locator("#cookies [role=switch]").first()).toHaveAttribute(
    "aria-checked",
    "false",
  );
  await p.waitForTimeout(500);
  await flip(p);
  await expect(p.locator(".dark")).toHaveCount(1);
  await expect(p.locator("#cookies [role=switch]").first()).toHaveAttribute(
    "aria-checked",
    "false",
  );
  await expect(p.locator("#cookies")).toBeInViewport();
});
test("mixed mode cancellation does not count as a pure run", async ({
  page: p,
}) => {
  await btn(p, "cancel", "Start subscription");
  await btn(p, "cancel", "Account settings");
  await flip(p);
  await btn(p, "cancel", "Confirm cancellation");
  await expect(p.locator("#cancel")).toContainText("Last attempt · mixed");
});
for (const width of [375, 1280])
  test(
    "persistent controls and first-time LIGHT reading at " + width,
    async ({ page: p }) => {
      await p.setViewportSize({ width, height: 780 });
      await flip(p);
      for (const id of ["cookies", "urgency", "words", "news", "impact"]) {
        await p.locator("#" + id).evaluate((el) => el.scrollIntoView());
        await expect(p.locator(".mode")).toBeInViewport({ ratio: 1 });
        expect((await p.locator("header").boundingBox())?.y).toBe(0);
      }
      await btn(p, "words", "Protection");
      await expect(p.locator("#words")).not.toContainText(
        /first version|second|dangerous/,
      );
      await btn(p, "urgency", "Why show availability?");
      const link = p.locator("#urgency .compare");
      await link.evaluate((el) => el.scrollIntoView({ block: "center" }));
      const before = await link.boundingBox();
      await link.click();
      expect(Math.abs((await link.boundingBox())!.y - before!.y)).toBeLessThan(
        2,
      );
      await expect(p.locator("#urgency .result")).toContainText("clock loops");
      await flip(p);
      await expect(p.locator("#urgency .result")).toContainText("fixed price");
      await expect(p.locator("#urgency .result")).toBeInViewport();
    },
  );
test("Explore jumps to examples, highlights changes, and downloads a checklist", async ({
  page: p,
}) => {
  await p.getByRole("button", { name: "Explore" }).click();
  await p.getByRole("link", { name: "Free trials" }).click();
  await expect(p.locator("#trial")).toBeInViewport();
  await expect(p.locator("dialog")).toHaveCount(0);
  await expect(p.locator(".reading-progress")).not.toHaveCSS(
    "transform",
    "matrix(0, 0, 0, 1, 0, 0)",
  );
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await flip(p);
  await expect
    .poll(() =>
      p
        .locator("#trial .primary")
        .evaluate((el) =>
          el
            .getAnimations()
            .some(
              (a) =>
                a instanceof Animation &&
                a.effect instanceof KeyframeEffect &&
                a.effect.getKeyframes().some((f) => f.outlineOffset),
            ),
        ),
    )
    .toBe(true);
  await p.getByRole("button", { name: "Explore" }).click();
  await p.getByRole("link", { name: "Takeaway checklist" }).click();
  await expect(p.locator("#checklist .takeaway")).toBeVisible();
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    p.locator("#checklist a").click(),
  ]);
  expect(file.suggestedFilename()).toBe("dark-light-checklist.txt");
  await p.emulateMedia({ media: "print" });
  await expect(p.locator("#intro")).toBeHidden();
  await expect(p.locator(".takeaway strong")).toHaveCount(8);
});
test("a comparison needs two attempts, and reset clears personal results", async ({
  page: p,
}) => {
  await btn(p, "cookies", "Accept all");
  await expect(p.locator("#cookies")).toContainText("5 taps");
  await btn(p, "cookies", "Try LIGHT");
  await expect(p.locator("#cookies")).not.toContainText("What changed");
  await btn(p, "cookies", "Reject optional");
  await expect(p.locator("#cookies")).toContainText("What changed");
  await expect(p.locator("#impact")).toContainText("You made 2 decisions");
  await btn(p, "cookies", "Reset cookies");
  await expect(p.locator("#impact")).not.toContainText("You made");
});
test("new everyday decisions and repeated requests", async ({ page: p }) => {
  await btn(p, "download", "Download now");
  await expect(p.locator("#download")).toContainText("a different file");
  await btn(p, "download", "Try LIGHT");
  await btn(p, "download", "Download reading guide (PDF)");
  await expect(p.locator("#download")).toContainText("What changed");
  await btn(p, "trial", "Start trial");
  await expect(p.locator("#trial")).toContainText("$12 on May 8");
  await btn(p, "prompts", "No thanks");
  await expect(p.locator("#prompts")).toContainText("Reminders are off");
  await btn(p, "prompts", "Try DARK");
  for (const label of [
    "No thanks",
    "Continue without reminders",
    "Stop asking",
  ])
    await btn(p, "prompts", label);
  await expect(p.locator("#prompts")).toContainText("three refusals");
  await btn(p, "unsubscribe", "Email preferences");
  await btn(p, "unsubscribe", "Unsubscribe from all");
  await expect(p.locator("#unsubscribe")).toContainText("2 actions");
  await btn(p, "unsubscribe", "Try LIGHT");
  await btn(p, "unsubscribe", "Unsubscribe");
  await expect(p.locator("#unsubscribe")).toContainText("1 action");
  await expect(p.locator("#impact")).toContainText("You made 7 decisions");
});
test("fictional password, live checks, and retained inputs", async ({
  page: p,
}) => {
  for (const piece of ["River", "moon", "42", "Check example"])
    await btn(p, "password", piece);
  await expect(p.locator("#password")).toContainText("A symbol is required");
  await flip(p);
  await expect(p.locator("#password")).toContainText("Rivermoon42");
  await btn(p, "password", "!");
  await btn(p, "password", "Check example");
  await expect(p.locator("#password")).toContainText("Example accepted");
  await expect(p.locator("#password")).toContainText("What changed");
});
test("saved defaults are distinguished from deliberate choices", async ({
  page: p,
}) => {
  await p.locator("#prefs [role=switch]").first().click();
  await btn(p, "prefs", "Continue");
  await expect(p.locator(".impact")).toContainText(
    "5permissions left on by default",
  );
  await btn(p, "pricing", "Choose options");
  await p.locator("#pricing input").first().uncheck();
  await btn(p, "pricing", "Review reservation");
  await btn(p, "pricing", "Confirm simulation");
  await expect(p.locator(".impact")).toContainText("$15 left preselected");
});
