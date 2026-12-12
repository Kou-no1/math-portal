import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile, stat} from "node:fs/promises";
import {resolve, join, extname, sep} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8"
};

function serve() {
  return createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url, "http://localhost").pathname;
      const path = resolve(root, "." + decodeURIComponent(pathname));
      if (path !== root && !path.startsWith(root + sep)) {
        response.writeHead(403).end();
        return;
      }
      const info = await stat(path);
      const file = info.isDirectory() ? join(path, "index.html") : path;
      const content = await readFile(file);
      response.writeHead(200, {"Content-Type": types[extname(file)] || "application/octet-stream"});
      response.end(content);
    } catch {
      response.writeHead(404).end("Not found");
    }
  });
}

async function state(page) {
  return page.evaluate(() => ({
    local: Object.fromEntries(Object.keys(localStorage).sort().map(key => [key, localStorage.getItem(key)])),
    session: Object.fromEntries(Object.keys(sessionStorage).sort().map(key => [key, sessionStorage.getItem(key)]))
  }));
}

async function position(page, person, expected) {
  for (const surface of ["track", "graph"]) {
    const marker = page.locator(`#se-${surface} [data-se-person="${person}"]`);
    assert.equal(await marker.count(), 1, `${surface}: one marker for ${person}`);
    assert.equal(Number(await marker.getAttribute("data-position10")), expected, `${surface}: ${person} position`);
    assert.ok(await marker.isVisible(), `${surface}: ${person} visible`);
    if (surface === "graph") {
      assert.equal(await marker.getAttribute("data-tick"), await page.locator("#se-time").inputValue());
    }
  }
}

async function drawnPoint(page, surface, person) {
  return page.locator(`#se-${surface} [data-se-person="${person}"]`).evaluate(marker => {
    const matrix = marker.getScreenCTM();
    return {x: matrix.e, y: matrix.f};
  });
}

async function stablePause(page) {
  assert.equal(await page.locator("#se-play").getAttribute("aria-pressed"), "false");
  const before = await page.locator("#se-time").inputValue();
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 220)));
  assert.equal(await page.locator("#se-time").inputValue(), before, "paused time remains fixed");
}

async function change(page, field, delta) {
  await page.locator(`#se-controls [data-se-field="${field}"][data-delta="${delta}"]`).click();
}

async function topic(page, value) {
  await page.locator(`#se-topics [data-value="${value}"]`).click();
  assert.equal(await page.locator("#se-time").inputValue(), "0");
  assert.equal(await page.locator("#se-result").isVisible(), false);
}

