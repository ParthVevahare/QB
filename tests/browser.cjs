const { chromium } = require("playwright");
require("node:fs").mkdirSync("tests/screens", { recursive: true });
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  const p = await b.newPage({ viewport: { width: 1366, height: 910 } });
  await p.addInitScript(() => localStorage.setItem("qb:feedback:v1", "done"));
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
    assert.equal(await p.locator(".question-row").count(), 48);
    await click(".refine");
    const source = el('select[aria-label="Filter by source"]');
    for (const [paper, expected] of Object.entries({
      "Water treatment": 19,
      "Green chemistry": 11,
      "Organic reactions": 9,
      "Corrosion": 9,
    })) {
      await source.selectOption(paper);
      await p.waitForFunction(([name, count]) => {
        const rows = [...document.querySelectorAll(".question-row")];
        return rows.length === count && rows.every(row => row.textContent.includes(name));
      }, [paper, expected]);
    }
    for (const [name, count] of Object.entries({
      "KT 2026": 21, "ESE 2025 A": 15,
      "ESE 2026": 4, "ESE 2025 B": 1,
      "ESE 2024": 7,
    })) {
      await source.selectOption(name);
      await p.waitForFunction(n => document.querySelectorAll(".question-row").length === n, count);
      assert.equal(await p.locator(".question-row").filter({hasText:name}).count(), count);
    }
    await source.selectOption("all");
    const topic = el(".topic-trigger");
    const pickTopic = async name => {
      await topic.click();
      if (name !== "All topics") await el(".topic-head input").fill(name);
      await p.locator(".topic-list button").filter({hasText:name}).first().click();
    };
    await topic.click();
    assert.equal(await p.locator(".topic-list details").count(), 4);
    const nested = await p.locator(".topic-list details button > span:first-child").allTextContents();
    await click(".topic-head div button:last-child");
    const flat = await p.locator(".topic-list button > span:first-child").allTextContents();
    assert.deepEqual(flat.slice(1).sort(), nested.sort());
    await click(".topic-head div button:first-child");
    await el(".topic-head input").fill("Baeyer");
    assert.equal(await p.locator(".topic-list details[open] button").count(), 2);
    await p.keyboard.press("Escape");
    if (await el(".topic-picker").isVisible()) await p.keyboard.press("Escape");
    await wait(".topic-trigger:focus");
    const kind = el('select[aria-label="Filter by type"]');
    await source.selectOption("ESE 2024");
    assert.equal(await el(".exam-link").getAttribute("href"), "/exam?subject=paper-4");
    for (const [type, count] of [["Numerical", 3], ["Theory", 4], ["all", 7]]) {
      await kind.selectOption(type);
      assert.equal(await p.locator(".question-row").count(), count);
    }
    await source.selectOption("all");
    await pickTopic("1.1 EDTA");
    assert.equal(await p.locator(".question-row").count(), 3);
    for (const [type, ids] of [["Numerical", ["chem-ese25-2i", "chem-old24-2bii"]], ["Theory", ["chem-kt26-5v"]]]) {
      await kind.selectOption(type);
      assert.equal(await p.locator(".question-row").count(), ids.length);
      for (const id of ids) assert.equal(await p.locator('a.problem-link[href*="' + id + '"]').count(), 1);
    }
    await kind.selectOption("all");
    assert.equal(await p.locator(".question-row").count(), 3);
    await pickTopic("All topics");
    await source.selectOption("Water treatment");
    await pickTopic("1.2 Zeolite");
    await kind.selectOption("Numerical");
    await source.selectOption("Corrosion");
    assert.equal(await topic.innerText(), "All topics");
    assert.equal(await kind.inputValue(), "all");
    assert.equal(await p.locator(".question-row").count(), 9);
    await topic.click();
    assert.equal(await p.locator(".topic-list button").filter({hasText:"Zeolite"}).count(), 0);
    await p.keyboard.press("Escape");
    await click(".problem-link");
    await wait(".question-index-item");
    assert.equal(await p.locator(".question-index-item").count(), 9);
    assert(await p.locator(".question-index-source").evaluateAll(labels =>
      labels.every(label => !label.innerText.includes("Corrosion") &&
        label.scrollWidth <= label.clientWidth && label.scrollHeight <= label.clientHeight)));
    await el(".detail-meta .progress-picker select").selectOption("solved");
    await wait(".question-index-item.active svg.solved");
    await el(".detail-meta .progress-picker select").selectOption("unsolved");
    await click(".back-link");
    await wait(".question-row");
    assert.equal(await source.inputValue(), "Corrosion");
    await source.selectOption("ESE 2025 A");
    assert.equal(await el(".exam-link").getAttribute("href"), "/exam?subject=paper-1");
    await source.selectOption("all");
    const uniqueTitles = await p.locator(".title-clamp").allInnerTexts();
    assert.equal(new Set(uniqueTitles).size, 48);
    await pickTopic("1.2 Zeolite");
    assert.equal(await p.locator('a.problem-link[href*="chem-kt26-1i"]').count(), 1);
    await pickTopic("All topics");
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
    await el("input").fill("zeolite bed");
    await wait(".question-row");
    console.log("search", await el(".matches").innerText());
    await click(".question-row .bookmark");
    await click(".saved-toggle");
    assert.equal(await p.locator(".question-row").count(), 1);
    await click(".refine");
    await el('select[aria-label="Filter by type"]').selectOption("Numerical");
    await click(".problem-link");
    await wait(".detail-card");
    await click(".detail-actions .bookmark");
    await el(".progress-picker select").selectOption("solved");
    await click(".answer-card button");
    await wait(".math-final");
    await click(".chem-device > button");
    await wait(".chem-device dialog[open]");
    await p.keyboard.press("Escape");
    await shot("Solution");
    await audit("solution");
    await click(".back-link");
    await wait(".empty-state");
    await click(".matches button");
    await p.reload();
    await wait(".question-row");
    assert.equal(await el('.question-row:has([href*="chem-kt26-1i?"]) .progress-picker select, .question-row:has([href$="chem-kt26-1i"]) .progress-picker select').inputValue(), "solved");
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
    await click('[data-subject="/chemistry"]');
    await p.waitForFunction(
      () => document.querySelectorAll(".question-row").length === 48,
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
    await shot("Chemistry");
    await size(320);
    console.log("practice, theme, widths, reduced motion ok");
    await go("/exam?subject=chemistry");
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
      let k = "qb:chemistry:attempt:v1",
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
    await go("/chemistry");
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
        await wait("#worked-solution .math-final");
        assert.equal(await p.locator(".katex-error").count(), 0, link);
        assert(
          await p.evaluate(() => document.documentElement.scrollWidth === 320),
          link,
        );
      }
    }
    assert.equal(ids.size, 48);
    console.log("Checked", ids.size, "unique question links at 320px");
    for (const [i, count] of [21, 15, 4, 1, 7].entries()) {
      await go("/exam");
      await p.evaluate(() => sessionStorage.clear());
      await p.reload();
      await wait(".duration");
      await p.locator(".paper-options input").nth(i).check();
      await click(".exam-setup .primary-btn");
      await wait("textarea");
      assert.equal(await p.locator("textarea").count(), count);
      await size(320);
      await click(".exam-bar .primary-btn");
      await click("dialog[open] .secondary-btn");
      await click("#result-tab-1");
      await wait(".review-columns .math-final");
      for (let j=0; j<count; j++) {
        await el(".review-controls select").selectOption(String(j));
        await wait(".review-columns .math-final");
        assert.equal(await p.locator(".katex-error").count(), 0);
      }
      await size(320);
      console.log("Paper", i+1, count, "solutions checked");
    }
    for (const [slug, total, filter, paper, count] of [
      ["maths",37,"5 marks","KT 2025",24],
      ["physics",69,"10 marks","ESE 2024 A",11],
      ["bee",460,"Numerical","May 2018 Paper",19],
      ["drawing",60,"CO 1","ESE 2025 A",8],
      ["spm",150,"Developed","ESE 2025 S",5],
    ]) {
      await go("/" + slug);
      await wait(".question-row");
      assert.equal(await p.locator(".question-row").count(),total);
      await size(320);
      await click(".refine");
      const facet=p.locator(".more select").nth(1);
      await facet.selectOption(filter);
      const subset=await p.locator(".question-row").count();
      assert(subset>0 && subset<total);
      await facet.selectOption("all");
      await source.selectOption(paper);
      assert.equal(await p.locator(".question-row").count(),count);
      await click(".problem-link");
      await wait(".detail-card");
      await click(".back-link");
      await wait(".question-row");
      assert.equal(await source.inputValue(),paper);
    }
    await go("/questions/bee-14");
    await wait(".detail-card");
    await go("/chemistry?progress=unsolved");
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
    assert.equal(await p.locator(".question-row").count(), 46);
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
