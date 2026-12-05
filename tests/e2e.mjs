/**
 * End-to-end check of the complete child-to-caregiver flow, run against a live server
 * using the locally installed Microsoft Edge (or Chrome) via playwright-core.
 *
 *   npm run build && npm start      (in one terminal)
 *   npm run e2e                     (in another; BASE_URL defaults to http://localhost:3000)
 */
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const EXPECTED = "I feel nervous. My stomach feels uncomfortable. Loud noises bother me, and I would like my parent to stay nearby.";
let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (!ok) failures++;
};

async function launch() {
  for (const channel of ["msedge", "chrome"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* try next */
    }
  }
  throw new Error("Neither Microsoft Edge nor Google Chrome could be launched.");
}

const browser = await launch();

/* 1. Complete flow with the mouse (desktop) */
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/journey`);
  await page.getByRole("button", { name: /Pip/ }).click();
  await page.getByRole("button", { name: "Let's go" }).click();
  check(await page.getByRole("heading", { name: "My Feelings" }).isVisible(), "reaches My Feelings");
  check(await page.getByText("Pip says").isVisible(), "chosen companion appears with a prompt");

  await page.getByRole("button", { name: /^Nervous/ }).click();
  check((await page.getByRole("button", { name: /^Nervous/ }).getAttribute("aria-pressed")) === "true", "feeling toggles on (aria-pressed)");
  await page.getByRole("button", { name: "Next →" }).click();

  // Body: choose tummy on the picture (front view)
  await page.getByRole("checkbox", { name: "Tummy" }).click();
  check((await page.getByRole("checkbox", { name: "Tummy" }).getAttribute("aria-checked")) === "true", "body picture region selectable");
  check((await page.getByRole("button", { name: "Tummy", exact: true }).getAttribute("aria-pressed")) === "true", "list alternative stays in sync");
  check(await page.getByRole("radiogroup").isVisible(), "optional scale appears after choosing an area");
  check((await page.getByRole("radio", { checked: true }).count()) === 0, "scale has no default answer");
  await page.getByRole("button", { name: "← Back" }).click();
  check((await page.getByRole("button", { name: /^Nervous/ }).getAttribute("aria-pressed")) === "true", "Back keeps earlier choices");
  await page.getByRole("button", { name: "Next →" }).click();
  await page.getByRole("button", { name: "Next →" }).click();

  // Comforts
  await page.getByRole("button", { name: "My parent nearby" }).click();
  await page.getByRole("button", { name: "Loud noises" }).click();
  await page.getByRole("button", { name: "Next →" }).click();

  // Message
  check(await page.getByRole("heading", { name: "What I chose" }).isVisible(), "exact selections shown before the message");
  await page.getByRole("button", { name: /Make my message/ }).click();
  const box = page.getByLabel("You can change the words");
  await box.waitFor();
  const text = await box.inputValue();
  check(text === EXPECTED || (await page.getByText("AI-written draft").count()) > 0, `message matches brief example (got: "${text}")`);
  check((await page.getByText(/no AI|AI-written draft/).count()) > 0, "message source is labelled");
  check(await page.getByRole("button", { name: "Print" }).isDisabled(), "Print disabled until reviewed");
  check(await page.getByRole("button", { name: "Download" }).isDisabled(), "Download disabled until reviewed");
  await page.getByLabel(/We read this message together/).check();
  check(await page.getByRole("button", { name: "Print" }).isEnabled(), "Print enabled after review");

  // Editing un-confirms
  await box.fill(`${EXPECTED} Thank you.`);
  check(!(await page.getByLabel(/We read this message together/).isChecked()), "editing requires review again");
  check((await page.getByText("· edited").count()) > 0, "edited message is marked");
  await page.getByLabel(/We read this message together/).check();

  // Download
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download" }).click()]);
  check(download.suggestedFilename() === "my-littlevoices-message.txt", "download produces a text file");

  // Print output contains only the message card
  await page.emulateMedia({ media: "print" });
  check(await page.locator(".print-area").isVisible(), "print view shows the message card");
  check(!(await page.locator("header").isVisible()), "print view hides site navigation");
  await page.emulateMedia({ media: "screen" });

  // Exit clears and returns home
  await page.getByRole("button", { name: "Exit" }).click();
  await page.getByRole("button", { name: "Yes, leave" }).click();
  await page.waitForURL(`${BASE}/`);
  check(true, "Exit returns to the homepage");
  await page.close();
}

/* 2. Keyboard-only: skip, not sure, and body region via keyboard */
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}/journey`);
  await page.getByRole("button", { name: "Let's go" }).focus();
  await page.keyboard.press("Enter");
  check(await page.evaluate(() => document.activeElement?.id === "step-title"), "focus moves to the new step heading");
  await page.getByRole("button", { name: /not sure/i }).focus();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Next →" }).focus();
  await page.keyboard.press("Enter");
  await page.getByRole("checkbox", { name: "Head" }).focus();
  await page.keyboard.press("Space");
  check((await page.getByRole("checkbox", { name: "Head" }).getAttribute("aria-checked")) === "true", "body region selectable with Space");
  await page.getByRole("button", { name: "Next →" }).focus();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Skip this →" }).focus();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: /Make my message/ }).click();
  const text = await page.getByLabel("You can change the words").inputValue();
  check(text === "I'm not sure how I feel. My head feels uncomfortable. I chose to skip the question about what helps me.", `not sure / skip stated explicitly (got: "${text}")`);
  await page.close();
}