test("SE1 browser: exact movement, fractional meetings, non-catching cases, controls and unchanged storage", {timeout: 90000}, async () => {
  const server = serve();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  let browser;
  try {
    browser = await chromium.launch({headless: true});
    const context = await browser.newContext({viewport: {width: 1280, height: 900}});
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(5000);
    const url = `http://127.0.0.1:${server.address().port}/guide/speed-experiment.html`;
    await page.goto(url);
    await page.locator("#se-track svg").waitFor({state: "visible"});
    await page.evaluate(() => {
      // Only this disposable browser context receives these synthetic saved values.
      localStorage.setItem("math-portal:v1:selected-grade", '{"schemaVersion":1,"grade":5}');
      localStorage.setItem("math-portal:v1:review-marks", '{"schemaVersion":1,"ids":["g5-12taniryo"]}');
      localStorage.setItem("se1-unrelated-test", "unchanged");
      sessionStorage.setItem("se1-session-test", "unchanged");
    });
    const savedBefore = await state(page);
    await page.reload();
    await page.locator("#se-track svg").waitFor({state: "visible"});
    assert.equal(await page.locator("#se-topics button").count(), 3);
    assert.equal(await page.locator("#se-time").inputValue(), "0");
    assert.equal(await page.locator("#se-play").getAttribute("aria-pressed"), "false", "no autoplay");
    assert.equal(await page.locator("#se-result").isVisible(), false);
    assert.ok((await page.locator("#se-graph").textContent()).includes("位置"), "graph represents position, not travelled distance");

    // Single motion: a one-second step and the revealed arithmetic share the current time.
    await page.locator("#se-step-forward").click();
    assert.equal(await page.locator("#se-time").inputValue(), "10");
    await position(page, "a", 20);
    await page.locator("#se-reveal").click();
    assert.equal(await page.locator("#se-result").isVisible(), true);
    assert.match(await page.locator("#se-answer").textContent(), /2\s*m/);
    await page.locator("#se-step-forward").click();
    assert.match(await page.locator("#se-answer").textContent(), /4\s*m/);
    await position(page, "a", 40);
    await page.locator("#se-reset").click();
    assert.equal(await page.locator("#se-time").inputValue(), "0");
    assert.doesNotMatch(await page.locator("#se-equations").textContent(), /Infinity|NaN|÷\s*0(?:\D|$)/, "zero seconds has no division by zero");

    // Native range controls retain 0.1-second resolution with keyboard use.
    await page.locator("#se-time").focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator("#se-time").inputValue(), "1");
    await position(page, "a", 2);
    await page.keyboard.press("Home");
    assert.equal(await page.locator("#se-time").inputValue(), "0");
    const increaseDuration = page.locator('#se-controls [data-se-field="duration"][data-delta="1"]');
    await increaseDuration.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#se-result").isVisible(), false);
    assert.equal(await increaseDuration.evaluate(element => element === document.activeElement), true, "condition changes retain keyboard focus");
    await page.locator("#se-undo").click();
    assert.match(await page.locator('[data-se-value="duration"]').textContent(), /10/);

    // 12 m / (2 + 3 m/s) is exactly 2.4 s. A one-second step must stop at it.
    await topic(page, "meet");
    await change(page, "gap", -1);
    await change(page, "b", 1);
    await change(page, "b", 1);
    assert.equal(await page.locator("#se-time").getAttribute("max"), "24");
    await page.locator("#se-step-forward").click();
    await page.locator("#se-step-forward").click();
    assert.equal(await page.locator("#se-time").inputValue(), "20");
    await position(page, "a", 40);
    await position(page, "b", 60);
    await page.locator("#se-step-forward").click();
    assert.equal(await page.locator("#se-time").inputValue(), "24");
    assert.match(await page.locator("#se-time-output").textContent(), /2\.4/);
    await position(page, "a", 48);
    await position(page, "b", 48);
    const trackA = await drawnPoint(page, "track", "a");
    const trackB = await drawnPoint(page, "track", "b");
    const graphA = await drawnPoint(page, "graph", "a");
    const graphB = await drawnPoint(page, "graph", "b");
    assert.equal(trackA.x, trackB.x, "drawn lane markers align at the meeting position");
    assert.deepEqual(graphA, graphB, "drawn graph markers meet at the same point");
    assert.equal(await page.locator("#se-step-forward").isDisabled(), true);
    await page.locator("#se-reveal").click();
    assert.match(await page.locator("#se-answer").textContent(), /2\.4/);
    assert.match(await page.locator("#se-equations").textContent(), /7\.2/, "B travelled 7.2 m although its position is 4.8 m");
    await page.locator("#se-step-back").click();
    assert.equal(await page.locator("#se-time").inputValue(), "14");
    await position(page, "a", 28);
    await position(page, "b", 78);

    // Catching: both arrive at 18 m at six seconds, with different travelled distances.
    await topic(page, "catch");
    await change(page, "b", -1);
    await change(page, "gap", -1);
    await page.locator("#se-time").focus();
    await page.keyboard.press("End");
    assert.equal(await page.locator("#se-time").inputValue(), "60");
    await position(page, "a", 180);
    await position(page, "b", 180);
    const catchTrackA = await drawnPoint(page, "track", "a");
    const catchTrackB = await drawnPoint(page, "track", "b");
    const catchGraphA = await drawnPoint(page, "graph", "a");
    const catchGraphB = await drawnPoint(page, "graph", "b");
    assert.equal(catchTrackA.x, catchTrackB.x, "rendered lane markers align at the catch position");
    assert.deepEqual(catchGraphA, catchGraphB, "rendered graph markers coincide at the catch point");
    await page.locator("#se-reveal").click();
    assert.match(await page.locator("#se-answer").textContent(), /6\s*秒/);

    // Equal speeds and a slower pursuer must not become a false, negative or infinite catch time.
    await change(page, "a", -1);
    await change(page, "b", 1);
    assert.equal(await page.locator("#se-time").getAttribute("max"), "200");
    await page.locator("#se-time").focus();
    await page.keyboard.press("End");
    await position(page, "a", 400);
    await position(page, "b", 520);
    await page.locator("#se-reveal").click();
    assert.match(await page.locator("#se-answer").textContent(), /追いつかない/);
    assert.doesNotMatch(await page.locator("#se-result").textContent(), /Infinity|NaN|÷\s*0(?:\D|$)/);
    await change(page, "a", -1);
    assert.equal(await page.locator("#se-result").isVisible(), false);
    await page.locator("#se-time").focus();
    await page.keyboard.press("End");
    await position(page, "a", 200);
    await position(page, "b", 520);
    await page.locator("#se-reveal").click();
    assert.match(await page.locator("#se-answer").textContent(), /追いつかない/);
    await page.locator("#se-undo").click();
    assert.equal(await page.locator("#se-time").inputValue(), "0");
    assert.equal(await page.locator("#se-result").isVisible(), false);
    assert.match(await page.locator('[data-se-value="a"]').textContent(), /2/);

    // Pause, condition changes and page hiding cancel the same running animation.
    await page.locator("#se-example").click();
    await page.locator("#se-play").click();
    await page.waitForFunction(() => Number(document.getElementById("se-time").value) > 0);
    await page.locator("#se-play").click();
    await stablePause(page);
    await page.locator("#se-play").click();
    await change(page, "a", -1);
    assert.equal(await page.locator("#se-time").inputValue(), "0");
    await stablePause(page);
    await page.locator("#se-play").click();
    await page.waitForFunction(() => Number(document.getElementById("se-time").value) > 0);
    await page.evaluate(() => {
      // A deterministic lifecycle event; real OS backgrounding remains a device check.
      const hidden = Object.getOwnPropertyDescriptor(document, "hidden");
      const visibility = Object.getOwnPropertyDescriptor(document, "visibilityState");
      Object.defineProperty(document, "hidden", {configurable: true, get: () => true});
      Object.defineProperty(document, "visibilityState", {configurable: true, get: () => "hidden"});
      document.dispatchEvent(new Event("visibilitychange"));
      if (hidden) Object.defineProperty(document, "hidden", hidden);
      else delete document.hidden;
      if (visibility) Object.defineProperty(document, "visibilityState", visibility);
      else delete document.visibilityState;
    });
    await stablePause(page);

    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({width, height: 900});
      for (const value of ["single", "meet", "catch"]) {
        await topic(page, value);
        await page.locator("#se-reveal").click();
        const layout = await page.evaluate(() => ({
          width: document.documentElement.clientWidth,
          scroll: document.documentElement.scrollWidth
        }));
        assert.ok(layout.scroll <= layout.width + 2, `${value} at ${width}px has no horizontal overflow`);
        for (const selector of ["#se-play", "#se-step-forward", "#se-step-back", "#se-project"]) {
          const box = await page.locator(selector).boundingBox();
          assert.ok(box && box.height >= 48 && box.width >= 48, `${selector}: at least 48px target at ${width}px`);
        }
      }
    }
    await page.locator("#se-project").click();
    assert.equal(await page.locator("#se-project").getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("body").evaluate(element => element.classList.contains("se-projecting")), true);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#se-project").getAttribute("aria-pressed"), "false");
    assert.deepEqual(await state(page), savedBefore, "experiment never changes existing or unrelated saved data");
    assert.deepEqual(errors, [], "no uncaught browser errors");
    console.log("SE1: motion/position graph, exact 2.4 s meeting, no-catching cases, pause lifecycle, keyboard, responsive controls and storage verified.");
    await context.close();
  } finally {
    await browser?.close();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
