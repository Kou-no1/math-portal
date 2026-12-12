import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import M from "../guide/speed-experiment-model.js";

// Keep the expected data independent of the exported choice arrays.
const speeds = [1, 2, 3];
const gaps = [12, 24, 36, 48, 60];
const durations = [5, 10, 15, 20];

function* configurations() {
  for (const a of speeds) for (const duration of durations) yield { topic: "single", a, duration };
  for (const topic of ["meet", "catch"]) {
    for (const a of speeds) for (const b of speeds) for (const gap of gaps) yield { topic, a, b, gap };
  }
}

function expectedPosition(q, tick) {
  const a = q.a * tick;
  const b = q.topic === "single" ? null : q.gap * 10 + q.b * tick * (q.topic === "meet" ? -1 : 1);
  return { a, b };
}

function firstMeeting(q) {
  if (q.topic === "single") return null;
  // Find the first equal position, independently of the relative-speed formula.
  for (let tick = 0; tick <= 600; tick++) {
    const { a, b } = expectedPosition(q, tick);
    if (a === b) return tick;
  }
  return null;
}

test("SE1 all 102 configurations and 16,572 time states conserve distance and stop at the first meeting", () => {
  let configurationCount = 0;
  let stateCount = 0;
  for (const q of configurations()) {
    configurationCount++;
    const p = M.plan(q);
    const expectedEvent = firstMeeting(q);
    const expectedEnd = q.topic === "single" ? q.duration * 10 : expectedEvent ?? 200;
    assert.deepEqual(p.q, q);
    assert.equal(p.eventTick, expectedEvent);
    assert.equal(p.endTick, expectedEnd);
    assert.ok(Number.isSafeInteger(p.endTick));
    assert.ok(p.endTick <= p.timeDomain * 10);
    assert.equal(p.domain, q.topic === "catch" ? 180 : 60);
    assert.equal(p.timeDomain, q.topic === "single" ? 20 : q.topic === "meet" ? 30 : 60);
    if (q.topic === "single") {
      assert.equal(p.canMeet, null);
      assert.equal(p.closingSpeed, null);
    } else {
      assert.equal(p.canMeet, expectedEvent !== null);
      assert.equal(p.closingSpeed, q.topic === "meet" ? q.a + q.b : q.a - q.b);
      if (expectedEvent !== null) assert.equal(p.closingSpeed * p.eventTick, q.gap * 10);
    }

    let previous = null;
    for (let tick = 0; tick <= expectedEnd; tick++) {
      stateCount++;
      const s = M.scene(q, tick);
      const expected = expectedPosition(q, tick);
      assert.equal(s.tick, tick);
      assert.equal(s.a10, expected.a);
      assert.equal(s.b10, expected.b);
      assert.equal(s.distanceA10, q.a * tick);
      assert.equal(s.ended, tick === expectedEnd);
      assert.equal(s.met, q.topic === "single" ? null : expectedEvent !== null && tick === expectedEvent);
      assert.ok(Number.isSafeInteger(s.a10) && s.a10 >= 0 && s.a10 <= p.domain * 10);
      if (q.topic === "single") {
        assert.equal(s.distanceB10, null);
        assert.equal(s.gap10, null);
      } else {
        assert.equal(s.distanceB10, q.b * tick);
        assert.equal(s.gap10, expected.b - expected.a);
        assert.ok(Number.isSafeInteger(s.b10) && s.b10 >= 0 && s.b10 <= p.domain * 10);
        assert.ok(s.gap10 >= 0);
        assert.ok(s.distanceA10 >= 0 && s.distanceB10 >= 0);
        if (q.topic === "meet") {
          assert.equal(s.distanceA10 + s.distanceB10 + s.gap10, q.gap * 10);
        } else {
          assert.equal(q.gap * 10 + s.distanceB10 - s.distanceA10, s.gap10);
        }
        if (previous) {
          assert.equal(s.a10 - previous.a10, q.a);
          assert.equal(s.b10 - previous.b10, q.topic === "meet" ? -q.b : q.b);
          if (!p.canMeet) assert.ok(s.gap10 >= previous.gap10);
        }
      }
      previous = s;
    }
    assert.throws(() => M.scene(q, expectedEnd + 1), RangeError);
  }
  assert.equal(configurationCount, 102);
  assert.equal(stateCount, 16572);
});