/* 3. Mobile layout: no horizontal overflow on any page */
{
  const page = await browser.newPage({ viewport: { width: 375, height: 800 }, isMobile: true, hasTouch: true });
  for (const p of ["/", "/journey", "/visit-prep", "/families", "/clinicians", "/about", "/privacy", "/accessibility"]) {
    await page.goto(`${BASE}${p}`);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    check(w <= 375, `no horizontal overflow at 375px: ${p} (${w}px)`);
  }
  await page.goto(`${BASE}/journey`);
  await page.getByRole("button", { name: "Let's go" }).tap();
  await page.getByRole("button", { name: /^Happy/ }).tap();
  check((await page.getByRole("button", { name: /^Happy/ }).getAttribute("aria-pressed")) === "true", "tap selects a feeling on touch screens");
  await page.close();
}

/* 4. Reduced motion turns Calm mode on; cards expand and close */
{
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`);
  check((await page.evaluate(() => document.documentElement.dataset.motion)) === "off", "reduced-motion preference turns animations off");
  await page.getByRole("button", { name: /Learn more about My Feelings/ }).click();
  check(await page.getByRole("link", { name: /Share my feelings/ }).isVisible(), "pathway card expands");
  await page.getByRole("button", { name: "Close" }).first().click();
  check(await page.getByRole("button", { name: /Learn more about My Feelings/ }).isVisible(), "pathway card closes");
  await page.goto(`${BASE}/visit-prep`);
  await page.getByRole("button", { name: /What happens\? — A blood test/ }).click();
  check(await page.getByText("Many people feel a quick pinch or sting.", { exact: false }).isVisible(), "visit walkthrough expands");
  await ctx.close();
}

/* 5. Offline fallback: server unreachable → on-device template */
{
  const page = await browser.newPage();
  await page.goto(`${BASE}/journey`);
  await page.route("**/api/message", (r) => r.abort());
  await page.getByRole("button", { name: "Let's go" }).click();
  await page.getByRole("button", { name: /^Sad/ }).click();
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: /Next →|Skip this →/ }).click();
  await page.getByRole("button", { name: /Make my message/ }).click();
  await page.getByLabel("You can change the words").waitFor();
  check((await page.getByText(/couldn't reach the server/).count()) > 0, "offline: falls back to on-device template with an explanation");
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : "\nAll end-to-end checks passed");
process.exit(failures ? 1 : 0);
