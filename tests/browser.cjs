const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  const p = await b.newPage({ viewport: { width: 1366, height: 910 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(6500);
  const url = "http://127.0.0.1:" + (process.env.PORT || 3000);
  const go = async (path) => {
    await p.goto(url + path, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(350);
  };
  const shot = async (name) => {
    await p.screenshot({ path: "tests/screens/" + name + ".png" });
  };
  const el = (s) => p.locator(s).first(),
    click = (s) => el(s).click(),
    wait = (s) => el(s).waitFor();
  const size = async (width) => {
    await p.setViewportSize({ width, height: 900 });
    await p.waitForTimeout(80);
    const actual = await p.evaluate(() => document.documentElement.scrollWidth);
    assert.equal(
      actual,
      width,
      "overflow at " + width + " actual " + actual + " " + p.url(),
    );
  };
  const audit = async (name) => {
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    console.log(
      name,
      JSON.stringify(
        await p.evaluate(async () =>
          (await axe.run()).violations.map((v) => [
            v.id,
            v.nodes.length,
            v.nodes[0].target,
            v.nodes[0].failureSummary.slice(0, 125),
          ]),
        ),
      ),
    );
  };
  try {
    await go("/");
    await wait(".question-row");
    assert.equal(await p.locator(".question-row").count(), 65);
    await click(".refine");
    const source = el('select[aria-label="Filter by source"]');
    await source.selectOption("ESE 2024");
    await p.waitForFunction(() => document.querySelectorAll(".question-row").length === 7);
    assert.equal(await p.locator(".question-row").filter({ hasText: "ESE 2024" }).count(), 7);
    const filtered = await p.locator(".problem-link").evaluateAll(links =>
      links.map(link => new URL(link.href).pathname.split("/").pop()),
    );
    assert.deepEqual(filtered, [
      "ep-ese-2024-q1-i", "ep-ese-2024-q1-ii", "ep-ese-2024-q1-iii",
      "ep-ese-2024-q2-i", "ep-ese-2024-q3-i", "ep-ese-2024-q3-ii",
      "ep-ese-2024-q4-ii",
    ]);
    for (const [paper, expected] of Object.entries({
      "KT May 2026": 9,
      "26 Nov 2025 (216U06C102)": 4,
      "7 May 2025 (216U06C102)": 6,
      "Dec 2024 (50 marks)": 6,
      "Dec 2024 (100 marks)": 10,
      "Feb 2023 (100 marks)": 10,
      "ESE 2025": 13,
    })) {
      await source.selectOption(paper);
      await p.waitForFunction(([name, count]) => {
        const rows = [...document.querySelectorAll(".question-row")];
        return rows.length === count && rows.every(row => row.textContent.includes(name));
      }, [paper, expected]);
    }
    await source.selectOption("all");
    await click(".refine");
    await shot("Bank");
    await audit("bank");
    const frames = await p.evaluate(async () => {
      let a = [];
      for (let i = 0; i < 65; i++)
        a.push(await new Promise(requestAnimationFrame));
      return Math.round(64000 / (a.at(-1) - a[0]));
    });
    console.log("rAF", frames);
    await click(".motion");
    assert.equal(await el(".sky").getAttribute("data-play"), "false");
    await p.keyboard.press("/");
    assert(await el("input").evaluate((e) => e === document.activeElement));
    await el("input").fill("2025 Newton");
    await wait(".question-row");
    console.log("search", await el(".matches").innerText());
    await click(".question-row .bookmark");
    await click(".saved-toggle");
    assert.equal(await p.locator(".question-row").count(), 1);
    await click(".refine");
    await el('select[aria-label="Filter by marks"]').selectOption("5");
    await click(".problem-link");
    await wait(".detail-card");
    await click(".detail-actions .bookmark");
    await el(".progress-picker select").selectOption("solved");
    await click(".answer-card button");
    await wait(".katex");
    await shot("Solution");
    await audit("solution");
    await click(".back-link");
    await wait(".empty-state");
    await click(".matches button");
    await p.reload();
    await wait(".question-row");
    assert.equal(await el(".progress-picker select").inputValue(), "solved");
    console.log("guest status, search, bookmark, solution, filters ok");
    await click(".practice");
    await wait(".set-heading");
    assert.equal(
      new Set(new URL(p.url()).searchParams.get("set").split(",")).size,
      5,
    );
    for (let i = 1; i < 5; i++) {
      await click(".set-actions a");
      await p.waitForFunction(
        (i) =>
          document.querySelector(".set-heading span")?.innerText ===
          i + " of 5",
        i + 1,
      );
    }
    await click(".set-actions button");
    await wait(".review-row");
    assert.equal(await p.locator(".review-row").count(), 5);
    await click(".review-row");
    await wait(".set-heading");
    await click(".back-link");
    await wait(".question-row");
    await click('[data-subject="/physics"]');
    await p.waitForFunction(
      () => document.querySelectorAll(".question-row").length === 65,
    );
    await click(".theme-toggle");
    await size(390);
    await shot("Mobile");
    await audit("mobile");
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.reload();
    await wait(".question-row");
    assert(!(await el(".motion").isVisible()));
    assert.equal(await el("html").getAttribute("data-theme"), "dark");
    for (let width of [320, 360, 412, 600, 700, 820, 821, 1024, 1440, 1920]) {
      await size(width);
      if ([320, 700, 1440].includes(width)) await shot("Size" + width);
    }
    await size(390);
    await click(".problem-link");
    await click(".answer-card button");
    await wait(".math-final");
    await shot("Physics");
    await size(320);
    console.log("practice, theme, widths, reduced motion ok");
    await go("/exam?subject=physics");
    await wait(".duration");
    await el(".duration select").selectOption("30");
    await click(".exam-setup .primary-btn");
    await wait("textarea");
    await size(320);
    await el("textarea").fill("My answer");
    await click(".exam-bar .secondary-btn");
    await p.reload();
    await wait("dialog");
    await click("dialog button");
    assert.equal(await el("textarea").inputValue(), "My answer");
    await click(".exam-bar .primary-btn");
    await click("dialog .secondary-btn");
    await click("#result-tab-1");
    await wait(".math-final");
    assert.equal(await el(".review-response p").innerText(), "My answer");
    await size(320);
    await click("#result-tab-0");
    p.once("dialog", (d) => d.accept());
    await click("#result-panel-0 button");
    await wait(".duration");
    await click(".exam-setup .primary-btn");
    await wait("textarea");
    await p.evaluate(() => {
      let k = "qb:ese-2025:attempt:v1",
        o = JSON.parse(sessionStorage[k]);
      o.clock.until = Date.now() - 20;
      sessionStorage[k] = JSON.stringify(o);
    });
    await p.reload();
    await wait("#result-tab-0");
    assert((await el("h1").innerText()).includes("Time"));
    console.log("exam pause, recovery, comparison, expiration ok");
    await go("/reset-password");
    await wait(".reset-message");
    await size(320);
    await go("/questions/missing");
    await wait("[role=alert]");
    const ids = new Set();
    await go("/maths");
    assert.equal(new URL(p.url()).pathname, "/physics");
    {
      await wait(".problem-link");
      const links = await p
        .locator(".problem-link")
        .evaluateAll((els) => els.map((e) => e.getAttribute("href")));
      for (const link of links) {
        ids.add(link);
        await p.goto(url + link, { waitUntil: "domcontentloaded" });
        await wait(".answer-card button");
        assert.equal(await p.locator(".math-final").count(), 0);
        await click(".answer-card button");
        await wait(".math-final");
        assert.equal(await p.locator(".katex-error").count(), 0, link);
        if (new URL(link, url).pathname.endsWith("/ep-dec24-116-q5-i")) {
          await el(".diagram-open").scrollIntoViewIfNeeded();
          await shot("Coating");
          await click(".diagram-open");
          await wait(".diagram-zoom[open]");
          await p.keyboard.press("Escape");
          await p.locator(".diagram-zoom").waitFor({ state: "hidden" });
        }
        assert(
          await p.evaluate(() => document.documentElement.scrollWidth === 320),
          link,
        );
      }
    }
    assert.equal(ids.size, 65);
    console.log("All 65 worked solutions rendered at 320px");
    await go("/physics?progress=unsolved");
    await wait(".problem-link");
    await click(".problem-link");
    await el(".progress-picker select").selectOption("solved");
    const current = p.url();
    const next = new URL(await el(".question-nav a").getAttribute("href"), current);
    await click(".question-nav a");
    await p.waitForURL(next.href);
    await wait(".detail-card");
    await p.goBack();
    await p.waitForURL(current);
    await wait(".detail-card");
    await click(".back-link");
    await wait(".question-row");
    assert.equal(await p.locator(".question-row").count(), 63);
    console.log("filtered navigation and history passed");
    assert.deepEqual(errors, []);
    console.log("PASS");
  } catch (e) {
    console.error(e, errors);
    await shot("error");
    process.exitCode = 1;
  } finally {
    await b.close();
  }
})();
