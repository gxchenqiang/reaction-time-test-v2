// Run from Ego's nodejs runtime using the current task's existing TaskSpace:
// const { checkSeoTools } = await import("file:///absolute/repo/tests/browser/seo-tools-smoke.mjs");
// await checkSeoTools(task, "http://localhost:8788");
export async function checkSeoTools(task, baseUrl) {
  const page = task.page("p1");
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const phase = (value) => page.waitForFunction((expected) =>
    document.querySelector('[data-testid="practice-surface"]')?.dataset.phase === expected,
  value, { timeout: 65000 });
  const pointer = () => page.evaluate(() => {
    const area = document.querySelector('[data-testid="practice-surface"]');
    area.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, isPrimary: true, button: 0, pointerId: 71, pointerType: "mouse" }));
    window.dispatchEvent(new PointerEvent("pointerup", { pointerId: 71 }));
  });
  const installAutoPlayer = () => page.evaluate(() => {
    if (!window.seoToolErrors) {
      window.seoToolErrors = [];
      addEventListener("error", (event) => window.seoToolErrors.push(event.message));
      addEventListener("unhandledrejection", (event) => window.seoToolErrors.push(String(event.reason)));
    }
    const area = document.querySelector('[data-testid="practice-surface"]');
    let previous;
    const observer = new MutationObserver(() => {
      const current = area.dataset.phase;
      if (current === previous) return;
      previous = current;
      if (current === "signal" && area.dataset.signal === "g") {
        setTimeout(() => {
          if (area.dataset.phase !== "signal") return;
          area.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, isPrimary: true, button: 0, pointerId: 72, pointerType: "touch" }));
          window.dispatchEvent(new PointerEvent("pointerup", { pointerId: 72 }));
        }, 180);
      }
      if (current === "completed") observer.disconnect();
    });
    observer.observe(area, { attributes: true, attributeFilter: ["data-phase"] });
  });

  await page.goto(`${baseUrl}/reaction-time-game`);
  await page.waitForSelector('text="Start game"');
  await page.evaluate(() => {
    window.seoToolErrors = [];
    addEventListener("error", (event) => window.seoToolErrors.push(event.message));
    addEventListener("unhandledrejection", (event) => window.seoToolErrors.push(String(event.reason)));
  });
  await page.click('text="Start game"');
  await phase("waiting");
  await pointer();
  await phase("invalid");
  assert((await page.evaluate(() => document.querySelector("main").innerText)).includes("Completed runs: 0"), "Invalid game counted as completed");
  await installAutoPlayer();
  await page.click('loc=role:button[name="Play again"]');
  await phase("completed");
  const game = await page.evaluate(() => ({ text: document.querySelector('[data-testid="practice-results"]').innerText, errors: window.seoToolErrors, focused: document.activeElement?.textContent }));
  assert(game.text.includes("Best average this visit") && game.text.includes("Round 5:"), "Game summary is incomplete");
  assert(game.errors.length === 0, `Game errors: ${game.errors.join(", ")}`);
  assert(game.focused === "Play again", "Completed game did not restore focus");
  console.log({ game });

  await page.click('loc=role:button[name="Play again"]');
  await phase("waiting");
  // A browser key-repeat event must not count as an early response.
  await page.evaluate(() => {
    document.querySelector('[data-testid="practice-surface"]').dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Space", key: " ", repeat: true }));
  });
  assert(await page.evaluate(() => document.querySelector('[data-testid="practice-surface"]').dataset.phase === "waiting"), "Repeated key caused a false start");
  await phase("signal");
  await page.keyboard.down("Space");
  await page.waitForFunction(() => document.querySelector('[data-testid="practice-surface"]').dataset.release === "true");
  await page.keyboard.up("Space");
  await phase("waiting");
  await page.keyboard.press("Enter");
  await phase("invalid");
  await page.click('loc=role:button[name="Play again"]');
  await phase("waiting");
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await phase("aborted");

  await page.goto(`${baseUrl}/reflex-test`);
  await page.waitForSelector('text="Start reflex test"');
  await installAutoPlayer();
  await page.click('text="Start reflex test"');
  await phase("completed");
  const reflex = await page.evaluate(() => ({ text: document.querySelector('[data-testid="practice-results"]').innerText, overflow: document.documentElement.scrollWidth > innerWidth, errors: window.seoToolErrors }));
  assert(reflex.text.includes("20 / 20") && reflex.text.includes("12 / 12") && reflex.text.includes("8 / 8"), "Reflex scores do not match 12 hits plus 8 correct waits");
  assert(!reflex.overflow, "Reflex page overflows viewport");
  assert(reflex.errors.length === 0, `Reflex errors: ${reflex.errors.join(", ")}`);
  console.log({ reflex });

  await page.goto(`${baseUrl}/average-reaction-time`);
  await page.waitForSelector('text="What is the average human reaction time?"');
  const average = await page.evaluate(() => ({ heading: document.querySelector("h1").innerText, tables: document.querySelectorAll("table").length, overflow: document.documentElement.scrollWidth > innerWidth }));
  assert(average.tables === 1 && !average.overflow, "Average page table/width failed");
  console.log({ average });

  await page.cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  try {
    for (const pathname of ["/", "/average-reaction-time", "/reflex-test", "/reaction-time-game"]) {
      await page.goto(`${baseUrl}${pathname}`);
      await page.waitForSelector("h1");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Mobile overflow: ${pathname}`);
    }
    await page.click('loc=role:button[name="Select language"]');
    const chineseHref = await page.evaluate(() => [...document.querySelectorAll("header a")].find((anchor) => anchor.textContent.trim() === "中文")?.getAttribute("href"));
    assert(chineseHref === "/zh", "English-only page language switch points to a missing translation");
    await page.click('loc=css:header a[href="/zh"]');
    await page.waitForURL(`${baseUrl}/zh`);
    await page.waitForFunction(() => document.documentElement.lang === "zh-CN");
    console.log({ mobile: "No overflow at 390px; language fallback works" });
  } finally {
    await page.cdp("Emulation.clearDeviceMetricsOverride");
  }
}