test("SE1 exact fractional events, starting positions and non-catching explanations", () => {
  const examples = [
    [{ topic: "meet", a: 1, b: 1, gap: 12 }, 60, 60],
    [{ topic: "meet", a: 2, b: 3, gap: 12 }, 24, 48],
    [{ topic: "meet", a: 2, b: 3, gap: 24 }, 48, 96],
    [{ topic: "meet", a: 3, b: 3, gap: 60 }, 100, 300],
    [{ topic: "catch", a: 3, b: 1, gap: 12 }, 60, 180],
    [{ topic: "catch", a: 3, b: 2, gap: 60 }, 600, 1800]
  ];
  for (const [q, endTick, position10] of examples) {
    const start = M.scene(q);
    assert.equal(start.a10, 0);
    assert.equal(start.b10, q.gap * 10);
    assert.equal(start.gap10, q.gap * 10);
    assert.equal(start.met, false);
    const end = M.scene(q, endTick);
    assert.equal(end.eventTick, endTick);
    assert.equal(end.met, true);
    assert.equal(end.a10, position10);
    assert.equal(end.b10, position10);
    assert.equal(end.gap10, 0);
    assert.ok(M.scene(q, endTick - 1).gap10 > 0);
  }
  for (const a of speeds) for (const b of speeds) {
    if (a > b) continue;
    const q = { topic: "catch", a, b, gap: 12 };
    const p = M.plan(q);
    assert.equal(p.canMeet, false);
    assert.equal(p.eventTick, null);
    assert.equal(p.endTick, 200);
    // No future catch follows from the speed relationship, not from the 20 s observation limit.
    assert.ok(p.closingSpeed <= 0);
    assert.ok(q.gap > 0);
    for (const tick of [201, 1000, 100000]) {
      const { a: xA, b: xB } = expectedPosition(q, tick);
      assert.ok(xB - xA >= q.gap * 10);
    }
  }
});

test("SE1 input ranges, clamped controls and immutable source configurations", () => {
  assert.equal(M.version, "SE1");
  assert.deepEqual(M.speeds, speeds);
  assert.deepEqual(M.gaps, gaps);
  assert.deepEqual(M.durations, durations);
  assert.deepEqual(M.initial(), { topic: "single", a: 2, duration: 10 });
  assert.deepEqual(M.initial("meet"), { topic: "meet", a: 2, b: 1, gap: 24 });
  assert.deepEqual(M.initial("catch"), { topic: "catch", a: 3, b: 2, gap: 24 });
  assert.deepEqual(M.topics.map(t => t.id), ["single", "meet", "catch"]);

  for (const q of configurations()) {
    const frozen = Object.freeze({ ...q });
    assert.notEqual(M.config(frozen), frozen);
    assert.deepEqual(M.config({ ...q, ignored: true }), q);
    for (const [key, choices] of Object.entries(M.fields(q.topic))) {
      for (const delta of [-1, 1]) {
        const next = M.change(frozen, key, delta);
        const i = choices.indexOf(q[key]);
        const expected = choices[Math.max(0, Math.min(choices.length - 1, i + delta))];
        assert.equal(next[key], expected);
        assert.deepEqual(frozen, q);
        assert.equal(M.config(next)[key], next[key]);
      }
    }
  }

  for (const topic of [undefined, null, "bad", "toString", "__proto__"]) {
    assert.throws(() => M.fields(topic), RangeError);
    assert.throws(() => M.config({ topic }), RangeError);
    if (topic !== undefined) assert.throws(() => M.initial(topic), RangeError);
  }
  for (const raw of [null, undefined, false, "single", {}, { topic: "single", a: "2", duration: 10 },
    { topic: "single", a: 0, duration: 10 }, { topic: "single", a: 2, duration: 0 },
    { topic: "meet", a: 2, b: 4, gap: 12 }, { topic: "catch", a: 3, b: 1, gap: 0 },
    { topic: "catch", a: 3, b: 1, gap: 13 }]) {
    assert.throws(() => M.config(raw), RangeError);
  }
  for (const tick of [-1, 0.1, NaN, Infinity, "1", Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => M.scene(M.initial(), tick), RangeError);
  }
  for (const key of ["b", "other", "constructor", "toString", "__proto__"]) {
    assert.throws(() => M.change(M.initial(), key, 1), RangeError);
  }
  for (const delta of [0, 2, -2, "1", NaN]) {
    assert.throws(() => M.change(M.initial(), "a", delta), RangeError);
  }
});

test("SE1 tenths formatting is exact, signed and available through the browser UMD export", () => {
  for (let n = -1800; n <= 1800; n++) {
    const text = M.format10(n);
    assert.match(text, /^-?(?:0|[1-9]\d*)(?:\.[1-9])?$/);
    const [whole, decimal = "0"] = text.replace("-", "").split(".");
    const roundTrip = (Number(whole) * 10 + Number(decimal)) * (text.startsWith("-") ? -1 : 1);
    assert.equal(roundTrip, n);
  }
  assert.equal(M.format10(24), "2.4");
  assert.equal(M.format10(-1), "-0.1");
  assert.equal(M.format10(-0), "0");
  assert.equal(M.format10(Number.MAX_SAFE_INTEGER), "900719925474099.1");
  assert.equal(M.format10(Number.MIN_SAFE_INTEGER), "-900719925474099.1");
  for (const n of [0.1, NaN, Infinity, "10", Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => M.format10(n), RangeError);
  }
  const sandbox = {};
  runInNewContext(readFileSync(new URL("../guide/speed-experiment-model.js", import.meta.url), "utf8"), sandbox);
  assert.equal(sandbox.MathSpeedExperiment.version, "SE1");
  assert.equal(sandbox.MathSpeedExperiment.plan({ topic: "meet", a: 2, b: 3, gap: 12 }).eventTick, 24);
});
