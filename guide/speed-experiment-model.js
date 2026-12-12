(function (root, factory) {
  const model = factory();
  if (typeof module === "object" && module.exports) module.exports = model;
  else root.MathSpeedExperiment = model;
})(globalThis, function () {
  "use strict";

  const version = "SE1";
  const topics = Object.freeze([
    Object.freeze({ id: "single", title: "1人の 移動" }),
    Object.freeze({ id: "meet", title: "向かい合って 出会う" }),
    Object.freeze({ id: "catch", title: "同じ向きで 追いつく" })
  ]);
  const speeds = Object.freeze([1, 2, 3]);
  const gaps = Object.freeze([12, 24, 36, 48, 60]);
  const durations = Object.freeze([5, 10, 15, 20]);

  function fields(topic) {
    if (topic === "single") return { a: speeds, duration: durations };
    if (topic === "meet" || topic === "catch") return { a: speeds, b: speeds, gap: gaps };
    throw RangeError("topic");
  }

  function config(raw) {
    if (!raw || typeof raw !== "object") throw RangeError("configuration");
    const out = { topic: raw.topic };
    for (const [key, list] of Object.entries(fields(raw.topic))) {
      if (!list.includes(raw[key])) throw RangeError(key);
      out[key] = raw[key];
    }
    return out;
  }

  function initial(topic = "single") {
    if (topic === "single") return config({ topic, a: 2, duration: 10 });
    if (topic === "meet") return config({ topic, a: 2, b: 1, gap: 24 });
    if (topic === "catch") return config({ topic, a: 3, b: 2, gap: 24 });
    throw RangeError("topic");
  }

  function change(raw, key, delta) {
    const q = config(raw);
    const choices = fields(q.topic);
    if (!Object.hasOwn(choices, key) || ![-1, 1].includes(delta)) throw RangeError("change");
    const list = choices[key];
    const index = Math.max(0, Math.min(list.length - 1, list.indexOf(q[key]) + delta));
    q[key] = list[index];
    return q;
  }

  function plan(raw) {
    const q = config(raw);
    if (q.topic === "single") {
      return {
        q, eventTick: null, endTick: q.duration * 10,
        closingSpeed: null, canMeet: null, domain: 60, timeDomain: 20
      };
    }

    const closingSpeed = q.topic === "meet" ? q.a + q.b : q.a - q.b;
    const canMeet = closingSpeed > 0;
    // The available speeds and gaps make every event time exact in tenths of a second.
    const eventTick = canMeet ? q.gap * 10 / closingSpeed : null;
    return {
      q, eventTick, endTick: canMeet ? eventTick : 200,
      closingSpeed, canMeet,
      domain: q.topic === "meet" ? 60 : 180,
      timeDomain: q.topic === "meet" ? 30 : 60
    };
  }

  function scene(raw, tick = 0) {
    const p = plan(raw);
    if (!Number.isSafeInteger(tick) || tick < 0 || tick > p.endTick) throw RangeError("tick");
    const { q } = p;
    const a10 = q.a * tick;
    const b10 = q.topic === "single" ? null : q.gap * 10 + (q.topic === "meet" ? -q.b : q.b) * tick;
    return {
      ...p, tick, a10, b10,
      distanceA10: a10,
      distanceB10: q.topic === "single" ? null : q.b * tick,
      gap10: q.topic === "single" ? null : b10 - a10,
      ended: tick === p.endTick,
      met: p.canMeet && tick === p.eventTick
    };
  }

  function format10(n) {
    if (!Number.isSafeInteger(n)) throw RangeError("tenths");
    const magnitude = Math.abs(n);
    const whole = Math.floor(magnitude / 10);
    const digit = magnitude % 10;
    return (n < 0 ? "-" : "") + whole + (digit ? "." + digit : "");
  }

  return { version, topics, speeds, gaps, durations, fields, config, initial, change, plan, scene, format10 };
});
