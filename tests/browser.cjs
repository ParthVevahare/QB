const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  const p = await b.newPage({ viewport: { width: 1366, height: 910 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(15000);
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
    assert.equal(await p.locator(".question-row").count(), 460);
    await click(".refine");
    const source = el('select[aria-label="Filter by source"]');
    for (const [paper, expected] of Object.entries({
      "DC circuits": 189,
      "Single-phase AC": 186,
      "Three-phase AC": 66,
      "Electrical machines": 19,
    })) {
      await source.selectOption(paper);
      await p.waitForFunction(([name, count]) => {
        const rows = [...document.querySelectorAll(".question-row")];
        return rows.length === count && rows.every(row => row.textContent.includes(name));
      }, [paper, expected]);
    }
    for (const [name, count] of Object.entries({
      "May 2018 Paper": 19, "December 2017 Paper": 15,
      "May 2017 Paper": 16, "December 2016 Paper": 15,
    })) {
      await source.selectOption(name);
      await p.waitForFunction(n => document.querySelectorAll(".question-row").length === n, count);
      assert.equal(await p.locator(".question-row").filter({hasText:name}).count(), count);
    }
    const topic = el('select[aria-label="Filter by topic"]');
    const kind = el('select[aria-label="Filter by type"]');
    await source.selectOption("DC circuits");
    await topic.selectOption("1.3 Mesh analysis");
    await kind.selectOption("Numerical");
    await source.selectOption("Electrical machines");
    assert.equal(await topic.inputValue(), "All topics");
    assert.equal(await kind.inputValue(), "all");
    assert.equal(await p.locator(".question-row").count(), 19);
    assert.equal(await topic.locator('option[value="1.3 Mesh analysis"]').count(), 0);
    await source.selectOption("December 2017 Paper");
    assert.equal(await el(".exam-link").getAttribute("href"), "/exam?subject=paper-1");
    await source.selectOption("all");
    const uniqueTitles = await p.locator(".title-clamp").allInnerTexts();
    assert.equal(new Set(uniqueTitles).size, 460);
    await topic.selectOption("1.4 Thévenin");
    assert.equal(await p.locator('a.problem-link[href*="bee-13"]').count(), 1);
    await topic.selectOption("All topics");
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
    await el("input").fill("dependent source");
    await wait(".question-row");
    console.log("search", await el(".matches").innerText());
    await click(".question-row .bookmark");
    await click(".saved-toggle");
    assert.equal(await p.locator(".question-row").count(), 1);
    await click(".refine");
    await el('select[aria-label="Filter by type"]').selectOption("Theory");
    await click(".problem-link");
    await wait(".detail-card");
    await click(".detail-actions .bookmark");
    await el(".progress-picker select").selectOption("solved");
    await click(".answer-card button");
    await wait(".math-final");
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
    await click('[data-subject="/bee"]');
    await p.waitForFunction(
      () => document.querySelectorAll(".question-row").length === 460,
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
    await shot("BEE");
    await size(320);
    console.log("practice, theme, widths, reduced motion ok");
    await go("/exam?subject=bee");
    await wait(".duration");
    await el(".duration select").selectOption("30");
    await click(".exam-setup .primary-btn");
    await wait("textarea");
    await size(320);
    await el("textarea").fill("My answer");
    await click(".exam-bar .secondary-btn");
    await p.reload();
    await wait("dialog[open]");
    await click("dialog[open] button");
    assert.equal(await el("textarea").inputValue(), "My answer");
    await click(".exam-bar .primary-btn");
    await click("dialog[open] .secondary-btn");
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
      let k = "qb:bee:attempt:v1",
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
    assert.equal(new URL(p.url()).pathname, "/bee");
    {
      await wait(".problem-link");
      const links = await p
        .locator(".problem-link")
        .evaluateAll((els) => els.map((e) => e.getAttribute("href")));
      for (const link of links) {
        ids.add(link);
        if (process.env.SAMPLE && !/bee-(09|s03-02|s13-12|s21-12|paper0-6b|paper1-3b|paper3-6a)$/.test(link)) continue;
        await p.goto(url + link, { waitUntil: "domcontentloaded" });
        await wait(".answer-card button");
        assert.equal(await p.locator(".math-final").count(), 0);
        await click(".answer-card button");
        await wait("#worked-solution .math-final, #worked-solution .book-page");
        assert.equal(await p.locator(".katex-error").count(), 0, link);
        assert(
          await p.evaluate(() => document.documentElement.scrollWidth === 320),
          link,
        );
      }
    }
    assert.equal(ids.size, 460);
    console.log("Checked", ids.size, "unique question links at 320px");
    for (const [i, count] of [19, 15, 16, 15].entries()) {
      await go("/exam");
      await p.evaluate(() => sessionStorage.clear());
      await p.reload();
      await wait(".duration");
      await p.locator(".paper-options input").nth(i+1).check();
      await click(".exam-setup .primary-btn");
      await wait("textarea");
      assert.equal(await p.locator("textarea").count(), count);
      await size(320);
      await click(".exam-part .book-page");
      await wait(".book-zoom[open]");
      await p.keyboard.press("Escape");
      await click(".exam-bar .primary-btn");
      await click("dialog[open] .secondary-btn");
      await click("#result-tab-1");
      await wait(".review-columns .book-page");
      for (let j=0; j<count; j++) {
        await el(".review-controls select").selectOption(String(j));
        await wait(".review-columns .book-page");
        await p.locator(".review-columns .book-page img").evaluateAll(images =>
          Promise.all(images.map(img => { img.loading="eager"; return img.decode(); })));
      }
      await size(320);
      console.log("Paper", i+1, count, "solutions checked");
    }
    await go("/questions/bee-14");
    await click(".answer-card button");
    await wait(".math-final");
    assert.equal(await p.locator("#worked-solution .math-final").count(), 2);
    await go("/bee?progress=unsolved");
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
    assert.equal(await p.locator(".question-row").count(), 458);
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
