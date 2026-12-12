(() => {
  "use strict";
  const M = globalThis.MathSpeedExperiment;
  const $ = id => document.getElementById(id);
  const NS = "http://www.w3.org/2000/svg";
  const ink = "#173b63", blue = "#234b7a", orange = "#974411";
  const labels = {a: "Aの速さ", b: "Bの速さ", gap: "はじめの間隔", duration: "観察する時間"};
  let q = M.initial(), tick = 0, revealed = false, playing = false;
  let frame = null, startTime = 0, startTick = 0, projecting = false;
  const history = [];

  function element(tag, attrs = {}, text) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svgNode(tag, attrs = {}, text) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svg(label) {
    return svgNode("svg", {viewBox: "0 0 360 250", role: "img", "aria-label": label,
      "font-family": "inherit", "font-size": 14, fill: ink});
  }

  function line(parent, x1, y1, x2, y2, attrs = {}) {
    parent.append(svgNode("line", {x1, y1, x2, y2, stroke: "#b8c9dc", "stroke-width": 1, ...attrs}));
  }

  function text(parent, x, y, value, attrs = {}) {
    parent.append(svgNode("text", {x, y, "text-anchor": "middle", ...attrs}, value));
  }

  function marker(parent, person, x, y, position10, currentTick, large) {
    const r = large ? 15 : 6;
    const group = svgNode("g", {transform: `translate(${x} ${y})`,
      "data-se-person": person, "data-position10": position10, "data-tick": currentTick});
    group.append(person === "a"
      ? svgNode("circle", {r, fill: blue, stroke: "#fff", "stroke-width": 1.5})
      : svgNode("polygon", {points: `0,${-r} ${r},${r} ${-r},${r}`, fill: orange, stroke: "#fff", "stroke-width": 1.5}));
    if (large) text(group, 0, person === "a" ? 5 : 10, person.toUpperCase(), {fill: "#fff", "font-size": 15, "font-weight": 800});
    parent.append(group);
  }

  function drawTrack(s) {
    const paired = q.topic !== "single", x0 = 36, width = 288;
    const x = n => x0 + width * n / (s.domain * 10);
    const root = svg(`経過時間${M.format10(tick)}秒。Aの位置${M.format10(s.a10)}m。` +
      (paired ? `Bの位置${M.format10(s.b10)}m。` : ""));
    const yA = paired ? 75 : 110, yB = 153;
    line(root, x0, yA, x0 + width, yA, {"stroke-width": 8, stroke: "#e3ebf5"});
    line(root, x0, yA, x(s.a10), yA, {"stroke-width": 5, stroke: blue});
    text(root, x0, yA - 30, `A　${q.a} m/秒 →`, {"text-anchor": "start", fill: blue, "font-weight": 750});
    marker(root, "a", x(s.a10), yA, s.a10, tick, true);
    if (paired) {
      line(root, x0, yB, x0 + width, yB, {"stroke-width": 8, stroke: "#f4e7dd"});
      line(root, x(q.gap * 10), yB, x(s.b10), yB,
        {"stroke-width": 5, stroke: orange, "stroke-dasharray": "7 5"});
      text(root, x0, yB - 30, `B　${q.b} m/秒 ${q.topic === "meet" ? "←" : "→"}`,
        {"text-anchor": "start", fill: orange, "font-weight": 750});
      marker(root, "b", x(s.b10), yB, s.b10, tick, true);
    }
    line(root, x0, 205, x0 + width, 205, {stroke: ink, "stroke-width": 2});
    for (let i = 0; i <= 4; i++) {
      const xx = x0 + width * i / 4;
      line(root, xx, 200, xx, 211, {stroke: ink});
      text(root, xx, 230, String(s.domain * i / 4));
    }
    text(root, 180, 248, "位置（m）", {"font-size": 13});
    $("se-track").replaceChildren(root);
  }

  function drawGraph(s) {
    const left = 48, bottom = 201, width = 276, height = 168;
    const x = t => left + width * t / (s.timeDomain * 10);
    const y = n => bottom - height * n / (s.domain * 10);
    const root = svg(`横軸は時間、縦軸は位置。${M.format10(tick)}秒までのグラフ。Aは実線と丸。` +
      (q.topic === "single" ? "" : "Bは破線と三角。"));
    text(root, 8, 16, "位置（m）", {"text-anchor": "start", "font-size": 13});
    for (let i = 0; i <= 4; i++) {
      const xx = left + width * i / 4, yy = bottom - height * i / 4;
      line(root, xx, bottom - height, xx, bottom, {stroke: "#d7e2ed"});
      line(root, left, yy, left + width, yy, {stroke: "#d7e2ed"});
      text(root, xx, 221, M.format10(s.timeDomain * 10 * i / 4), {"font-size": 13});
      text(root, left - 8, yy + 4, String(s.domain * i / 4), {"text-anchor": "end", "font-size": 13});
    }
    line(root, left, bottom, left + width, bottom, {stroke: ink, "stroke-width": 2});
    line(root, left, bottom - height, left, bottom, {stroke: ink, "stroke-width": 2});
    line(root, x(tick), bottom - height, x(tick), bottom,
      {stroke: "#6e8094", "stroke-dasharray": "3 4", "data-se-now": tick});
    line(root, x(0), y(0), x(tick), y(s.a10), {stroke: blue, "stroke-width": 3, "data-se-line": "a"});
    if (q.topic !== "single") {
      line(root, x(0), y(q.gap * 10), x(tick), y(s.b10),
        {stroke: orange, "stroke-width": 3, "stroke-dasharray": "7 5", "data-se-line": "b"});
      marker(root, "b", x(tick), y(s.b10), s.b10, tick, false);
    }
    marker(root, "a", x(tick), y(s.a10), s.a10, tick, false);
    if (s.met) root.append(svgNode("circle", {cx: x(tick), cy: y(s.a10), r: 11,
      fill: "none", stroke: ink, "stroke-width": 1.5, "data-se-meeting": "true"}));
    text(root, 185, 247, "経過した時間（秒）", {"font-size": 13});
    $("se-graph").replaceChildren(root);
  }

  function readout(person, position, distance) {
    const box = element("div", {"data-se-readout": person});
    box.append(element("strong", {class: `se-${person}`}, person === "a" ? "● A" : "▲ B"),
      element("p", {"data-se-position": person}, `位置：${M.format10(position)} m`),
      element("p", {"data-se-distance": person}, `進んだ道のり：${M.format10(distance)} m`));
    return box;
  }

  function renderReadouts(s) {
    const nodes = [readout("a", s.a10, s.distanceA10)];
    if (q.topic !== "single") {
      nodes.push(readout("b", s.b10, s.distanceB10));
      nodes.push(element("div", {"data-se-readout": "gap"}, `2人の間隔：${M.format10(s.gap10)} m`));
    }
    $("se-readouts").replaceChildren(...nodes);
    $("se-b-legend").hidden = q.topic === "single";
    $("se-position-note").textContent = q.topic === "meet"
      ? "Bの位置の数は小さくなるけれど、Bが進んだ道のりは増えているね。"
      : q.topic === "catch"
        ? "Bははじめから先にいるよ。Bの「位置」と「進んだ道のり」をくらべよう。"
        : "Aは0 mから右へ進むので、この実験では位置の値と道のりの値が同じになるよ。";
  }

  function renderResult(s) {
    $("se-result").hidden = !revealed;
    $("se-reveal").hidden = revealed;
    $("se-hide").hidden = !revealed;
    if (!revealed) return;
    let title, answer, equations;
    const time = M.format10(tick), distance = M.format10(s.distanceA10);
    if (q.topic === "single") {
      title = `${time}秒のときの道のり`;
      answer = `${distance} m`;
      equations = ["道のり ＝ 速さ × 時間", `${q.a} m/秒 × ${time} 秒 ＝ ${distance} m`];
      if (tick > 0) equations.push("速さ ＝ 道のり ÷ 時間",
        `${distance} m ÷ ${time} 秒 ＝ ${q.a} m/秒`);
      else equations.push("0秒では、道のり÷時間から速さを求められないよ。時間を進めてみよう。");
      equations.push("時間 ＝ 道のり ÷ 速さ", `${distance} m ÷ ${q.a} m/秒 ＝ ${time} 秒`);
    } else if (!s.canMeet) {
      title = "この先も同じ速さなら";
      answer = "この速さのままでは追いつかない";
      equations = q.a === q.b
        ? [`AもBも ${q.a} m/秒。1秒ごとに同じ道のりを進むので、間隔は ${q.gap} m のまま。`]
        : [`Bのほうが速いので、間隔は1秒ごとに ${q.b - q.a} m ずつ広がるよ。`,
          `${q.b} m/秒 − ${q.a} m/秒 ＝ ${q.b - q.a} m/秒`];
      equations.push("20秒は観察する時間。追いつかない理由は、後ろのAの速さがB以下であることだよ。");
    } else {
      const end = M.scene(q, s.eventTick), at = M.format10(s.eventTick);
      const dA = M.format10(end.distanceA10), dB = M.format10(end.distanceB10);
      const meeting = q.topic === "meet";
      title = meeting ? "出会うまでの時間" : "追いつくまでの時間";
      answer = `${at} 秒`;
      equations = ["まず、1秒にどれだけ間隔が縮まるか考えよう。",
        `${q.a} m/秒 ${meeting ? "＋" : "−"} ${q.b} m/秒 ＝ ${s.closingSpeed} m/秒`,
        `時間 ＝ はじめの間隔 ÷ 間隔が縮まる速さ`,
        `${q.gap} m ÷ ${s.closingSpeed} m/秒 ＝ ${at} 秒`,
        `Aの道のり ${dA} m ${meeting ? "＋" : "−"} Bの道のり ${dB} m ＝ ${q.gap} m`,
        `${meeting ? "出会う" : "追いつく"}位置は、Aの出発点から右へ ${M.format10(end.a10)} m。`];
    }
    $("se-result-title").textContent = title;
    $("se-answer").textContent = answer;
    $("se-equations").replaceChildren(...equations.map(value => element("p", {}, value)));
  }

  function renderFrame() {
    const s = M.scene(q, tick);
    $("se-time").max = String(s.endTick);
    $("se-time").value = String(tick);
    $("se-time").setAttribute("aria-valuetext", `${M.format10(tick)} 秒`);
    $("se-time-output").textContent = `${M.format10(tick)} 秒`;
    $("se-step-back").disabled = tick === 0;
    $("se-step-forward").disabled = s.ended;
    $("se-reset").disabled = tick === 0 && !playing;
    $("se-play").setAttribute("aria-pressed", String(playing));
    $("se-play").textContent = playing ? "一時停止" : s.ended ? "もう一度 再生" : "再生";
    drawTrack(s);
    drawGraph(s);
    renderReadouts(s);
    renderResult(s);
  }

  function caption() {
    const s = M.scene(q, tick), time = M.format10(tick);
    if (s.ended) {
      if (q.topic === "single") return `${time}秒まで動かしたよ。速さを変えて、同じ時間で進む道のりを比べよう。`;
      if (s.canMeet) return `${time}秒で${q.topic === "meet" ? "出会った" : "追いついた"}よ。ここで実験を一時停止します。`;
      return "20秒の観察が終わったよ。この先の間隔はどうなるかな？ 式で確かめよう。";
    }
    if (playing) return "再生中。画面の1秒は実際の1秒と同じです。「一時停止」でじっくり見よう。";
    if (tick > 0) return `${time}秒の位置で止めています。図とグラフのA・Bを見くらべよう。`;
    if (q.topic === "single") return "まず予想しよう。1秒ごとに、道のりはどれだけ増えるかな？";
    return q.topic === "meet" ? "何秒で出会うかな？ 出会う瞬間で実験を一時停止するよ。"
      : "後ろのAはBに追いつけるかな？ 2人の速さに注目しよう。";
  }

  function stopPlayback() {
    playing = false;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }

  function seek(value) {
    stopPlayback();
    const p = M.plan(q);
    tick = Math.max(0, Math.min(p.endTick, Math.round(value)));
    renderFrame();
    $("se-caption").textContent = caption();
  }

  function onFrame(now) {
    if (!playing) return;
    if (document.hidden) { pause(); return; }
    const endTick = M.plan(q).endTick;
    const next = Math.min(endTick, startTick + Math.floor((now - startTime) / 100));
    if (next !== tick) {
      tick = next;
      if (tick === endTick) stopPlayback();
      renderFrame();
    }
    if (playing) frame = requestAnimationFrame(onFrame);
    else $("se-caption").textContent = caption();
  }

  function pause() {
    stopPlayback();
    renderFrame();
    $("se-caption").textContent = caption();
  }

  function togglePlayback() {
    if (playing) { pause(); return; }
    if (tick === M.plan(q).endTick) tick = 0;
    startTick = tick;
    startTime = performance.now();
    playing = true;
    renderFrame();
    $("se-caption").textContent = caption();
    frame = requestAnimationFrame(onFrame);
  }

  function buildControls() {
    const nodes = [];
    for (const key of Object.keys(M.fields(q.topic))) {
      const group = element("div", {class: "se-condition"});
      const heading = element("h3", {id: `se-label-${key}`}, labels[key]);
      const step = element("div", {class: "se-step", role: "group", "aria-labelledby": heading.id});
      for (const delta of [-1, 1]) {
        const button = element("button", {type: "button", "data-se-field": key, "data-delta": delta,
          "aria-label": `${labels[key]}を1段階${delta < 0 ? "小さく" : "大きく"}する`}, delta < 0 ? "−" : "＋");
        button.addEventListener("click", () => changeConfig(M.change(q, key, delta)));
        if (delta === 1) step.append(element("output", {"data-se-value": key, "aria-live": "off"}));
        step.append(button);
      }
      group.append(heading, step);
      nodes.push(group);
    }
    $("se-controls").replaceChildren(...nodes);
  }

  function renderConditions() {
    for (const [key, values] of Object.entries(M.fields(q.topic))) {
      const unit = key === "a" || key === "b" ? "m/秒" : key === "gap" ? "m" : "秒";
      document.querySelector(`[data-se-value="${key}"]`).textContent = `${q[key]} ${unit}`;
      for (const delta of [-1, 1]) {
        document.querySelector(`[data-se-field="${key}"][data-delta="${delta}"]`).disabled =
          delta < 0 ? q[key] === values[0] : q[key] === values[values.length - 1];
      }
    }
    for (const button of $("se-topics").querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.value === q.topic));
    }
    $("se-undo").disabled = history.length === 0;
    $("se-given").textContent = q.topic === "single"
      ? `Aは右へ進む。0〜${q.duration}秒の変化を試そう。`
      : q.topic === "meet"
        ? `${q.gap} m 離れたAとBが、同時に向かい合って進むよ。`
        : `BはAの ${q.gap} m 先にいる。2人は同時に右へ進むよ。`;
  }

  function applyConfig(next) {
    stopPlayback();
    const modeChanged = q.topic !== next.topic;
    q = next;
    tick = 0;
    revealed = false;
    if (modeChanged) buildControls();
    renderConditions();
    renderFrame();
    $("se-caption").textContent = caption();
  }

  function changeConfig(raw) {
    const next = M.config(raw);
    if (JSON.stringify(next) === JSON.stringify(q)) return;
    history.push(q);
    if (history.length > 60) history.shift();
    applyConfig(next);
  }

  function project(value) {
    projecting = value;
    document.body.classList.toggle("se-projecting", value);
    $("se-project").setAttribute("aria-pressed", String(value));
    $("se-project").textContent = value ? "大型表示を 終える" : "大型表示";
    $("se-project").focus();
  }

  for (const topic of M.topics) {
    const button = element("button", {type: "button", "data-value": topic.id, "aria-pressed": "false"}, topic.title);
    button.addEventListener("click", () => changeConfig(M.initial(topic.id)));
    $("se-topics").append(button);
  }
  $("se-example").addEventListener("click", () => {
    const next = M.initial(q.topic);
    if (JSON.stringify(next) === JSON.stringify(q)) {
      revealed = false;
      seek(0);
    } else changeConfig(next);
  });
  $("se-undo").addEventListener("click", () => { if (history.length) applyConfig(history.pop()); });
  $("se-step-back").addEventListener("click", () => seek(tick - 10));
  $("se-step-forward").addEventListener("click", () => seek(tick + 10));
  $("se-reset").addEventListener("click", () => seek(0));
  $("se-time").addEventListener("input", event => seek(Number(event.target.value)));
  $("se-play").addEventListener("click", togglePlayback);
  $("se-reveal").addEventListener("click", () => {
    pause();
    revealed = true;
    renderResult(M.scene(q, tick));
    $("se-hide").focus();
  });
  $("se-hide").addEventListener("click", () => {
    revealed = false;
    renderResult(M.scene(q, tick));
    $("se-reveal").focus();
  });
  $("se-project").addEventListener("click", () => project(!projecting));
  document.addEventListener("keydown", event => { if (event.key === "Escape" && projecting) project(false); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing) pause(); });
  window.addEventListener("pagehide", stopPlayback);
  window.addEventListener("pageshow", () => { renderFrame(); $("se-caption").textContent = caption(); });
  buildControls();
  renderConditions();
  renderFrame();
  $("se-caption").textContent = caption();
})();
