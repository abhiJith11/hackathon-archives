
const COMP = [
  { id: "amplitude", name: "Amplitude", color: "#1E61F0", init: "A" },
  { id: "posthog", name: "PostHog", color: "#F54E00", init: "P" },
  { id: "pendo", name: "Pendo", color: "#E3156A", init: "P" },
  { id: "heap", name: "Heap", color: "#2F2F2F", init: "H" },
];
// Profound, SaaS category, Sep 28 to Oct 2 2026, all 8 engines.
const DAYS = ["Sep 28", "Sep 29", "Sep 30", "Oct 1", "Oct 2"];
const SERIES = {
  Mixpanel: [70.06, 69.99, 71.61, 67.68, 66.67],
  Amplitude: [71.18, 71.75, 69.63, 66.55, 68.20],
  PostHog: [56.07, 53.55, 54.58, 48.88, 50.31],
  Heap: [30.31, 29.17, 30.14, 27.18, 27.79],
  Pendo: [27.42, 27.91, 27.00, 22.93, 20.81],
};
const TOTALS = {
  vis: { label: "Visibility score", fmt: (v) => v.toFixed(1) + "%", better: "high",
    rows: { Amplitude: 69.6, Mixpanel: 69.3, PostHog: 53.0, Heap: 29.1, Pendo: 25.5 } },
  sov: { label: "Share of voice", fmt: (v) => v.toFixed(1) + "%", better: "high",
    rows: { Amplitude: 11.3, Mixpanel: 11.2, PostHog: 8.6, Heap: 4.7, Pendo: 4.2 } },
  pos: { label: "Avg position", fmt: (v) => v.toFixed(2), better: "low",
    rows: { Amplitude: 2.28, Mixpanel: 2.50, PostHog: 3.52, Heap: 4.30, Pendo: 4.46 } },
};
const BRAND_COLOR = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
const colorOf = (n) => n === "Mixpanel" ? BRAND_COLOR() : COMP.find((c) => c.name === n).color;

// Competitor chips
const picked = new Set(COMP.map((c) => c.id));
const chipsEl = document.getElementById("chips");
COMP.forEach((c) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.id = "chip-" + c.id; b.setAttribute("aria-pressed", "true");
  b.innerHTML = `<span class="dot" style="background:${c.color}"></span>${c.name}`;
  b.onclick = () => { picked.has(c.id) ? picked.delete(c.id) : picked.add(c.id); b.setAttribute("aria-pressed", picked.has(c.id)); note(); };
  chipsEl.appendChild(b);
});
const REVIEWS = { amplitude: 48, posthog: 63, pendo: 44, heap: 45 };
const noteEl = document.getElementById("askNote");
function note(msg) {
  if (msg) { noteEl.textContent = msg; return; }
  const n = [...picked].reduce((s, id) => s + REVIEWS[id], 0);
  noteEl.textContent = picked.size ? `${picked.size} competitor${picked.size > 1 ? "s" : ""} selected · ${n} recent G2 reviews on file` : "Pick at least one competitor.";
}
document.getElementById("g2links").addEventListener("input", () => { const L = fromLinks(); if (!L) return note();
  note(L.names.length ? `From your link: ${L.names.concat(L.unknown).join(", ")}` : `From your link: ${L.unknown.join(", ") || "no G2 product found"} · runs as a manual run`); });
document.getElementById("ask").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!picked.size && !fromLinks()) return note("Pick at least one competitor.");
  newReport();
});
document.getElementById("replayBtn").onclick = () => {
  showReport(RUNS.find((r) => r.id === "r3"), true);
};

// Chart
let showAll = false, curMetric = "vis";
// Daily share of voice (%) and average position, Sep 28 to Oct 3 (Profound). Sliced to the days on screen.
const DAILY = {
  sov: { Mixpanel: [11.49, 11.40, 11.36, 11.09, 11.04, 11.65], Amplitude: [11.69, 11.73, 11.04, 10.94, 11.36, 11.43], PostHog: [9.12, 8.82, 8.66, 7.68, 8.23, 9.56], Heap: [4.79, 4.80, 4.71, 4.36, 4.55, 5.33], Pendo: [4.48, 4.68, 4.23, 3.80, 3.48, 4.39] },
  pos: { Mixpanel: [2.41, 2.54, 2.43, 2.54, 2.49, 2.44], Amplitude: [2.23, 2.22, 2.29, 2.37, 2.30, 2.21], PostHog: [3.58, 3.45, 3.53, 3.79, 3.36, 3.57], Heap: [4.14, 4.25, 4.21, 4.60, 4.33, 4.22], Pendo: [4.19, 4.61, 4.58, 4.70, 4.26, 4.44] },
};
const seriesFor = (n) => curMetric === "vis" ? SERIES[n] : DAILY[curMetric][n].slice(0, DAYS.length);
function drawChart() {
  const svg = document.getElementById("chart");
  const W = 640, H = 250, L = 46, R = 16, T = 14, B = 30;
  const names = showAll ? ["Amplitude", "PostHog", "Heap", "Pendo", "Mixpanel"] : ["Mixpanel"];
  const vals = names.flatMap((n) => seriesFor(n));
  let lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 1);
  const pos = curMetric === "pos", unit = pos ? "" : "%";
  const step = curMetric === "vis" ? (showAll ? 10 : 2) : curMetric === "sov" ? (showAll ? 2 : 0.2) : (showAll ? 0.5 : 0.05);
  if (!showAll && curMetric === "vis") { lo = 65; hi = 73; }
  if (curMetric !== "vis") { lo = Math.min(...vals) - step / 2; hi = Math.max(...vals) + step / 2; }
  lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
  const dec = step < 0.1 ? 2 : step < 1 ? 1 : 0;
  const x = (i) => L + (i * (W - L - R)) / (DAYS.length - 1);
  const y = (v) => pos ? T + ((v - lo) * (H - T - B)) / (hi - lo) : T + ((hi - v) * (H - T - B)) / (hi - lo);
  let s = "";
  for (let k = 0, v = lo; v <= hi + 1e-9 && k < 12; k++, v = lo + k * step) s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v.toFixed(dec)}${unit}</text>`;
  DAYS.forEach((d, i) => { s += `<text x="${x(i)}" y="${H - 8}" text-anchor="${i === 0 ? "start" : i === DAYS.length - 1 ? "end" : "middle"}">${d}</text>`; });
  names.forEach((n) => {
    const pts = seriesFor(n).map((v, i) => `${x(i)},${y(v)}`).join(" ");
    const c = colorOf(n), me = n === "Mixpanel";
    if (me) s += `<polygon points="${x(0)},${y(pos ? hi : lo)} ${pts} ${x(DAYS.length - 1)},${y(pos ? hi : lo)}" fill="${c}" fill-opacity="0.12"/>`;
    s += `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${me ? 2.6 : 1.6}" stroke-opacity="${me ? 1 : 0.75}" stroke-linejoin="round"/>`;
    const sr = seriesFor(n), last = sr.length - 1;
    s += `<circle cx="${x(last)}" cy="${y(sr[last])}" r="${me ? 4.5 : 3}" fill="${c}"/>`;
  });
  svg.innerHTML = s;
  const legend = document.getElementById("legend");
  legend.innerHTML = names.slice().reverse().map((n) => `<span><span class="sw" style="background:${colorOf(n)}"></span>${n}${n === "Mixpanel" ? " (you)" : ""}</span>`).join("")
    + `<label class="toggle"><input type="checkbox" id="cmp" ${showAll ? "checked" : ""}> Show competitors</label>`;
  document.getElementById("cmp").onchange = (e) => { showAll = e.target.checked; drawChart(); };
}

// Ranking
function drawRanks(metric) {
  const t = TOTALS[metric];
  const rows = Object.entries(t.rows).sort((a, b) => t.better === "high" ? b[1] - a[1] : a[1] - b[1]);
  const pos = rows.findIndex(([n]) => n === "Mixpanel") + 1;
  document.getElementById("rLabel").textContent = `${t.label} rank`;
  document.getElementById("rankN").textContent = "#" + pos;
  document.getElementById("ranks").innerHTML = rows.map(([n, v], i) => {
    const me = n === "Mixpanel", c = COMP.find((x) => x.name === n);
    return `<li class="${me ? "you" : ""}"><span class="pos">${i + 1}.</span>
      <span class="logo-dot" style="background:${me ? "var(--accent)" : c.color}">${me ? "M" : c.init}</span>
      <span class="name">${n}${me ? '<span class="owned">You</span>' : ""}</span>
      <span class="val">${t.fmt(v)}</span></li>`;
  }).join("");
  const mx = t.rows.Mixpanel;
  document.getElementById("mLabel").textContent = `Mixpanel ${t.label.toLowerCase()}`;
  document.getElementById("mBig").textContent = t.fmt(mx);
  const d = document.getElementById("mDelta");
  if (metric === "vis") {
    const m = SERIES.Mixpanel, ch = m[m.length - 1] - m[0];
    d.hidden = false; d.className = "delta num " + (ch < 0 ? "down" : "up");
    d.textContent = `${ch < 0 ? "down" : "up"} ${Math.abs(ch).toFixed(1)} pts since ${DAYS[0]}, latest day ${m[m.length - 1].toFixed(1)}%`;
  }
  else if (metric === "sov") { const m = DAILY.sov.Mixpanel.slice(0, DAYS.length); d.hidden = false; d.className = "delta num down"; const g = TOTALS.sov.rows.Amplitude - mx; d.textContent = g > 0.05 ? `${g.toFixed(1)} pts behind Amplitude` : "level with Amplitude"; }
  else { d.hidden = false; d.className = "delta num down"; d.textContent = `lower is better · Amplitude ${TOTALS.pos.rows.Amplitude.toFixed(2)}`; }
}
document.querySelectorAll(".tab").forEach((b) => b.onclick = () => {
  document.querySelectorAll(".tab").forEach((x) => x.setAttribute("aria-selected", x === b));
  curMetric = b.dataset.metric; drawRanks(curMetric); drawChart();
});

// Runs, from the Profound REST API for agent Hound on Oct 3, 2026
const RUNS = [
  { id: "r3", started: "Oct 3, 5:25 PM", comps: ["Amplitude", "PostHog", "Pendo", "Heap"], status: "ok", dur: "5m 43s",
    headline: "Session replay is the gap: G2 cited 37 times on “best session replay tools”, Mixpanel in 0% of answers.",
    detail: { kind: "full" } },
  { id: "r2", started: "Oct 3, 12:23 PM", comps: ["Amplitude", "PostHog", "Pendo", "Heap"], status: "fail", dur: "53s",
    headline: "Stopped at step 7: the ranking result did not reach the next step.",
    detail: { kind: "note", text: "Fixed by returning the code step’s result under its output name. The next run succeeded." } },
  { id: "r1", started: "Oct 3, 12:15 PM", comps: ["Amplitude", "PostHog", "Pendo", "Heap"], status: "fail", dur: "4m 46s",
    headline: "All 11 steps ran; the final hand-off missed the quality report.",
    detail: { kind: "note", text: "First full run. Its review showed loose scoring and an unmarked product claim; both fixed before run 3." } },
];
const LAST = {
  themes: [["Steep learning curve and UI complexity", 14], ["Event tagging and taxonomy pain", 11], ["Onboarding, docs and support", 8], ["Pricing and feature gating", 8], ["Performance, slowness and crashes", 7], ["Session replay and recording issues", 6], ["Finding features and past work", 5], ["Experiment and A/B testing limits", 4]],
  // vis = share of AI answers mentioning each product, Sep 5 to Oct 2 (Profound). n = AI answers recorded for the prompt.
  opps: [
    ["Best session replay tools", 37, 0, 41.1, 23, { Amplitude: 15.8, PostHog: 75, Heap: 6.7, Pendo: 0 }],
    ["Debugging UX issues with session replay", 35, 0, 38.9, 24, { Amplitude: 10, PostHog: 91.1, Heap: 3.3, Pendo: 0 }],
    ["Best A/B testing tools for product teams", 25, 16.7, 37.5, 24, { Amplitude: 56.7, PostHog: 86.7, Heap: 0, Pendo: 0 }],
    ["Best session replay tools for mobile apps", 32, 3.3, 34.4, 23, { Amplitude: 32.5, PostHog: 88.3, Heap: 0, Pendo: 0 }],
    ["A/B testing tools with built-in statistical significance", 13, 0, 23.4, 24, { Amplitude: 30, PostHog: 40, Heap: 0, Pendo: 0 }],
    ["Product analytics plus session replay in one tool", 21, 33.3, 15.6, 24, { Amplitude: 86.7, PostHog: 90, Heap: 50, Pendo: 40 }],
  ],
  draft: "I compared the top session replay tools for web and mobile",
  picks: [["PostHog", 3, "Small business · Oil and energy", "Session recordings go missing, so issues can’t be reproduced."], ["Pendo", 1, "Small business · IT services", "Tagging takes heavy manual work and onboarding gives little practical help."], ["Amplitude", 1, "Mid-market · Software", "Rigid charts and awkward cohorts push analysis out to BI tools."], ["PostHog", 1.5, "Small business · Software", "Support threads ran into repeated miscommunication."], ["Heap", 2, "Mid-market · Software", "Missing features and weaker support after the acquisition."]],
};
const ARTICLES = [{"title": "I compared the top session replay tools for web and mobile", "targets": "Best session replay tools \u00b7 debugging UX with session replay \u00b7 session replay for mobile apps", "source": "Profound run, Oct 3 12:25 PM", "md": "# I compared the top session replay tools for web and mobile\n\nSession replay is a technology that reconstructs user sessions from DOM snapshots and event streams, which lets teams to see exactly how users interact with a product, including clicks, scrolls, page transitions, and JavaScript errors in a single view.\n\nSome tools are built for product teams focused on UX and funnels, while others are built for developers debugging production errors. The best tool depends on whether you need UX analysis, low-level debugging, or both.\n\nThis guide groups tools by buyer need, highlights the privacy and operational trade-offs, and gives checklists to evaluate vendors against common pain themes buyers report.\n\n## Quick recommendation summary\n\nFor debugging UX issues prioritize developer-grade observability and session context with console logs, network telemetry, and state capture.  \nFor mobile apps prioritize vendors or products designed for native platforms, with strong masking defaults and clear mobile SDK parity.  \nFor analytics-backed experimentation choose an analytics-first replay integration that lets you jump from a funnel or cohort directly to the sessions behind the metric.\n\n## Where Mixpanel fits\n\n[VERIFY: Mixpanel should be positioned as an analytics-first replay integration that places session context alongside event-based product metrics.]  \n[VERIFY: Mixpanel supports web and mobile environments that include iOS, Android, and React Native.]  \n[VERIFY: The core buyer pain Mixpanel addresses is reducing context-switching by linking replay directly to funnels, cohorts, and event data so product and engineering teams can move from quantitative insight to qualitative session context.]  \n[VERIFY: Items to verify with the Mixpanel team include free tier session replay limits, mobile SDK feature parity with web, element-level masking granularity, AI-assisted session surfacing capabilities, and enterprise compliance certifications.]  \nConsider the above as verification items to ask your Mixpanel contact before buying.\n\n## Tool categories and how they map to buyer needs\n\nDebug-first tools for engineering teams  \nThese tend to be chosen when mean time to resolution matters more than funnel analysis. Expect deep console and network capture, plus richer front-end state. Evaluate for reliability and onboarding effort.\n\nAnalytics-first tools for product and growth teams  \nThese are chosen when you want to move quickly from a metric change to the sessions behind it. The key is tight linking between funnels, cohorts, experiments, and replays.\n\nMobile-first tools for native apps  \nThese prioritize native SDKs, crash and gesture signals, and mobile privacy controls. Mobile-first solutions are often chosen by teams whose primary surface is iOS or Android.\n\nEnterprise AI and impact prioritization tools  \nThese surface sessions by business impact so teams are not watching millions of recordings manually. They are useful at high volume but often come with higher cost and complexity.\n\nSelf-hosted and privacy-first options  \nThese give maximum data residency control at the cost of operational overhead. They are common in regulated industries.\n\nFree, zero-barrier options  \nUseful for proof of concept and low-sensitivity web sites, but assess privacy granularity before using on production with sensitive data.\n\n## Competitor pain themes to evaluate\n\nMany buyers report these recurring issues. Use the checklist questions below to probe vendors.\n\nSteep learning curve and UI complexity  \n- Can my team complete common tasks in under one hour of setup?  \n- Do you provide role-based views so support, product, and engineering see only what they need?  \n- What onboarding, training, and runbooks are included?\n\nEvent taxonomy and instrumentation pain  \n- How does the product handle event naming and deduplication?  \n- Can we reuse existing analytics events to link to replays?  \n- What practices do you recommend to avoid tagging sprawl?\n\nInsufficient onboarding, docs, and support  \n- Provide case examples and a migration plan for our most common use cases.  \n- What SLA and support channels are included at our scale?  \n- Are there training sessions for our product and engineering teams?\n\nPricing and feature gating  \n- How are sessions counted and billed for web versus mobile?  \n- Are key features gated behind higher tiers?  \n- What controls are available to sample or throttle captures to manage cost?\n\nSession replay reliability and performance issues  \n- What percent of sessions are expected to be captured at our expected traffic volume?  \n- How do you surface missing or truncated recordings?  \n- What mobile SDK performance overhead should we expect?\n\nPerformance and UI slowness  \n- How does the tool perform with large datasets and long retention windows?  \n- Is real-time playback available or delayed?  \n- What optimizations exist for large enterprise accounts?\n\nDiscoverability and navigation of work  \n- Can we save and share queries, replay filters, and pinned sessions?  \n- Is there a searchable timeline and tag system for sessions?  \n- How does the UI support repeated investigations?\n\n## How to evaluate tools against privacy and debugging needs\n\nPrivacy checklist questions  \n- Does the SDK support client-side masking and field-level sanitization by default?  \n- Can we configure capture rules to include or exclude pages or element selectors?  \n- How are consent and CMP integrations handled?  \n- What are the data residency and deletion guarantees?  \n- Do you provide HIPAA, GDPR, or CCPA compliance documentation and BAAs if needed?\n\nDebugging checklist questions  \n- Does the tool capture console logs, network requests, and application state aligned to the session timeline?  \n- Can you link a replay to backend traces or APM spans without manual timestamp matching?  \n- How does the tool surface crash logs and native errors for mobile?  \n- Is there a reproducible session export or replay-of-steps feature for engineering?\n\nAnalytics workflow checklist questions  \n- Can you pivot from a funnel step or cohort to only the replays for that segment?  \n- Can replays be filtered by experiment variant or user property?  \n- Are AI summaries or frustration signals available to surface the most relevant sessions?\n\n## Practical next steps\n\nDefine your primary job to be done first. Prioritize privacy controls, required debugging depth, and analytics integration in that order. Run a short proof of concept that validates capture parity across web and mobile, tests masking rules on real flows, and measures the operational cost of session volume. Use the checklists above when talking to vendors so every vendor answers the same questions.\n", "words": 1002, "verify": 4}, {"title": "How A/B testing tools calculate significance, and which ones I would trust", "targets": "Best A/B testing tools for product teams \u00b7 A/B testing tools with built-in statistical significance", "source": "Drafted from the same run\u2019s ranking", "md": "# How A/B testing tools calculate significance, and which ones I would trust\n\nMost product teams do not lack experiment ideas. They lack confidence in the results. A test that looks like a win on Friday turns flat by Monday, the numbers in the export do not match the dashboard, and nobody is sure whether the split was even 50/50. This guide covers what to check before you pick an A/B testing tool.\n\n## Start with the decision you need to make\n\nWrite down the decision each experiment informs, the metric that decides it, and the smallest change worth shipping. Tools differ most in how they handle that last part: sample size, test duration and when to stop.\n\n## What buyers report going wrong\n\n- Results that change depending on where you read them, such as the API, a CSV export or the dashboard.\n- Uneven traffic splits that nobody notices until the test is over.\n- Experiments that live in a separate tool, so the analysis happens offline in spreadsheets.\n- Limited ways to segment results by plan, platform or cohort.\n\n## Checklist questions for any vendor\n\n- How do you calculate significance, and can I see the method?\n- Do you check the traffic split automatically and warn me when it drifts?\n- Can I analyze an experiment by any user property or cohort I already track?\n- Can I add a metric after the test starts without rerunning it?\n- How do you handle peeking, and do you support sequential testing?\n- Do experiment results and product analytics come from the same event data?\n\n## Standalone tool or built into your analytics?\n\nA standalone tool can be the right call for a dedicated experimentation team. For most product teams, running experiments on the same events you already use for funnels and retention removes a whole class of mismatched numbers.\n\n## Where Mixpanel fits\n\n[VERIFY: Mixpanel Experiments reads results from the same event data as Mixpanel's funnels and retention reports.]\n[VERIFY: Mixpanel reports statistical significance and confidence intervals for each experiment metric.]\n[VERIFY: Experiment results in Mixpanel can be broken down by any user property or cohort.]\n\n## Next step\n\nPick one live decision, run it through the checklist above with two vendors, and compare how quickly each gets you to a result your team trusts.\n", "words": 377, "verify": 3}, {"title": "I checked what mobile session replay needs before you buy. My shortlist criteria", "targets": "Best session replay tools for mobile apps \u00b7 session replay that masks sensitive data", "source": "Drafted from the same run\u2019s ranking", "md": "# I checked what mobile session replay needs before you buy. My shortlist criteria\n\nSession replay on mobile is harder than on the web. Native screens, gestures, background states and battery limits all change what a replay tool can capture, and privacy rules apply to every screen that shows personal data. This guide lists what to test before you commit.\n\n## What buyers report going wrong\n\n- Recordings that go missing or never start, with no clear reason.\n- SDKs that use too much memory on long sessions, in some cases crashing the app.\n- Masking that is hard to set up on newer iOS versions or custom components.\n- Replay sold as a paid add-on on top of analytics.\n\n## Capture and reliability\n\n- What share of sessions do you expect to capture at our traffic?\n- How do you show me sessions that were dropped or cut short?\n- What is the memory and battery overhead of the SDK on a long session?\n- Do you support our stack, including SwiftUI, Jetpack Compose, React Native and Flutter?\n\n## Privacy and masking\n\n- Is text and image masking on by default, or do we have to opt in screen by screen?\n- Can we mask by component or view type rather than one field at a time?\n- How do consent settings carry over to the mobile SDK?\n- Where is replay data stored, and how is it deleted on request?\n\n## Connecting replay to product data\n\n- Can I jump from a funnel drop-off straight to the replays behind it?\n- Can I filter replays by app version, device, plan or experiment variant?\n- Are crashes and errors shown on the same timeline as the replay?\n\n## Where Mixpanel fits\n\n[VERIFY: Mixpanel Session Replay is available for iOS and Android apps.]\n[VERIFY: Mixpanel masks text and images in mobile replays by default.]\n[VERIFY: From a Mixpanel funnel or cohort you can open the replays for the users in that step.]\n\n## Next step\n\nRun a one-week proof of concept on your busiest screen. Measure capture rate, SDK overhead and masking coverage before you compare prices.\n", "words": 336, "verify": 3}];
function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function inline(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\[VERIFY:?\s*([^\]]*)\]/g, '<mark>Verify: $1</mark>'); }
function md(src) {
  const out = []; let list = null, table = null;
  const flush = () => { if (list) { out.push("<ul>" + list.join("") + "</ul>"); list = null; } if (table) { out.push("<table>" + table.join("") + "</table>"); table = null; } };
  src.split("\n").forEach((raw) => {
    const l = raw.replace(/\s+$/, "");
    if (/^\|/.test(l)) { if (/^\|[\s|:-]+\|$/.test(l)) return; table = table || []; table.push("<tr>" + l.split("|").slice(1, -1).map((c) => `<td>${inline(c.trim())}</td>`).join("") + "</tr>"); return; }
    if (/^- /.test(l)) { if (table) flush(); list = list || []; list.push(`<li>${inline(l.slice(2))}</li>`); return; }
    flush();
    if (!l) return;
    if (l.startsWith("## ")) out.push(`<h2>${inline(l.slice(3))}</h2>`);
    else if (l.startsWith("# ")) out.push(`<h1 id="rdTitle">${inline(l.slice(2))}</h1>`);
    else out.push(`<p>${inline(l)}</p>`);
  });
  flush(); return out.join("");
}
const approved = new Set();
let current = 0;
function openArticle(i) {
  current = (i + ARTICLES.length) % ARTICLES.length;
  const x = ARTICLES[current];
  document.getElementById("rdBody").innerHTML = md(x.md);
  document.getElementById("rdMeta").textContent = `Article ${current + 1} of ${ARTICLES.length} · ${x.words.toLocaleString()} words · ${x.verify} claims to verify`;
  const ok = approved.has(current), st = document.getElementById("rdStatus"), ab = document.getElementById("rdApprove");
  st.textContent = ok ? "Approved" : "Draft for review"; st.className = "st-pill" + (ok ? " ok" : "");
  ab.textContent = ok ? "Approved" : "Approve draft"; ab.disabled = ok;
  const r = document.getElementById("reader"); r.hidden = false; r.scrollTop = 0;
  document.getElementById("rdClose").focus();
}
document.getElementById("rdClose").onclick = () => { document.getElementById("reader").hidden = true; };
document.getElementById("rdPrev").onclick = () => openArticle(current - 1);
document.getElementById("rdNext").onclick = () => openArticle(current + 1);
document.getElementById("rdApprove").onclick = () => { approved.add(current); openArticle(current); };
document.getElementById("reader").onclick = (e) => { if (e.target.id === "reader") e.currentTarget.hidden = true; };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.getElementById("reader").hidden = true; });
const STATUS = { ok: ["s-ok", "Succeeded"], fail: ["s-fail", "Failed"], run: ["s-run", "Running"] };

function summaryHTML(r) {
  if (r.detail.kind === "note") return `<p class="msg">${r.detail.text}</p>`;
  const gaps = LAST.opps.filter((o) => o[2] === 0).length;
  return `<div class="sum">
    <div class="box"><h3>Key findings</h3>
      <ul class="kf">
        <li>AI answers cite G2 on <b>98</b> tracked prompts; Mixpanel is in under half the answers on <b>16</b>.</li>
        <li><b>${gaps} prompts</b> cite G2 and never mention Mixpanel, all in session replay or A/B testing.</li>
        <li>PostHog is named most on these prompts. Mixpanel is <b>#5 of 7</b> on G2’s most AI-cited page.</li>
      </ul></div>
    <div class="box"><h3>Popular prompts where G2 is cited</h3>
      <table class="mini num"><thead><tr><th>AI prompt</th><th>G2 cited</th><th>Mixpanel in answers</th></tr></thead><tbody>
      ${LAST.opps.map(([p, g, m]) => `<tr class="${m === 0 ? "gap0" : ""}"><td>${p}</td><td>${g}×</td><td>${m === 0 ? '<b class="zero-txt">0%</b> <span class="gap-pill">Not cited</span>' : m + "%"}</td></tr>`).join("")}
      </tbody></table></div>
    <div class="box"><h3>Outputs</h3>
      <div class="outs">
        <div><span class="ov num">3</span><span class="ok">articles drafted</span><span class="od">First-person listicles for the replay and A/B gaps, ready for review</span></div>
        ${((cs) => { const acc = CLAY_ACCTS.filter((a) => !cs.length || cs.some((n) => String(a.comp).toLowerCase().startsWith(n.toLowerCase()))); const ppl = CLAY_PPL.filter((p) => acc.some((a) => a.co === p.co)).length; return `<div><span class="ov num">${ppl}</span><span class="ok">leads to contact</span><span class="od">Contacts Clay found at ${acc.length} lookalike account${acc.length === 1 ? "" : "s"}. Each comes with a draft message.</span></div>`; })((r && r.comps) || [])}
        <div><span class="ov num">3</span><span class="ok">paid social ads</span><span class="od">Ad concepts plus a creative brief, built on Mixpanel’s brand rules</span></div>
      </div></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
      <button type="button" class="pill pill-dark" data-open-run="${r.id}">Open full report ›</button>
      <span class="msg" style="font-size:13px">Full report: competitor coverage, content gap, 3 article drafts, 5 outbound picks.</span>
    </div>
  </div>`;
}
function detailHTML(r) {
  if (r.detail.kind === "note") return `<p class="msg">${r.detail.text}</p>`;
  return `<div class="outx">
    <section class="ox"><div class="ox-h"><span class="sec-n">1</span><div><b>New content to cover the gaps</b><p class="msg">Three articles aimed at the AI prompts where G2 is cited and Mixpanel is missing. Open one for CMS-ready copy.</p></div></div>
      <div class="arts">${ARTICLES.map((x, i) => `<button type="button" class="art art-btn" data-cms="${i}">
        <span class="st-pill ${reviewState.approvedDocs.has(i) ? "ok" : ""}">${reviewState.approvedDocs.has(i) ? "Approved" : "Ready for review"}</span>
        <span class="draft-title">${x.title}</span>
        <span class="msg" style="font-size:13px">Targets: ${x.targets}</span>
        <span class="qchips"><span class="q-n">${x.words.toLocaleString()} words</span><span class="q-verify">${x.verify} claims to verify</span></span>
        <span class="art-go">Open CMS copy ›</span></button>`).join("")}</div></section>
    <section class="ox"><div class="ox-h"><span class="sec-n">2</span><div><b>Outreach plan</b><p class="msg">One sequence per approved contact. Emails and LinkedIn notes come from the message review.</p></div></div>
      ${outreachHTML()}</section>
    <section class="ox"><div class="ox-h"><span class="sec-n">3</span><div><b>Paid creative</b><p class="msg">Built from the ad lines you approved, on Mixpanel's brand rules. Wide 1200×627 or square 1080×1080, depending on headline length.</p></div></div>
      ${creativeHTML()}</section>
  </div>`;
}
function outreachHTML() {
  const list = messageList(), ok = reviewState.ok || {};
  const rows = list.filter((x) => !Object.keys(ok).length || ok[x.p.n]);
  const steps = [["Day 1", "Email", "First email from the message review"], ["Day 2", "LinkedIn", "Connection note, no pitch"], ["Day 5", "Email", "Short reply on the same thread with the matching article"], ["Day 9", "LinkedIn", "Message once connected: one question, no link"]];
  const acc = reviewState.acc || Object.fromEntries(runAccts().map((a) => [a.co, a.conf !== "low"]));
  const found = CLAY_PPL.filter((p) => acc[p.co]).length, nAcc = Object.values(acc).filter(Boolean).length;
  return `<div class="ct-stats"><div><span class="pres-v">${found}</span><span class="msg">contacts identified at ${nAcc} approved accounts</span></div><div><span class="pres-v">${rows.length}</span><span class="msg">contacts selected for outreach</span></div></div>
    <ol class="seq">${steps.map(([d, c, w]) => `<li><b>${d}</b><span class="seq-c">${c}</span><span class="msg">${w}</span></li>`).join("")}</ol>
    <details class="otab-d"><summary>Contacts and subject lines · ${rows.length}</summary><div class="table-scroll"><table class="mini otab"><thead><tr><th>Contact</th><th>Company</th><th>Runs</th><th>Subject</th><th></th></tr></thead><tbody>
    ${rows.map((x, j) => { const ed = (reviewState.edits || {})[x.p.n] || {}; return `<tr><td><b>${x.p.n}</b><br><small class="msg">${noDash(x.p.t)}</small></td><td>${x.p.co}</td><td>${x.a.comp}</td><td>${noDash(ed.subject ?? x.subject)}</td><td><button type="button" class="btn-sm" data-om="${list.indexOf(x)}">View</button></td></tr>`; }).join("")}
    </tbody></table></div></details>
    <div class="push"><span class="msg" style="font-size:13px">${rows.length} contacts${Object.keys(ok).length ? " approved" : ""} · send from:</span>
      ${["HeyReach", "Instantly", "Salesloft", "Outreach"].map((t) => `<button type="button" class="pill pill-light" disabled title="Not set up yet">${t} · not set up</button>`).join("")}
      <button type="button" class="pill pill-dark" id="seqCsv">Download CSV</button></div>`;
}
function adLines() {
  const P = reviewState.picks || {}, C = reviewState.custom || {}, out = [];
  AD_OPTIONS.forEach((a, j) => { const set = P[j] instanceof Set ? [...P[j]] : [];
    const picks = set.map((k) => k === "own" ? (C[j] || "").trim() : a.opts[k]).filter(Boolean);
    (picks.length ? picks : [a.opts[0]]).forEach((line) => out.push({ a, line, approved: picks.length > 0 })); });
  return out;
}
const AD_TARGET = { "Hard to learn or set up": ["Product Managers, Heads of Product", "PostHog and Pendo users", "Small business and mid-market software"],
  "Replay that ties to the numbers": ["Product Managers, Engineering Managers, Product Analysts", "PostHog and Heap users", "Mid-market software and e-commerce"],
  "Experiments you can trust": ["Growth PMs, Heads of Growth, Data leads", "Heap, Pendo and Amplitude users", "Mid-market software"] };
// Photos from the Mixpanel press kit, one per angle. Brand rules: https://brand.mixpanel.com/home
const AD_PHOTO = { "Hard to learn or set up": 6, "Replay that ties to the numbers": 7, "Experiments you can trust": 8 };
const BRAND_SRC = `<span class="ad-src">Logo, colours and type from the <a href="https://brand.mixpanel.com/home" target="_blank" rel="noopener">Mixpanel brand guidelines</a>. Photo from the Mixpanel press kit.</span>`;
// Creatives are built only from the headlines a person approved. Until then the step waits.
function approvedAds() { return reviewState.adsBuilt ? adLines().filter((x) => x.approved) : []; }
// Banner rules: headline at most 3 lines. Up to 40 characters fits the 1200×627 wide banner; longer lines use the 1080×1080 square.
const adFormat = (line) => (line.length <= 40 ? "wide" : "square");
// Font size so the whole headline fits in 3 lines: chars per line ≈ text width / (0.5 × font size), with slack for word wrap.
const adFont = (line) => { const L = Math.max(line.length, 12); return adFormat(line) === "wide" ? Math.min(5.6, 302 / L) : Math.min(8.4, 428 / L); };
function adImg(a, line) {
  return `<div class="ad-img v2 ${adFormat(line)}" role="img" aria-label="Ad: ${line.replace(/"/g, "&quot;")}">
        <img class="ad-ph" src="/hound/app/brand/photo-${AD_PHOTO[a.angle] || 6}.jpg" alt="">
        <img class="ad-ph ad-blur" src="/hound/app/brand/photo-${AD_PHOTO[a.angle] || 6}-blur.jpg" alt="">
        <div class="ad-tint"></div>
        <div class="ad-copy"><img class="ad-logo" src="/hound/app/brand/wordmark-white.svg" alt="Mixpanel"><p class="ad-hl" style="font-size:${adFont(line).toFixed(2)}cqw">${line}</p><span class="ad-cta">See how it works</span></div>
      </div>`;
}
function creativeHTML() {
  const ads = approvedAds();
  if (!ads.length) return `<div class="ad-wait"><span class="st-pill">Waiting on headline selection</span><p class="msg">Creatives are built from the ad lines you approve in "Pick the copy". Pick at least one line per angle and they appear here, each with a brief for the design team.</p></div>`;
  return `<div class="ads">${ads.map(({ a, line }, i) => { const t = AD_TARGET[a.angle] || ["Product leaders", "Competitor users", "Software"];
    return `<article class="ad-card">${adImg(a, line)}
      <div class="ad-brief">
        <span class="st-pill ok">Built from your approved line</span>
        <dl class="kv"><dt>Who</dt><dd>${t[0]}</dd><dt>Angle</dt><dd>${a.angle}</dd><dt>Why</dt><dd>${a.stat} <small class="msg">${a.src}</small></dd></dl>
      </div></article>`; }).join("")}</div>
    <div class="push"><button type="button" class="pill pill-dark" data-brief="all">Open the creative brief for all ${ads.length} creatives ›</button><button type="button" class="pill pill-light" data-figma="all"><svg width="12" height="18" viewBox="0 0 38 57" aria-hidden="true" style="margin-right:2px"><path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>Push to Figma ›</button><span class="msg" style="font-size:13px">One brief for the design team, downloadable as a PDF, or editable frames in Figma.</span></div>`;
}
async function buildCreatives() {
  const el = document.getElementById("st17"), res = el && el.querySelector(".res");
  if (el) { el.classList.remove("done"); el.classList.add("active"); el.querySelector(".ic").textContent = ""; }
  if (res) res.textContent = "Building creatives from your approved headlines…";
  await new Promise((r) => setTimeout(r, reduce ? 0 : 1400));
  reviewState.adsBuilt = true;
  const n = approvedAds().length;
  if (el) { el.classList.remove("active"); el.classList.add("done"); el.querySelector(".ic").textContent = "✓"; }
  if (res) res.textContent = `${n} creative${n === 1 ? "" : "s"} built, each with a brief`;
  const d17 = document.getElementById("ins17");
  if (d17) { d17.innerHTML = insightHTML(17); d17.querySelectorAll("[data-brief]").forEach((b) => b.onclick = (e) => { e.stopPropagation(); briefReview(); }); d17.hidden = false; }
  refreshOutputs();
}
// Figma connector (preview). Figma's REST API can't create designs, so a real push goes through Figma's
// MCP connector or a plugin. This shows exactly what Hound would build and hands over the frame spec.
function figmaSpec(ads) {
  const comps = CUR_RUN && CUR_RUN.comps ? CUR_RUN.comps.join(", ") : "Amplitude, PostHog, Pendo, Heap";
  return { file: "Mixpanel · Paid social", page: `Hound · ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })} · ${comps}`,
    frames: ads.map(({ a, line }, i) => { const wide = adFormat(line) === "wide";
      return { name: `${String(i + 1).padStart(2, "0")} · ${a.angle} · ${wide ? "1200×627" : "1080×1080"}`, width: wide ? 1200 : 1080, height: wide ? 627 : 1080,
        layers: [
          { name: "Background / press kit photo", type: "image", source: `brand/photo-${AD_PHOTO[a.angle] || 6}.jpg`, locked: true },
          { name: "Tint", type: "rectangle", fill: "#1B0B3B", opacity: 0.85, locked: true },
          { name: "Logo / Mixpanel wordmark", type: "component", variant: "white" },
          { name: "Headline", type: "text", text: line, font: "Garnett Medium (DM Sans stand-in)", maxLines: 3 },
          { name: "CTA button", type: "component", text: "See how it works", fill: "#7856FF" },
        ] }; }) };
}
function figmaReview() {
  const ads = approvedAds(); if (!ads.length) return;
  const spec = figmaSpec(ads);
  const rv = document.getElementById("rv"); rv.hidden = false; document.body.classList.add("modal-open");
  document.querySelector(".rv-card").classList.add("wide");
  document.getElementById("rvEyebrow").textContent = "Figma connector · preview";
  document.getElementById("rvTitle").textContent = `Push ${ads.length} creative${ads.length === 1 ? "" : "s"} to Figma`;
  document.getElementById("rvBody").innerHTML = `<div class="rv-how"><b>How it works</b><ul>
      <li>Hound sends the approved headlines and the creative brief.</li>
      <li>Figma's MCP connector builds one frame per creative from Mixpanel's brand components.</li>
      <li>Designers edit the named text layers, then export. Nothing is published from Hound.</li></ul></div>
    <div class="sched-row" style="justify-content:space-between"><span><span class="st-pill">Figma not connected in this demo</span></span>
      <span class="msg" style="font-size:13px">Destination: <b>${spec.file}</b> › page <b>${spec.page}</b></span></div>
    <div class="brief-grid">${ads.map(({ a, line }, i) => { const f = spec.frames[i];
      return `<div class="brief-item">${adImg(a, line)}
        <p class="brief-hl"><b>Frame ${f.name}</b></p>
        <ul class="msg" style="font-size:12px;margin:4px 0 0;padding-left:16px">${f.layers.map((l) => `<li>${l.name}${l.type === "text" ? " · editable text" : l.locked ? " · locked" : " · component"}</li>`).join("")}</ul></div>`; }).join("")}</div>
    <div class="rv-foot"><span class="msg" style="font-size:13px" id="figNote">Connecting needs a Figma account with edit access to the file.</span>
      <span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="pill pill-light" id="figCopy">Copy frame spec</button><button type="button" class="pill pill-dark" id="figConnect">Connect Figma</button></span></div>`;
  document.getElementById("figCopy").onclick = async () => { const n = document.getElementById("figNote");
    try { await navigator.clipboard.writeText(JSON.stringify(spec, null, 2)); n.textContent = "Frame spec copied. Paste it into a Figma MCP or plugin session to build the frames."; }
    catch { n.textContent = "Copy didn't work in this browser. The spec is the frame list shown above."; } };
  document.getElementById("figConnect").onclick = () => { document.getElementById("figNote").textContent = "The Figma connection isn't set up in this demo. Connected, this button builds the frames above in your Figma file."; };
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-figma]"); if (b) { e.stopPropagation(); figmaReview(); } }, true);
function briefReview() {
  const ads = approvedAds(); if (!ads.length) return;
  const rv = document.getElementById("rv"); rv.hidden = false; document.body.classList.add("modal-open");
  document.querySelector(".rv-card").classList.add("wide");
  document.getElementById("rvEyebrow").textContent = "Creative brief · for the design team";
  document.getElementById("rvTitle").textContent = `Mixpanel paid social · ${ads.length} creative${ads.length === 1 ? "" : "s"}`;
  const angles = [...new Set(ads.map((x) => x.a.angle))];
  document.getElementById("rvBody").innerHTML = `<div class="brief-all">
    <dl class="kv brief-kv">
      <dt>Goal</dt><dd>Reach teams frustrated with their current analytics tool, using the pains they raise in G2 reviews.</dd>
      <dt>Audience</dt><dd>${[...new Set(ads.map((x) => (AD_TARGET[x.a.angle] || ["Product leaders"])[0]))].join(" · ")} · LinkedIn matched audience from the Clay accounts</dd>
      <dt>Angles</dt><dd>${angles.join(" · ")}</dd>
      <dt>CTA</dt><dd>See how it works</dd>
      <dt>Visual</dt><dd>Mixpanel press kit photo, blurred and tinted Purple 200 (#1B0B3B) behind the copy. White wordmark top left. One headline, one button, nothing else.</dd>
      <dt>Brand</dt><dd>Core purple #7856FF, DM Sans as a stand-in for Garnett. Mixpanel brand guidelines: brand.mixpanel.com</dd>
      <dt>Copy rules</dt><dd>Headline at most 3 lines. Up to 40 characters uses the wide 1200×627 banner; longer lines use the 1080×1080 square.</dd>
      <dt>Test plan</dt><dd>Run the lines for each angle against each other for 2 weeks and keep the winner.</dd>
    </dl>
    <div class="brief-grid">${ads.map(({ a, line }, i) => `<div class="brief-item">${adImg(a, line)}
      <p class="brief-hl"><b>${i + 1}. ${line}</b></p>
      <p class="msg" style="font-size:13px">${a.angle} · ${adFormat(line) === "wide" ? "1200×627" : "1080×1080"}</p>
      <p class="msg" style="font-size:12px">Why it lands: ${a.stat} (${a.src})</p></div>`).join("")}</div></div>
    <div class="rv-foot"><span class="msg" style="font-size:13px">Download saves the whole brief as a PDF.</span><button type="button" class="pill pill-dark" id="briefPdf">Download PDF</button></div>`;
  document.getElementById("briefPdf").onclick = () => { document.body.classList.add("printing-brief"); setTimeout(() => { window.print(); document.body.classList.remove("printing-brief"); }, 50); };
}
function cmsReview(i) {
  const x = ARTICLES[i], seo = SEO[i];
  const rv = document.getElementById("rv"); rv.hidden = false; document.body.classList.add("modal-open");
  document.querySelector(".rv-card").classList.add("wide");
  document.getElementById("rvEyebrow").textContent = `Ready for CMS · article ${i + 1} of ${ARTICLES.length}`;
  document.getElementById("rvTitle").textContent = x.title;
  const html = mdToHtml(x.md);
  document.getElementById("rvBody").innerHTML = `<div class="doc-grid"><div class="doc-main">
      <div class="ed doc-ed" style="background:var(--surface)">${md(x.md)}</div></div>
    <aside class="doc-side"><div class="seo side">
      <b class="side-h">CMS fields</b>
      <label>Title</label><input readonly value="${x.title.replace(/"/g, "&quot;")}">
      <label>URL slug</label><input readonly value="/blog/${seo.slug}">
      <label>Meta description</label><textarea readonly rows="4">${seo.meta}</textarea>
      <label>Body HTML</label><textarea readonly rows="8" id="cmsHtml" class="ed-html">${html.replace(/</g, "&lt;")}</textarea></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="pill pill-dark" id="cmsCopy">Copy HTML</button><button type="button" class="pill pill-light" disabled title="Not set up yet">Push to CMS · not set up</button></div>
      <p class="msg" style="font-size:12px;margin:0">${x.verify} Verify notes stay in the HTML as [VERIFY: …] until the Mixpanel team confirms them.</p>
    </aside></div>`;
  document.getElementById("cmsCopy").onclick = (e) => { navigator.clipboard?.writeText(html).then(() => { e.target.textContent = "Copied"; }).catch(() => { e.target.textContent = "Select the HTML box to copy"; }); };
}
function wireOutputs() {
  document.querySelectorAll("[data-cms]").forEach((b) => b.onclick = () => cmsReview(+b.dataset.cms));
  document.querySelectorAll("[data-brief]").forEach((b) => b.onclick = (e) => { e.stopPropagation(); briefReview(); });
  document.querySelectorAll("[data-om]").forEach((b) => b.onclick = () => { reviewState.msg = +b.dataset.om; const rv = document.getElementById("rv"); rv.hidden = false; document.body.classList.add("modal-open"); draftsReview(); });
  const c = document.getElementById("seqCsv"); if (c) c.onclick = () => {
    const ok = reviewState.ok || {}, ed = reviewState.edits || {};
    const rows = messageList().filter((x) => !Object.keys(ok).length || ok[x.p.n]).map((x) => { const e = ed[x.p.n] || {};
      return { name: x.p.n, title: noDash(x.p.t), company: x.p.co, domain: x.a.dom, linkedin: x.p.li || "", subject: noDash(e.subject ?? x.subject), email_body: noDash(e.email ?? x.email), linkedin_note: noDash(e.linkedin ?? x.linkedin) }; });
    const cols = Object.keys(rows[0] || { name: "" }), q = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const url = URL.createObjectURL(new Blob([[cols.join(","), ...rows.map((r) => cols.map((k) => q(r[k])).join(","))].join("\n")], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "hound-outreach-sequence.csv" }).click(); };
}
// Every live run is saved in this browser by its Profound run id, so reports survive a refresh.
// Profound keeps the run itself; reopening a report fetches it again. A report link opens it anywhere.

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open-run],[data-remove-run],[data-g2-card]');
 if(!b||e.target.closest('a'))return;
 e.stopPropagation();
 if(b.dataset.openRun)showReport(RUNS.find(x=>x.id===b.dataset.openRun),false);
 else if(b.dataset.removeRun)removeRun(b.dataset.removeRun);
 else toggleG2(Number(b.dataset.g2Card));
},true);
const SAVED_KEY = "hound-demo-v1";
function saveRuns(){
 try {localStorage.setItem(SAVED_KEY,JSON.stringify(RUNS.filter(r=>r.demo&&r.status==='ok'&&r.id!=='r3').slice(0,20).map(r=>({ids:r.ids,started:r.started,id:r.id}))))}catch{}
}
try {
 const rows=JSON.parse(localStorage.getItem(SAVED_KEY)||"[]");
 for(const row of rows.slice(0,20).reverse()){
   if(!/^r[a-z0-9]{4,8}$/.test(row.id)||typeof row.started!=='string'||!Array.isArray(row.ids)) continue;
   const comps=COMP.filter(c=>row.ids.includes(c.id));
   if(comps.length) RUNS.unshift({id:row.id,started:esc(row.started),comps:comps.map(c=>c.name),ids:comps.map(c=>c.id),demo:true,status:"ok",dur:"Replay",headline:"Saved review analysis",detail:{kind:"full"}});
 }
}catch{}
function openFromLink(){}
// Removed reports are remembered in this browser only.
const HIDDEN_RUNS = (() => { try { return new Set(JSON.parse(localStorage.getItem("hound-hidden-runs") || "[]")); } catch (e) { return new Set(); } })();
function removeRun(id) {
  if (["r1","r2","r3"].includes(id)) return;
  HIDDEN_RUNS.add(id); try { localStorage.setItem("hound-hidden-runs", JSON.stringify([...HIDDEN_RUNS])); } catch (e) {}
  const i = RUNS.findIndex((r) => r.id === id); if (i > -1 && RUNS[i].demo) { RUNS.splice(i, 1); saveRuns(); }
  renderRuns();
}
function renderRuns() {
  document.getElementById("runBody").innerHTML = RUNS.filter((r) => !HIDDEN_RUNS.has(r.id)).map((r) => {
    const [cls, label] = STATUS[r.status];
    return `<tr class="row" id="row-${r.id}" tabindex="0" aria-expanded="false" data-id="${r.id}">
      <td class="when num">${r.started}<small>${r.dur === "running" ? "In progress" : r.dur}</small></td>
      <td><div class="comp-list">${r.comps.map((c) => `<span>${c}</span>`).join("")}</div></td>
      <td><span class="status ${cls}">${label}</span></td>
      <td><div class="hl">${r.headline}</div></td>
      <td class="act"><button type="button" class="btn-sm" data-open-run="${r.id}">Open report ›</button> ${r.demo?`<button type="button" class="btn-sm rm-run" data-remove-run="${r.id}">Remove</button>`:""}</td></tr>
      <tr class="detail" id="detail-${r.id}" hidden><td colspan="5">${summaryHTML(r)}</td></tr>`;
  }).join("");
  document.querySelectorAll("tr.row").forEach((tr) => {
    tr.onclick = (e) => { if (e.detail === 2) return; openRun(tr.dataset.id); };
    tr.ondblclick = () => showReport(RUNS.find((r) => r.id === tr.dataset.id), false);
    tr.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRun(tr.dataset.id); } };
  });
}
function openRun(id, forceOpen) {
  const tr = document.getElementById("row-" + id), d = document.getElementById("detail-" + id);
  const open = forceOpen ? true : tr.getAttribute("aria-expanded") !== "true";
  tr.setAttribute("aria-expanded", open); d.hidden = !open;
}

const CLAY_ACCTS = [{"co": "Fablecrest Data", "dom": "fablecrest.example", "comp": "Heap", "conf": "medium", "from": "2.5★ review by a Senior Procut Manager, Mid-Market", "ev": "Heap’s official customer story says Fablecrest Data’s Product Manager and Director of Marketing turned to Heap and describes its automatic tracking of user behavior.", "url": "https://example.com/fictional-customer-story", "pain": "The way we set up Heap with auto capture results in a lot of overhead to sift through many events. I would prefer if we had a specific plan of what we want to capture instead of everything. Also, I don't think it's as enterprise-level as some other analytics tools out there.", "themes": ["data_governance", "enterprise_fit"]}, {"co": "Printmoor", "dom": "printmoor.example", "comp": "Heap", "conf": "low", "from": "2.5★ review by a Web Designer, Small-Business", "ev": "Heap’s customer story says Printmoor has used Heap since 2019 and describes analytics being supplied to Printmoor’s product managers, UX designers, and experience designers.", "url": "https://example.com/fictional-customer-story", "pain": "Some advanced reports can feel complex at first, and there is a learning curve when working with more detailed analyses. Pricing may also be on the higher side for smaller teams or startups. Occasional performance lag is noticeable when working with very large datasets.", "themes": ["learning_curve", "pricing", "performance"]}, {"co": "Parcelwing", "dom": "parcelwing.example", "comp": "Pendo", "conf": "high", "from": "0★ review by a VP Customer Success, Mid-Market", "ev": "Pendo’s official customer story says Parcelwing uses Pendo Guides for support and onboarding, and Pendo Analytics for UX research.", "url": "https://example.com/fictional-customer-story", "pain": "While certain capabilities/functionality may be there, the presentation/interface is old (think Salesforce, even Lightning). Pendo is not simple to set up and configure; dedicated resources are needed to setup/manage. Most importantly, Pendo is not a great solution for a company (e.g. like a Series A) that is rapidly evolving and requires flexibility. Their pricing/licensing model is inflexible and old school. E.g. as of this writing when you go to their pricing page you get a \"request pricing\" button instead actual information. Similarly, when my company wanted to transition off Pendo and ask", "themes": ["pricing", "ux", "setup_complexity", "switching"]}, {"co": "Gridloom", "dom": "gridloom.example", "comp": "PostHog", "conf": "high", "from": "3★ review by a Software Engineer, Small-Business", "ev": "PostHog’s Gridloom customer story says the team used PostHog daily and chose to self-host and manage its own deployment.", "url": "https://example.com/fictional-customer-story", "pain": "The initial setup process was frustrating and overly complex", "themes": ["setup_complexity", "self_hosting"]}, {"co": "Tallymark Labs", "dom": "tallymark.example", "comp": "PostHog", "conf": "medium", "from": "2.5★ review by a founder, Small-Business", "ev": "PostHog’s customer story says Tallymark Labs’s co-founder used PostHog and then invited more of the team to use it.", "url": "https://example.com/fictional-customer-story", "pain": "initial learning process for entire team could be easier", "themes": ["learning_curve"]}, {"co": "Harborline Software", "dom": "harborline.example", "comp": "Pendo", "conf": "medium", "from": "1★ review by a Head of Product, Small-Business", "ev": "Pendo’s customer story says Harborline Software integrated Pendo Feedback to manage feature requests and prioritize its product roadmap.", "url": "https://example.com/fictional-customer-story", "pain": "- There's no way to edit simple things, like poll answers\n- Their feedback feature isn't connected with Pendo; it's an integration into another platform\n- There's no way to import your historical NPS, so you'll lose all your historical data\n- Their in-app \"Resource Center\" is buggy. Our users can't open it when we push new things, resulting in many support tickets\nI guess their support tries to help, but some tickets are just closed because they often end with \"We don't know; please let us know if it happens again\".\n- Their support articles are out of date\n- The EU instance lacks most AI featu", "themes": ["bugs", "support", "data_migration", "eu_data_residency"]}];
const CLAY_PPL = [{"n": "Avery Lindqvist", "t": "Chief Product Officer", "co": "Fablecrest Data", "tier": "Decision maker", "li": ""}, {"n": "Marisol Vance", "t": "Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Tobias Hartwell", "t": "Staff Product Manager — Consumer AI Experience", "co": "Fablecrest Data", "tier": "Champion", "li": ""}, {"n": "Priya Calloway", "t": "Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Dmitri Okonjo", "t": "Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Hana Whitlock", "t": "Director of Product Management", "co": "Fablecrest Data", "tier": "Decision maker", "li": ""}, {"n": "Leandro Pascoe", "t": "Staff Product Manager", "co": "Fablecrest Data", "tier": "Champion", "li": ""}, {"n": "Imogen Varga", "t": "Senior Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Callum Estrada", "t": "Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Noor Fairweather", "t": "Growth Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Soren Achebe", "t": "Head of Product Design", "co": "Parcelwing", "tier": "Other", "li": ""}, {"n": "Lucia Brandt", "t": "Senior Director of Product Marketing", "co": "Fablecrest Data", "tier": "Other", "li": ""}, {"n": "Mateo Kowalczyk", "t": "Senior Technical Product Manager, Integrations & API", "co": "Fablecrest Data", "tier": "Champion", "li": ""}, {"n": "Ingrid Navarro", "t": "RevOps Data Lead (LatAm)", "co": "Parcelwing", "tier": "Data and analytics", "li": ""}, {"n": "Felix Oyelaran", "t": "Lead Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Camila Thornbury", "t": "Staff Product Manager AI/ML", "co": "Fablecrest Data", "tier": "Champion", "li": ""}, {"n": "Rafael Jansen", "t": "Lifecycle Marketing Manager", "co": "Fablecrest Data", "tier": "Other", "li": ""}, {"n": "Anika Sorrell", "t": "Associate Product Manager", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Tariq Mbeki", "t": "Associate Product Manager - Technical", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Elena Castellanos", "t": "Product Manager", "co": "Printmoor", "tier": "Champion", "li": ""}, {"n": "Oscar Lindholm", "t": "Technical Product Owner", "co": "Harborline Software", "tier": "Champion", "li": ""}, {"n": "Beatriz Hollis", "t": "Associate Product Manager • Producto", "co": "Parcelwing", "tier": "Champion", "li": ""}, {"n": "Kenji Ashworth", "t": "Senior Analytics Manager", "co": "Fablecrest Data", "tier": "Data and analytics", "li": ""}, {"n": "Valentina Crewe", "t": "Chief Product Officer", "co": "Parcelwing", "tier": "Decision maker", "li": ""}, {"n": "Gideon Marlowe", "t": "Head of Product", "co": "Parcelwing", "tier": "Decision maker", "li": ""}];
// Clay accounts for the competitors in the current run (all four when no run is open).
function runAccts() {
  const ids = CUR_RUN && CUR_RUN.ids && CUR_RUN.ids.length ? CUR_RUN.ids : COMP.map((c) => c.id);
  const names = COMP.filter((c) => ids.includes(c.id)).map((c) => c.name.toLowerCase());
  return CLAY_ACCTS.filter((a) => names.some((n) => String(a.comp || "").toLowerCase().startsWith(n)));
}
const GROUPS = [
  { name: "1 · Research", desc: "Shared by every workstream", steps: [
    ["Pull complaint themes from recent G2 reviews", "Profound · AI", "Grouping what reviewers complain about", "8 themes from 200 reviews"],
    ["Find where AI cites G2, and which G2 pages", "Profound · data", "Reading G2’s most-cited page and checking citations across 8 AI engines", "98 prompts cite G2 · Mixpanel #5 of 7 on its top page"],
    ["Rank the gaps", "Profound · code", "G2 citations × Mixpanel gap × AI demand", "Top gap: session replay"],
  ]},
  { name: "2 · Content", desc: "Cover the gaps so AI answers mention Mixpanel", steps: [
    ["Build the content brief", "Profound · brief", "Researching top-cited pages for the gap cluster", "Brief ready"],
    ["Draft 3 first-person articles", "Profound · AI", "Writing, marking Mixpanel claims to verify", "3 drafts"],
    ["Quality check", "Profound · code", "Copied review text and claims to verify", "No copied text · claims flagged"],
    ["Review and edit the drafts", "You", "A person edits the copy and approves", "3 drafts waiting for you", true],
  ]},
  { name: "3 · Outbound", desc: "Reach teams feeling the same pain", steps: [
    ["Pick reviews with specific, fixable pain", "Profound · AI", "Targets companies, so the reviewer stays anonymous", "6 pain signals"],
    ["Find lookalike companies in Clay", "Clay", "Industry, size and the competitor they run", "6 companies found"],
    ["Approve the target accounts", "You", "A person ticks the companies worth targeting", "6 accounts waiting for you", true],
    ["Pull contacts at approved accounts", "Clay", "Finding people in Mixpanel buyer roles", "25 contacts found"],
    ["Pick the contacts", "You", "A person keeps the right people and drops the rest", "Contacts waiting for you", true],
    ["Draft messages for picked contacts", "App · Claude", "One email and LinkedIn note per person", "Drafts ready"],
    ["Review and approve messages", "You", "A person checks each message", "Waiting for you", true],
  ]},
  { name: "4 · Paid media", desc: "Ads built on the pain themes", steps: [
    ["Pull core messaging themes", "App · Claude", "From negative competitor G2 reviews", "3 messaging themes"],
    ["Write headline and copy options", "App · Claude", "Several options per angle, on Mixpanel brand rules", "9 copy options"],
    ["Pick the copy", "You", "A person chooses the strongest option per angle", "Waiting for you", true],
    ["Design mockups and creative brief", "App · design", "Runs after you pick the copy", "Waiting on headline selection"],
  ]},
];
const STAGES = GROUPS.flatMap((g) => g.steps);

// Insights shown under each stage card once it finishes. Category counts come from the tagged review set (quality-flagged reviews left out).
const SITE_CITES = [[0, 9, 3], [0, 6, 1], [0, 0, 12], [1, 19, 3], [0, 0, 3], [0, 5, 30]]; // mixpanel.com, posthog.com, amplitude.com per opp row
const G2CARDS = [{"p":"PostHog","u":"https://www.g2.com/products/posthog/reviews","rating":3,"date":"2025-06-12","title":"Useful but flawed","size":"Small-Business (50 or fewer emp.)","ind":"Oil & Energy","like":"I like being able to plug in a user's email and being able to view recordings of their usage in our app.","text":"These recordings are unreliable and go missing constantly. It's not clear whether there's any rhyme or reason for this happening.","ps":null,"src":"G2 invite on behalf of seller","inc":true},{"p":"Pendo","u":"https://www.g2.com/products/pendo-io-pendo/reviews","rating":1,"date":"2026-09-16","title":"Convoluted, combersome, and lots of manual labor","size":"Small-Business (50 or fewer emp.)","ind":"Information Technology and Services","like":"Provides useful tools and analytics. AAA","text":"I know you launched an AI version of tagging, but it still requires manual work, unless the code is contracted in a very specific way. So, tagging is a pain. Plus, there is effort in making user data available for analytics in Pendo. The platform is very mature - it offers lots of features, but this creates a big knowledge gap for someone who's trying to get started or take over an existing site. The webinars are not useful, and the help articles are lacking. So, there's effort required to get up to speed or do something in the platform and do it right.","ps":"It shows me how people are using our product and what they're having a hard time.","src":"In-app","inc":false},{"p":"Amplitude Analytics","u":"https://www.g2.com/products/amplitude-analytics/reviews","rating":1,"date":"2024-12-24","title":"Decent platform for most users but has a learning curve","size":"Mid-Market (51-1000 emp.)","ind":"Computer Software","like":"Amplitude says that it provides a straightforward setup for its all in 1 analytics platform, but in reality, it can be quite difficult. They say that the integration process takes just two hours (that is assuming the data is perfectly organized), but in reality, the process was frustrating and time-consuming. The platform says that the tool will assist us with experiments but mostly it did not deliver good and actionable insights, especially in the product development process. Although yes it offers daily and weekly dashboards, the user experience was not great and the new design and UI were inefficient so we had a tough time making the most of it","text":"The platform restricted us to a rigid set of chart options, making it impossible to explore data freely. For example, if I wanted to visualize user counts based on certain key properties, I was limited to basic donut or bar charts and there was no flexibility to see trends over time, at least in not a way that was helpful. Creating cohorts was another hassle. I had to navigate through multiple screens just to filter specific segments. Customer support is also lacking especially on the starter plans. Overall as per me, Amplitude feels outdated and inefficient for the data needs of small businesses.","ps":"I used Amplitude to track adoption, feature engagement, and subscription retention for some of our key products. Amplitude helped us in analyzing backend events like signups and purchases and product usage. However, the visualization capabilities are lacking. Amplitude can be used for basic tracking but the lack of support from customer service made it challenging when I needed assistance.","src":"Organic","inc":false},{"p":"PostHog","u":"https://www.g2.com/products/posthog/reviews","rating":1.5,"date":"2024-10-23","title":"Been a painful experience getting concerns address","size":"Small-Business (50 or fewer emp.)","ind":"Computer Software","like":"The features of tracking user sessions and replays.","text":"Getting help. This ticket is a thread of miscommunications and painful experience even for a developer like myself.","ps":null,"src":"G2 invite on behalf of seller","inc":true},{"p":"Heap by Contentsquare","u":"https://www.g2.com/products/heap-by-contentsquare/reviews","rating":2,"date":"2024-12-22","title":"Price is what you pay. Value is what you get.","size":"Mid-Market (51-1000 emp.)","ind":"Computer Software","like":"Intuative UI, the new AI tool is really awesome","text":"missing features comparing to competition. horrible support since it was moved to the east (I guess it happened post the contentsquare acqusition)","ps":null,"src":"Organic","inc":false}];
function toggleG2(j) {
  const card = document.getElementById("g2b" + j).closest(".g2c").cloneNode(true);
  card.removeAttribute("onclick"); card.removeAttribute("tabindex"); card.classList.add("g2c-full");
  card.querySelector(".g2c-body").classList.add("open"); card.querySelector(".g2c-body").removeAttribute("id");
  card.querySelector(".g2c-more")?.remove();
  document.querySelector(".rv-card").classList.remove("wide");
  document.getElementById("rvEyebrow").textContent = "G2 review · " + G2CARDS[j].p;
  document.getElementById("rvTitle").textContent = "Full review";
  const body = document.getElementById("rvBody"); body.innerHTML = ""; body.appendChild(card);
  document.getElementById("rv").hidden = false; document.body.classList.add("modal-open");
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !document.getElementById("rv").hidden) closeReview(); });
const COMPLAINTS = {"Amplitude": {"n": 45, "cats": {"Feature gaps": 20, "Pricing": 9, "UI and speed": 23, "Hard to learn or set up": 21, "Data trust": 6, "Support": 5}}, "PostHog": {"n": 63, "cats": {"Feature gaps": 28, "Pricing": 8, "UI and speed": 19, "Hard to learn or set up": 35, "Data trust": 5, "Support": 9}}, "Pendo": {"n": 44, "cats": {"Feature gaps": 22, "Pricing": 9, "UI and speed": 17, "Hard to learn or set up": 24, "Data trust": 4, "Support": 7}}, "Heap": {"n": 44, "cats": {"Feature gaps": 22, "Pricing": 7, "UI and speed": 8, "Hard to learn or set up": 15, "Data trust": 5, "Support": 2}}};
const li = (a) => `<ul class="ins-list">${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
function insightHTML(i) {
  const runComps = CUR_RUN && CUR_RUN.ids ? COMP.filter((c) => CUR_RUN.ids.includes(c.id)).map((c) => c.name) : Object.keys(COMPLAINTS);
  const refNote = false ? `<p class="ins-lead" style="color:var(--mustard)">Reference data from the Oct 3 run. This run's own results are in your Profound tab.</p>` : "";
  const O = CUR_RUN && CUR_RUN.live ? (CUR_RUN.outputs || {}) : null;
  const wait = `<div class="ins-wait" role="status"><span class="ins-spin" aria-hidden="true"></span><div><b>Profound agent finished this step. Building the results…</b><p class="ins-lead" style="margin:2px 0 0">Gathering the findings for ${CUR_RUN && CUR_RUN.comps ? CUR_RUN.comps.join(", ") : "this run"} from Profound. They appear here when the full run completes, usually in a few minutes.</p></div></div>`;
  const esc = (t) => String(t ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const hasComp = (c) => runComps.some((n) => String(c || "").toLowerCase().startsWith(n.toLowerCase()));
  // While Profound works, steps built from the run's own reviews show them right away under the spinner.
  const meanwhile = (k, what) => { const live = CUR_RUN; CUR_RUN = { ...live, live: false }; const pre = insightHTML(k); CUR_RUN = live;
    return wait + `<p class="ins-lead" style="margin-top:14px"><b>While you wait:</b> ${what}</p>` + pre; };
  if (O) {
    if (i === 0) { const th = (O.review_themes && O.review_themes.themes) || []; if (!th.length) return meanwhile(0, `what ${esc(runComps.join(", "))} reviewers complain about in Hound's G2 review set.`);
      return `<p class="ins-lead">Complaint themes Profound found in this run's G2 reviews.</p>` + li(th.map((t) => `<b>${esc(t.theme)}</b> · ${(t.competitors || []).map(esc).join(", ")} · ${(t.review_ids || []).length} reviews<br><span class="msg">${esc(t.summary)}</span>`)); }
    if (i === 1) { const rk = O.opportunity_ranking || {}; if (!O.g2_page_takeaway && !rk.g2_page_ranking) return wait;
      return `<p class="ins-take">${esc(O.g2_page_takeaway || "")}</p>` + (rk.g2_page_ranking ? li(rk.g2_page_ranking.map((x) => `#${x.position} ${esc(x.product)} · ${esc(x.label)}`)) : "") + (rk.top_cluster ? `<p class="ins-lead">Top cluster: ${esc(rk.top_cluster)}</p>` : ""); }
    if (i === 2) { const op = O.opportunities || []; if (!op.length) return wait;
      return li(op.slice(0, 6).map((o, j) => `#${j + 1} ${esc(o.prompt)} · G2 cited ${o.g2_citations}× · Mixpanel ${o.mixpanel_visibility_pct}%<br><span class="msg">${esc(o.why_now || "")}</span>`)); }
    if (i === 3 || i === 4) { const b = i === 3 ? O.content_brief : O.draft_article; if (!b) return wait; return `<p class="ins-lead">${esc(String(b).split("\n").find((l) => l.trim()) || "").replace(/^#+\s*/, "")}</p>`; }
    if (i === 5) { const q = O.quality_report; if (!q) return wait; return li([`${q.word_count} words`, `${(q.copied_phrases || []).length} phrases copied from reviews`, `${q.verify_count} claims flagged Verify`]); }
    if (i === 7) { const c = (O.outbound_candidates && O.outbound_candidates.candidates) || []; if (!c.length) return meanwhile(7, `recent ${esc(runComps.join(", "))} reviews with specific pain, from Hound's G2 review set.`);
      return li(c.map((x) => `${esc(x.competitor)} · ${x.rating}★ · ${esc(x.company_size)}${x.industry ? " · " + esc(x.industry) : ""}<br><span class="msg">${esc(x.pain)}</span>`)); }
    if (i < 8) return wait;
  }
  if (!runComps.length) return `<p class="ins-lead">No saved review set for ${CUR_RUN ? esc(CUR_RUN.comps.join(", ")) : "this product"}. Profound reads its G2 reviews in this run.</p>`;
  if (i === 0) return `<p class="ins-lead">Share of each competitor’s recent G2 reviews that raise the problem.</p><div class="cgrid">${Object.entries(COMPLAINTS).filter(([c]) => runComps.includes(c)).map(([c, d]) => {
    const rows = Object.entries(d.cats).sort((a, b) => b[1] - a[1]);
    return `<div class="cblock"><b>${c}</b> <span class="msg" style="font-size:12px">${d.n} reviews</span>${rows.map(([k, v]) => `<div class="cb"><span>${k}</span><div class="vt"><div class="vf" style="width:${v / d.n * 100}%"></div></div><span class="num">${Math.round(v / d.n * 100)}%</span></div>`).join("")}</div>`; }).join("")}</div>
    <p class="ins-lead" style="margin-top:8px">Biggest problem: ${Object.entries(COMPLAINTS).filter(([c]) => runComps.includes(c)).map(([c, d]) => { const [k, v] = Object.entries(d.cats).sort((a, b) => b[1] - a[1])[0]; return `${c}, ${k.toLowerCase()} (${Math.round(v / d.n * 100)}%)`; }).join(". ")}.</p>`;
  const I = {
    1: `<p class="ins-head">AI cites G2’s roundups far more than its review pages</p>
      ${[["Best-of roundups", 1106], ["Category pages", 64], ["Discussions", 22], ["Review pages", 14], ["Compare pages", 14]].map(([k, v], j) => `<div class="cb wide ${j === 0 ? "top" : ""}"><span>${k}</span><div class="vt"><div class="vf" style="width:${v / 1220 * 100}%"></div></div><span class="num">${Math.round(v / 1220 * 100) || "<1"}%</span></div>`).join("")}
      <p class="ins-take">The lever: Mixpanel is <b>#5 of 7</b> on the most-cited roundup.</p>
      <p class="ins-lead" style="margin:6px 0 0">Share of G2 citations by page type, last 30 days (Profound).</p>`,
    2: li(["#1 Best session replay tools · G2 cited 37× · Mixpanel 0%", "#2 Debugging UX with session replay · 35× · 0%", "#3 Best A/B testing tools for product teams · 25× · 17%"]) + `<div class="table-scroll"><table class="mini gapt num"><thead><tr class="grp-row"><th></th><th colspan="4">Cited as a source</th><th>Named in the answer</th></tr><tr><th>Gap</th><th>G2</th><th>mixpanel.com</th><th>posthog.com</th><th>amplitude.com</th><th>Top product</th></tr></thead><tbody>
      ${LAST.opps.map(([q, g, m, , n, c], j) => { const top2 = Object.entries(c).sort((x, y) => y[1] - x[1]); const [ld, lv] = top2[0]; const [rd, rv] = top2[1]; const d = SITE_CITES[j]; const a1 = Math.round(n * lv / 100), a2 = Math.round(n * rv / 100);
        return `<tr class="${m === 0 ? "gap0" : ""}"><td>${q}</td><td>${g}</td><td class="${d[0] ? "" : "nil"}">${d[0]}</td><td>${d[1]}</td><td>${d[2]}</td><td>${ld} ${a1}${a1 - a2 <= 1 ? ` · ${rd} ${a2}` : ""} of ${n}</td></tr>`; }).join("")}
      </tbody></table></div><p class="ins-lead" style="margin:6px 0 0">Site columns: times AI answers cited that website as a source. Named: answers that mention the product. Profound, Sep 5 to Oct 2.</p>`,
    3: li(["Targets the 3 top session replay prompts", "Format: first-person listicle, like the page AI cites most", "Built by Profound’s content brief builder from the top-cited pages"]),
    4: li(["Session replay tools, tested (1,002 words)", "A/B testing significance (377 words)", "Mobile session replay criteria (336 words)"]),
    5: li(["No 8-word run copied from any review", "10 Mixpanel claims flagged Verify across the 3 drafts"]),
    6: li(["Edit for voice and accuracy", "Confirm or cut every Verify claim with the Mixpanel team", "Approve to publish"]),
    7: `<p class="ins-lead">${((n) => n === 1 ? "The 1 recent G2 review" : `The ${n} recent G2 reviews`)(G2CARDS.filter((c) => hasComp(c.p)).length)} Hound picked, laid out as they appear on G2. Outreach goes to lookalike companies, and the reviewer stays anonymous.</p><div class="g2c-list">${G2CARDS.map((c, j) => { if (!hasComp(c.p)) return "";
      const full = Math.floor(c.rating), half = c.rating % 1 >= 0.5;
      const stars = Array.from({ length: 5 }, (_, k) => `<span class="st ${k < full ? "on" : k === full && half ? "half" : ""}">★</span>`).join("");
      const [y, m, d] = c.date.split("-");
      return `<article class="g2c" tabindex="0" data-g2-card="${j}"><div class="g2c-top"><span class="g2c-av" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M7 36c1-8 7-12 13-12s12 4 13 12Z" fill="#fff"/></svg></span>
          <div class="g2c-who"><b>Verified User <span class="g2c-i">i</span></b>${c.ind ? `<span>in ${c.ind}</span>` : ""}<span>${c.size}</span></div>
          <span class="g2c-date">${+m}/${+d}/${y}</span></div>
        <p class="g2c-title">"${c.title}"</p>
        <div class="g2c-meta"><span class="stars">${stars}</span><span>${c.rating}/5</span></div>
        <div class="g2c-body" id="g2b${j}">
          ${c.like ? `<p class="g2c-q">What do you like best about ${c.p}?</p><p class="g2c-a">${c.like}</p>` : ""}
          <p class="g2c-q">What do you dislike about ${c.p}?</p><p class="g2c-a">${c.text}</p>
          ${c.ps ? `<p class="g2c-q">What problems is ${c.p} solving and how is that benefiting you?</p><p class="g2c-a">${c.ps}</p>` : ""}</div>
        <span class="g2c-more" id="g2m${j}">Show More ⌄</span>
        <div class="g2c-foot"><span>Validated Reviewer</span>${c.inc ? "<span>Incentivized</span>" : ""}${c.src ? `<span>Source: ${c.src}</span>` : ""}<a href="${c.u}" target="_blank" rel="noopener" aria-label="Open on G2">↗</a></div></article>`; }).join("")}</div>`,
    8: li(CLAY_ACCTS.filter((a) => hasComp(a.comp)).map((a) => `${a.co} · runs ${a.comp} · Clay confidence ${a.conf}`)),
    9: li(["Tick yes to target for each company", "Clay's low-confidence picks start unticked"]),
    10: li(Object.entries(CLAY_PPL.filter((p) => CLAY_ACCTS.some((a) => a.co === p.co && hasComp(a.comp))).reduce((m, p) => (m[p.co] = (m[p.co] || 0) + 1, m), {})).map(([c, n]) => `${c}: ${n} contacts`)),
    11: li(["Keep the people in Mixpanel buyer roles", "Drop anyone outside the ICP"]),
    12: li(["One email and one LinkedIn note per picked contact", "Mixpanel claims marked Verify"]),
    13: li(["Check each contact is a real fit", "Edit the opener so it leads with the pain", "Approve to load into the sequence"]),
    14: `<p class="ins-lead">Core messaging themes, taken from negative G2 reviews of ${runComps.join(", ")}.</p>` + li(runComps.filter((c) => COMPLAINTS[c]).map((c) => { const d = COMPLAINTS[c]; const [k, v] = Object.entries(d.cats).sort((x, y) => y[1] - x[1])[0]; return `<b>${k}.</b> Biggest complaint for ${c} (${Math.round(v / d.n * 100)}% of reviews)`; })),
    15: li(["3 headline and body options per angle", "Written on Mixpanel’s brand rules: no competitor names, no feature lists"]),
    16: li(["Pick the strongest option per angle", "Your picks go to design"]),
    17: `<p class="ins-lead">Built from the approved ad lines on Mixpanel's brand rules: real logo, press kit photo, one line of copy and one button. Source: <a href="https://brand.mixpanel.com/home" target="_blank" rel="noopener">brand.mixpanel.com</a>. Full brief in Outputs.</p>` + creativeHTML(),
  };
  return I[i] ? refNote + I[i] : "";
}
function toggleIns(i, el) { const d = document.getElementById("ins" + i); if (i === 17) { d.innerHTML = insightHTML(17); d.querySelectorAll("[data-brief]").forEach((b) => b.onclick = (e) => { e.stopPropagation(); briefReview(); }); } d.hidden = !d.hidden; el.setAttribute("aria-expanded", !d.hidden); if (!d.hidden) fitG2(d); }
function fitG2(root) {
  root.querySelectorAll(".g2c-body:not(.open)").forEach((b) => {
    if (b.scrollHeight <= b.clientHeight + 1) { b.classList.add("fits"); b.closest(".g2c").querySelector(".g2c-more")?.remove(); }
  });
}

// Human review cards. Approvals here are what let a review step count as done.
const SEO = [
  { slug: "session-replay-tools-compared", meta: "I compared the top session replay tools for web and mobile on privacy, debugging depth and analytics, with what held up and what I would pick." },
  { slug: "ab-testing-statistical-significance", meta: "How A/B testing tools calculate significance, what goes wrong, and the checklist I use to pick one a product team can trust." },
  { slug: "mobile-session-replay-checklist", meta: "Mobile session replay is harder than web. The capture, privacy and SDK checks I run before shortlisting a tool." },
];
const AD_OPTIONS = [
  { angle: "Hard to learn or set up", stat: "56% of recent PostHog G2 reviews and 55% of Pendo's say the tool is hard to learn or set up.", src: "G2 reviews, this run",
    opts: ["Your analytics tool shouldn't need a training course.", "If only one person can build the chart, you have a bottleneck.", "Ask a question. Get a chart. Skip the onboarding call."] },
  { angle: "Replay that ties to the numbers", stat: "AI answers to \u201cbest session replay tools\u201d cite G2 37 times and name PostHog in 75% of them. Missing recordings are a repeat G2 complaint.", src: "Profound and G2, this run",
    opts: ["You saw the drop-off. Now watch why it happened.", "A recording you can't find is a bug you can't fix.", "Stop staring at the funnel. Watch the session behind it."] },
  { angle: "Experiments you can trust", stat: "Feature gaps are the top complaint in Heap's recent G2 reviews (50%) and in half of Pendo's. Experiment limits are named among them.", src: "G2 reviews, this run",
    opts: ["Your A/B test won. Would you bet the roadmap on it?", "Ship the winner. Skip the spreadsheet argument.", "Same events, same numbers, from funnel to experiment."] },
];
const reviewState = { approvedDocs: new Set(), mode: "text", doc: 0, tiers: {}, picks: {} };
function prettyHtml(h) {
  return h.replace(/<mark>Verify: ([^<]*)<\/mark>/g, "[VERIFY: $1]")
    .replace(/(<\/(h1|h2|p|ul|table)>)/g, "$1\n")
    .replace(/<ul>/g, "<ul>\n").replace(/<li>/g, "  <li>").replace(/<\/li>/g, "</li>\n")
    .replace(/<tr>/g, "  <tr>").replace(/<\/tr>/g, "</tr>\n").replace(/(<\/h2>\n)/g, "$1").replace(/\n<h2/g, "\n\n<h2").trim();
}
function mdToHtml(src) { return prettyHtml(md(src)); }
const TARGETS = [
  { prompts: [["What are the best session replay tools?", 37, 0], ["What are the best tools for debugging UX issues with session replay?", 35, 0], ["What are the best session replay tools for mobile apps?", 32, 3.3]], kw: ["session replay tools", "session replay for mobile apps", "debugging UX with session replay"] },
  { prompts: [["What are the best A/B testing tools for product teams?", 25, 16.7], ["What are the best A/B testing tools with built-in statistical significance?", 13, 0]], kw: ["a/b testing tools", "statistical significance", "experimentation for product teams"] },
  { prompts: [["What are the best session replay tools for mobile apps?", 32, 3.3], ["What are the best session replay tools that mask sensitive data for privacy compliance?", 11, 0]], kw: ["mobile session replay", "session replay privacy masking", "iOS and Android session replay"] },
];
function openReview(i) {
  const rv = document.getElementById("rv"); rv.hidden = false; document.body.classList.add("modal-open");
  if (i === 6) contentReview(); else if (i === 9) accountReview(); else if (i === 11) pickContacts(); else if (i === 13) draftsReview(); else adReview();
}
function refreshOutputs() { const o = document.getElementById("repOutBody"); if (o && o.innerHTML) { o.innerHTML = detailHTML({ detail: { kind: "full" } }); wireOutputs(); } }
function closeReview() { refreshOutputs(); document.querySelector(".rv-card").classList.remove("wide"); document.getElementById("rv").hidden = true; document.body.classList.remove("modal-open"); }
document.getElementById("rvClose").onclick = closeReview;
document.getElementById("rv").onclick = (e) => { if (e.target.id === "rv") closeReview(); };
function markStep(i, done) {
  const el = document.getElementById("st" + i); if (!el) return;
  if (!done) return;
  el.classList.remove("waiting"); el.classList.add("done"); el.querySelector(".ic").textContent = "✓"; el.querySelector(".res").textContent = "Approved by you";
  const w = el.querySelector(".where"); if (w) { w.textContent = "Approved"; w.classList.add("approved"); }
  reviewState.doneSteps = (reviewState.doneSteps || new Set()).add(i);
  const names = { 6: "drafts", 9: "accounts", 11: "contacts", 13: "messages", 16: "ad copy" }, left = 5 - reviewState.doneSteps.size;
  const pending = [6, 9, 11, 13, 16].filter((k) => !reviewState.doneSteps.has(k)).map((k) => names[k]);
  const sub = document.getElementById("repSub"), sum = document.getElementById("outSum"), st = document.getElementById("repState");
  if (left > 0) {
    if (sub) sub.textContent = `${left} review point${left > 1 ? "s" : ""} still waiting for you: ${pending.join(", ")}.`;
    if (sum) sum.textContent = `New content, outreach plan, paid creative · ${left} review${left > 1 ? "s" : ""} waiting for you`;
  } else {
    if (sub) sub.textContent = "Everything is approved. Drafts, accounts, contacts, messages and ad copy are ready to ship.";
    if (sum) sum.textContent = "New content, outreach plan, paid creative · all approved";
    if (st) st.textContent = "Approved";
  }
}
function contentReview() {
  document.getElementById("rvEyebrow").textContent = "Human review";
  document.getElementById("rvTitle").textContent = "Review and edit the drafts";
  const d = reviewState.doc, x = ARTICLES[d], ok = reviewState.approvedDocs.has(d);
  document.querySelector(".rv-card").classList.add("wide");
  document.getElementById("rvBody").innerHTML = `<div class="doc-grid">
    <div class="doc-main">
      <div class="ed-bar"><div class="rv-tabs">${ARTICLES.map((a, j) => `<button type="button" class="tab" aria-selected="${j === d}" data-doc="${j}">Draft ${j + 1}</button>`).join("")}</div>
        <div class="seg" role="group" aria-label="Editor mode">
          <button type="button" data-mode="text" aria-pressed="${reviewState.mode === "text"}">Text</button><button type="button" data-mode="html" aria-pressed="${reviewState.mode === "html"}">HTML</button></div></div>
      <div class="ed doc-ed" id="edText" contenteditable="true" spellcheck="true" ${reviewState.mode === "html" ? "hidden" : ""}>${md(x.md)}</div>
      <textarea class="ed doc-ed ed-html" id="edHtml" spellcheck="false" ${reviewState.mode === "text" ? "hidden" : ""}>${mdToHtml(x.md).replace(/</g, "&lt;")}</textarea>
      <div class="rv-foot"><span class="msg" id="vcount" style="font-size:13px"></span>
        <button type="button" class="pill pill-dark" id="gtg">Good to Go</button></div>
    </div>
    <aside class="doc-side">
      <div class="rv-how"><b>How these were made</b><ul>
        <li>Brief from Profound’s brief builder, aimed at the 3 session replay and A/B gaps</li>
        <li>First-person listicle, the format of the G2 page AI engines cite most</li>
        <li>Checked: no copied review text; Mixpanel claims marked Verify</li></ul></div>
      <div class="tgt"><div class="tgt-h"><b>Target outcome</b><span class="msg" style="font-size:12px">Get Mixpanel named in these AI answers. Baseline from Profound.</span></div>
        <table class="tgt-t num"><thead><tr><th>Target AI prompt</th><th>G2 cited</th><th>Mixpanel now</th></tr></thead><tbody>
        ${TARGETS[d].prompts.map(([q, g, m]) => `<tr><td>${q}</td><td>${g}×</td><td>${m === 0 ? '<span class="gap-pill">0%</span>' : m + "%"}</td></tr>`).join("")}</tbody></table>
        <div class="kw"><span class="msg" style="font-size:12px">Target keywords</span>${TARGETS[d].kw.map((k, j) => `<span class="${j === 0 ? "kw-p" : ""}">${k}</span>`).join("")}</div></div>
      <div class="seo side">
        <b class="side-h">SEO and AEO · Draft ${d + 1}</b>
        <label for="seoT">SEO title <span class="msg" id="seoTn" style="font-size:12px"></span></label><input id="seoT" value="${x.title.replace(/"/g, "&quot;")}">
        <label for="seoM">Meta description <span class="msg" id="seoMn" style="font-size:12px"></span></label><textarea id="seoM" rows="4">${SEO[d].meta}</textarea>
        <label for="seoS">URL slug</label><input id="seoS" value="/blog/${SEO[d].slug}">
      </div>
      <p class="msg" style="font-size:12px;margin:0">Good to Go approves all 3 drafts as edited and sends them to Outputs.</p>
    </aside></div>`;
  const count = () => { const n = reviewState.mode === "text" ? document.querySelectorAll("#edText mark").length : (document.getElementById("edHtml").value.match(/\[VERIFY/g) || []).length; document.getElementById("vcount").textContent = n ? `${n} claims still to verify` : "No open Verify claims"; };
  const metaN = () => { document.getElementById("seoMn").textContent = `${document.getElementById("seoM").value.length}/160`; document.getElementById("seoTn").textContent = `${document.getElementById("seoT").value.length}/60`; };
  count(); metaN();
  document.getElementById("seoM").oninput = metaN; document.getElementById("seoT").oninput = metaN;
  document.getElementById("edText").oninput = count; document.getElementById("edHtml").oninput = count;
  document.querySelectorAll("[data-doc]").forEach((b) => b.onclick = () => { reviewState.doc = +b.dataset.doc; contentReview(); });
  document.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => {
    const t = document.getElementById("edText"), h = document.getElementById("edHtml");
    if (b.dataset.mode === "html" && reviewState.mode === "text") h.value = prettyHtml(t.innerHTML);
    if (b.dataset.mode === "text" && reviewState.mode === "html") t.innerHTML = h.value.replace(/\[VERIFY:?\s*([^\]]*)\]/g, "<mark>Verify: $1</mark>");
    reviewState.mode = b.dataset.mode; t.hidden = reviewState.mode !== "text"; h.hidden = reviewState.mode !== "html";
    document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.mode === reviewState.mode)); count();
  });
  document.getElementById("gtg").onclick = () => { ARTICLES.forEach((_, j) => reviewState.approvedDocs.add(j)); markStep(6, true); closeReview(); };
}
const ACCTS = [{"c": "PostHog", "seg": "Oil and energy · small business · runs PostHog", "pain": "Session recordings go missing, so issues can’t be reproduced.", "titles": ["Head of Product", "Engineering Manager", "Product Analyst"], "msg": "Missing or unreliable session recordings make debugging slow and uncertain. Mixpanel focuses on dependable session capture plus event-linked timelines to speed root-cause analysis [VERIFY: high-fidelity Session Replay with integrated event context]. Would you be open to a 20-minute demo to see how teams shorten investigation time?"}, {"c": "Pendo", "seg": "IT services · small business · runs Pendo", "pain": "Tagging takes heavy manual work and onboarding gives little practical help.", "titles": ["Product Manager", "Head of Product", "Customer Success Lead"], "msg": "Manual tagging and weak onboarding slow product teams and create technical debt. Mixpanel invests in clearer instrumentation workflows and practical ramp materials to reduce that overhead [VERIFY: automated tagging aids and role-based onboarding resources]. Interested in a walkthrough of how some teams cut tagging time?"}, {"c": "Amplitude", "seg": "Software · mid-market · runs Amplitude", "pain": "Rigid charts and awkward cohorts push analysis out to BI tools.", "titles": ["Director of Product Analytics", "Product Manager", "Head of Data"], "msg": "When tools limit visualization and cohort flexibility, teams end up exporting data to external BI and losing velocity. Mixpanel emphasizes flexible, self-serve analysis and practical cohort tools for product teams [VERIFY: adaptable charting and on-demand cohorting with hands-on support]. Would you like a short call to explore whether this would reduce your reliance on external exports?"}, {"c": "PostHog", "seg": "Software · small business · runs PostHog", "pain": "Support threads ran into repeated miscommunication.", "titles": ["CTO", "Engineering Manager", "Head of Product"], "msg": "Slow or unclear support threads can stall implementations and erode trust. Mixpanel couples contextual in-product guidance with responsive support paths and dedicated onboarding to reduce those friction points [VERIFY: SLA-backed support tiers and expert onboarding]. Can I introduce you to a Solutions Engineer for a brief Q&A?"}, {"c": "Heap", "seg": "Software · mid-market · runs Heap", "pain": "Missing features and weaker support after the acquisition.", "titles": ["VP Product", "Product Analytics Manager", "Head of Growth"], "msg": "Feature gaps and inconsistent support after vendor changes make it hard to keep analytics stable. Mixpanel works to preserve feature continuity and provide proactive customer success during transitions [VERIFY: roadmap alignment and dedicated customer success programs]. Would you be open to reviewing a short checklist we use to evaluate analytics stability during platform changes?"}];
const OPENERS = { "Head of Product": "Your roadmap depends on trusting what users do.", "Engineering Manager": "Your team pays for every hour spent chasing a bug blind.", "Product Analyst": "You end up as the bottleneck when the tooling can’t answer the question.",
  "Product Manager": "You need answers without filing a ticket.", "Customer Success Lead": "Your customers feel it when the product is hard to adopt.", "Director of Product Analytics": "Your team’s time should go to insight.",
  "Head of Data": "Every export to BI is a copy you now have to maintain.", "CTO": "Implementation stalls cost engineering time you can’t get back.", "VP Product": "Product decisions slow down when the analytics stack is in flux.",
  "Product Analytics Manager": "Stable tracking is the base everything else sits on.", "Head of Growth": "Growth experiments need data that does not shift under you." };
function accountReview() {
  document.getElementById("rvEyebrow").textContent = "Human review";
  document.getElementById("rvTitle").textContent = "Approve the target accounts";
  const pk = reviewState.acc = reviewState.acc || Object.fromEntries(runAccts().map((a) => [a.co, a.conf !== "low"]));
  document.getElementById("rvBody").innerHTML = `<div class="rv-how"><b>What Clay found</b><ul><li>One lookalike company per review: same size and industry, publicly runs the competitor</li><li>Tick yes to target. Low-confidence picks start unticked</li></ul></div>
    <table class="acc-t"><thead><tr><th>Target</th><th>Company</th><th>Runs</th><th>From</th><th>Clay confidence</th><th>Evidence</th></tr></thead><tbody>
    ${runAccts().map((a) => `<tr class="${pk[a.co] ? "on" : ""}"><td><input type="checkbox" data-acc="${a.co}" ${pk[a.co] ? "checked" : ""} aria-label="Target ${a.co}"></td><td><b>${a.co}</b><div class="msg" style="font-size:12px">${a.dom}</div></td><td>${a.comp}</td><td class="msg" style="font-size:12px">${a.from}</td><td><span class="conf ${a.conf}">${a.conf}</span></td><td><a href="${a.url}" target="_blank" rel="noopener" title="${a.ev.replace(/"/g, "&quot;")}">Source ↗</a></td></tr>`).join("")}
    </tbody></table>
    <div class="rv-foot"><span class="msg" style="font-size:13px" id="accN"></span><button type="button" class="pill pill-dark" id="gtgA">Good to Go</button></div>`;
  const upd = () => { const n = Object.values(pk).filter(Boolean).length; document.getElementById("accN").textContent = `${n} of ${runAccts().length} accounts to target`; document.getElementById("gtgA").disabled = !n; };
  document.querySelectorAll("[data-acc]").forEach((c) => c.onchange = () => { pk[c.dataset.acc] = c.checked; c.closest("tr").classList.toggle("on", c.checked); upd(); });
  upd(); document.getElementById("gtgA").onclick = () => {
    const n = Object.values(pk).filter(Boolean).length; markStep(9, true);
    const el = document.getElementById("st9"); if (el) el.querySelector(".res").textContent = `${n} accounts approved`;
    closeReview(); pullContacts(pk); };
}
// Pull contacts live from Clay for the approved accounts. If Clay is unreachable (or in the design preview), keep the saved Clay export.
function tierOf(t) { t = (t || "").toLowerCase();
  if (/product marketing|design/.test(t)) return "Other";
  if (/chief product|cpo|\bvp\b|vice president|head of product|director of product|head of growth|director of growth|senior director/.test(t)) return "Decision maker";
  if (/analytic|analyst|\bdata\b|insight/.test(t)) return "Data and analytics";
  if (/product|growth/.test(t)) return "Champion"; return "Other"; }
async function pullContacts(pk) {
  const el = document.getElementById("st10"), res = el && el.querySelector(".res");
  const accts = runAccts().filter((a) => pk[a.co]).map((a) => ({ company: a.co, domain: a.dom }));
  if (el) { el.classList.remove("done"); el.classList.add("active"); }
  if (res) res.textContent = `Loading saved buyer roles at ${accts.length} accounts…`;
  const d = {};
  const live = d.live && Array.isArray(d.people) && d.people.length;
  if (live) {
    const fresh = d.people.map((p) => ({ n: p.name, t: p.title, co: p.company, tier: tierOf(p.title), li: p.linkedin }));
    const cos = new Set(fresh.map((p) => p.co));
    for (let i = CLAY_PPL.length - 1; i >= 0; i--) if (cos.has(CLAY_PPL[i].co)) CLAY_PPL.splice(i, 1);
    CLAY_PPL.push(...fresh); reviewState.ppl = null;
  }
  if (el) { el.classList.remove("active"); el.classList.add("done"); el.querySelector(".ic").textContent = "✓"; }
  const n = CLAY_PPL.filter((p) => pk[p.co]).length;
  if (res) res.textContent = live ? `${n} contacts found live in Clay` : `${n} contacts at approved accounts`;
}
function pickContacts() {
  document.getElementById("rvEyebrow").textContent = "Human review";
  document.getElementById("rvTitle").textContent = "Pick the contacts";
  const acc = reviewState.acc || Object.fromEntries(runAccts().map((a) => [a.co, a.conf !== "low"]));
  const list = CLAY_PPL.filter((p) => acc[p.co]);
  const pk = reviewState.ppl = reviewState.ppl || Object.fromEntries(list.map((p) => [p.n, p.tier !== "Other"]));
  const cos = [...new Set(list.map((p) => p.co))];
  document.getElementById("rvBody").innerHTML = `<div class="rv-how"><b>What Clay found</b><ul><li>${list.length} people in Mixpanel buyer roles at ${cos.length} approved accounts</li><li>Anyone outside the ICP starts unticked. Messages are only written for the people you keep</li></ul></div>
    ${cos.map((c) => { const ps = list.filter((p) => p.co === c); return `<div class="pc-co"><p class="pc-h"><b>${c}</b> <span class="msg">· <span data-cn="${c}"></span> of ${ps.length} contacts picked</span></p><div class="pc-grid">${ps.map((p) => `<label class="pc ${pk[p.n] ? "on" : ""}"><input type="checkbox" data-p="${p.n}" data-co="${c}" ${pk[p.n] ? "checked" : ""}><span><b>${p.n}</b><span class="msg" style="display:block;font-size:12px">${p.t} · ${p.tier}</span></span></label>`).join("")}</div></div>`; }).join("")}
    <div class="rv-foot"><span class="msg" style="font-size:13px" id="pplN"></span><button type="button" class="pill pill-dark" id="gtgP">Good to Go</button></div>`;
  const upd = () => { const n = Object.entries(pk).filter(([k, v]) => v && list.some((p) => p.n === k)).length; document.getElementById("pplN").textContent = `${n} contacts picked`; document.getElementById("gtgP").disabled = !n;
    document.querySelectorAll("[data-cn]").forEach((s) => s.textContent = list.filter((p) => p.co === s.dataset.cn && pk[p.n]).length); return n; };
  document.querySelectorAll("[data-p]").forEach((c) => c.onchange = () => { pk[c.dataset.p] = c.checked; c.closest("label").classList.toggle("on", c.checked); upd(); });
  upd(); document.getElementById("gtgP").onclick = () => {
    const n = upd(); markStep(11, true);
    const el = document.getElementById("st11"); if (el) el.querySelector(".res").textContent = `${n} contacts picked`;
    closeReview(); draftMessages(); };
}
async function draftMessages() {
  const el = document.getElementById("st12"), res = el && el.querySelector(".res");
  const pk = reviewState.ppl || {}, acc = reviewState.acc || {};
  const targets = CLAY_PPL.filter((p) => acc[p.co] && pk[p.n]).map((p) => { const a = CLAY_ACCTS.find((x) => x.co === p.co);
    return { name: p.n, title: p.t, company: p.co, domain: a.dom, competitor: a.comp, pain: a.pain, themes: a.themes, evidence: a.ev }; });
  if (el) { el.classList.remove("done"); el.classList.add("active"); el.querySelector(".ic").textContent = ""; }
  if (res) res.textContent = `Loading ${targets.length} messages…`;
  // Live drafts come from Claude through the app. If that is not reachable (for example in the design preview), the step uses the built-in email for each contact.
  const d = {};
  const live = Array.isArray(d.drafts) && d.drafts.length;
  if (live) reviewState.drafts = d.drafts;
  if (el) { el.classList.remove("active"); el.classList.add("done"); el.querySelector(".ic").textContent = "✓"; }
  if (res) res.textContent = live ? `${d.drafts.length} messages drafted by Claude` : `${targets.length} messages drafted`;
  const m = document.getElementById("st13"); if (m) m.querySelector(".res").textContent = `${live ? d.drafts.length : targets.length} messages waiting for you`;
}
// Per competitor: what Mixpanel leads with (its strength against that pain) and the pain teams report, in plain words.
const PITCH = {
  Heap: { lead: "Mixpanel is built around a tracking plan your team owns, so every event you analyse is one you meant to collect [VERIFY: Lexicon and data governance features]", pain: "autocapture piling up events nobody planned for" },
  Pendo: { lead: "Mixpanel gets product teams answering their own questions without a tagging project first [VERIFY: setup time and self-serve claims]", pain: "tagging that takes heavy manual work" },
  PostHog: { lead: "Mixpanel's session replay sits on the same events as your funnels, so the recording behind a drop-off is one click away [VERIFY: Session Replay and event-linked timelines]", pain: "session recordings going missing when they are needed" },
  Amplitude: { lead: "Mixpanel keeps flexible charts and cohorts in one self-serve place, so analysis stays out of spreadsheets [VERIFY: charting and cohort claims]", pain: "rigid charts that push analysis out to a BI tool" },
};
const noDash = (t) => String(t || "").replace(/\s*[—–]\s*/g, ", ");
function seedSubject(a) { const x = PITCH[a.comp]; return x ? `${a.comp[0].toUpperCase() + a.comp.slice(1)} teams and ${x.pain.split(" ").slice(0, 3).join(" ")}` : "Product analytics for your team"; }
function seedEmail(p, a) {
  const x = PITCH[a.comp] || { lead: "Mixpanel is built for self-serve product analytics", pain: "analytics that slows the team down" };
  return noDash(`Hi ${p.n.split(" ")[0]},

${x.lead}.

We see ${x.pain} come up again and again with ${a.comp} customers on G2, and as ${/^[aeiou]/i.test(p.t) ? "an" : "a"} ${p.t} at ${p.co} it is likely on your radar too.

Would 20 minutes next week be useful to see how other teams made the switch?

Best,
[Your name]
Mixpanel`);
}
function seedNote(p, a) { return `Hi ${p.n.split(" ")[0]}, I work with product teams on analytics and follow how ${a.comp} users approach measurement. Would be glad to connect.`; }
function messageList() {
  const pk = reviewState.ppl, acc = reviewState.acc || Object.fromEntries(runAccts().map((a) => [a.co, a.conf !== "low"]));
  const people = CLAY_PPL.filter((p) => acc[p.co] && (pk ? pk[p.n] : p.tier !== "Other"));
  return people.map((p) => {
    const a = CLAY_ACCTS.find((x) => x.co === p.co), d = (reviewState.drafts || []).find((x) => x.name === p.n);
    return { p, a, live: !!d, subject: noDash(d ? d.subject : seedSubject(a)), email: noDash(d ? d.email : seedEmail(p, a)), linkedin: noDash(d ? d.linkedin : seedNote(p, a)) };
  });
}
function draftsReview() {
  const list = messageList(); if (!list.length) { contactReview(); return; }
  reviewState.msg = Math.min(reviewState.msg || 0, list.length - 1); reviewState.edits = reviewState.edits || {}; reviewState.ok = reviewState.ok || {};
  const k = reviewState.msg, m = list[k], ed = reviewState.edits[m.p.n] || {}, ok = reviewState.ok;
  const nOk = list.filter((x) => ok[x.p.n]).length;
  document.getElementById("rvEyebrow").textContent = `Human review · ${nOk} of ${list.length} approved`;
  document.getElementById("rvTitle").textContent = `Message to ${m.p.n} · ${m.p.co}`;
  document.querySelector(".rv-card").classList.add("wide");
  const body = noDash(ed.email ?? m.email).replace(/</g, "&lt;").replace(/\n/g, "<br>").replace(/\[VERIFY:?\s*([^\]]*)\]/g, "<mark>Verify: $1</mark>");
  const cos = [...new Set(list.map((x) => x.p.co))];
  document.getElementById("rvBody").innerHTML = `<div class="mr">
    <nav class="mr-rail" aria-label="Contacts">${cos.map((c) => `<p class="mr-co">${c}</p>${list.map((x, j) => x.p.co !== c ? "" : `<button type="button" class="mr-item" aria-current="${j === k}" data-msg="${j}"><span class="mr-dot ${ok[x.p.n] ? "on" : ""}" aria-hidden="true"></span><span><b>${x.p.n}</b><small>${noDash(x.p.t)}</small></span></button>`).join("")}`).join("")}</nav>
    <div class="mr-main">
      <div class="msg-hdr"><span><b>To</b> ${m.p.n}, ${noDash(m.p.t)}</span><span><b>From</b> You · Mixpanel</span></div>
      <input id="mSub" class="msg-sub" aria-label="Subject" value="${noDash(ed.subject ?? m.subject).replace(/"/g, "&quot;")}">
      <div class="ed msg-ed" id="mBody" contenteditable="true" spellcheck="true">${body}</div>
      <details class="mr-li"><summary>LinkedIn note <span class="msg" id="mLiN"></span></summary><textarea id="mLi" class="msg-li" rows="3">${noDash(ed.linkedin ?? m.linkedin)}</textarea></details>
    </div>
    <aside class="mr-ctx">
      <div class="ctx-row"><span>Contact</span><p>${m.p.li ? `<a href="${m.p.li}" target="_blank" rel="noopener">${m.p.n} ↗</a>` : m.p.n}<br><small>${noDash(m.p.t)} · ${m.p.tier}</small></p></div>
      <div class="ctx-row"><span>Company</span><p>${m.p.co}<br><small>${m.a.dom} · Clay confidence <span class="conf ${m.a.conf}">${m.a.conf}</span></small></p></div>
      <div class="ctx-row"><span>Current stack</span><p>${m.a.comp}${m.a.url ? ` · <a href="${m.a.url}" target="_blank" rel="noopener">evidence ↗</a>` : ""}</p></div>
      <div class="ctx-row"><span>Key pain</span><p>${(m.a.themes || []).map((t) => `<span class="kw-chip">${t.replace(/_/g, " ")}</span>`).join(" ")}</p></div>
      <div class="ctx-row"><span>Intent</span><p><small>Lookalike of a recent ${m.a.from}.</small></p></div>
      <p class="msg" style="font-size:12px;margin:0">${m.live ? "Written live by Claude." : "Built-in draft."} You send it when you are ready.</p>
    </aside></div>
    <div class="rv-foot mr-foot"><span class="msg" style="font-size:13px" id="mCount"></span>
      <span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="pill pill-light" id="mSkip">Skip</button><button type="button" class="pill pill-light" id="mOk">${ok[m.p.n] ? "Approved ✓" : "Approve and next"}</button><button type="button" class="pill pill-dark" id="gtgM" ${nOk ? "" : "disabled"}>Done · ${nOk} approved</button></span></div>`;
  const save = () => { reviewState.edits[m.p.n] = { subject: document.getElementById("mSub").value, email: document.getElementById("mBody").innerText, linkedin: document.getElementById("mLi").value }; };
  const cnt = () => { const n = document.querySelectorAll("#mBody mark").length; document.getElementById("mCount").textContent = n ? `${n} claim${n > 1 ? "s" : ""} to verify in this email` : "No open Verify claims"; document.getElementById("mLiN").textContent = `${document.getElementById("mLi").value.length}/300`; };
  const go = (j) => { save(); reviewState.msg = (j + list.length) % list.length; draftsReview(); };
  cnt(); ["mSub", "mBody", "mLi"].forEach((id) => document.getElementById(id).oninput = () => { save(); cnt(); });
  document.querySelectorAll("[data-msg]").forEach((b) => b.onclick = () => go(+b.dataset.msg));
  document.getElementById("mSkip").onclick = () => go(k + 1);
  document.getElementById("mOk").onclick = () => { ok[m.p.n] = true; const nx = list.findIndex((x, j) => j > k && !ok[x.p.n]); go(nx === -1 ? k : nx); };
  document.getElementById("gtgM").onclick = () => { save(); markStep(13, true); const el = document.getElementById("st13"); if (el) el.querySelector(".res").textContent = `${list.filter((x) => ok[x.p.n]).length} messages approved`; closeReview(); };
}
function contactReview() {
  document.getElementById("rvEyebrow").textContent = "Human review";
  document.getElementById("rvTitle").textContent = "Review contacts and messages";
  document.querySelector(".rv-card").classList.add("wide");
  reviewState.title = reviewState.title || {}; reviewState.body = reviewState.body || {};
  const j = reviewState.acct || 0, a = ACCTS[j], t = reviewState.title[j] || a.titles[0], pk = LAST.picks[j];
  const mail = reviewState.body[j] || ((OPENERS[t] || "") + " " + a.msg.replace(/\[VERIFY:?\s*([^\]]*)\]/g, "<mark>Verify: $1</mark>"));
  document.getElementById("rvBody").innerHTML = `<div class="ed-bar"><div class="rv-tabs">${ACCTS.map((x, k) => `<button type="button" class="tab" aria-selected="${k === j}" data-ac="${k}">${x.c} · ${x.seg.split(" · ")[0]}${reviewState.tiers[k] ? ` <span class="tier-dot">${reviewState.tiers[k]}</span>` : ""}</button>`).join("")}</div></div>
    <div class="doc-grid">
      <div class="doc-main">
        <div class="mail mail-big"><div class="mail-sub"><b>To:</b> ${t} · Name from Clay<br><b>Subject:</b> ${a.pain.split(/[,.]/)[0]}</div>
          <div contenteditable="true" class="mail-body doc-ed" id="mailEd" spellcheck="true">${mail}</div></div>
        <p class="msg" style="font-size:12px;margin:0">Edit the email directly. Yellow notes are Mixpanel claims to confirm before sending.</p>
      </div>
      <aside class="doc-side">
        <div class="side-card"><b class="side-h">Contact</b>
          <dl class="kv"><dt>Name</dt><dd class="msg">Fills in from Clay</dd>
          <dt>Title</dt><dd><select id="ttl" aria-label="Contact title">${a.titles.map((x) => `<option ${x === t ? "selected" : ""}>${x}</option>`).join("")}</select></dd>
          <dt>Company</dt><dd>${a.seg.split(" · ").slice(0, 2).join(" · ")}</dd></dl></div>
        <div class="side-card"><b class="side-h">Key pain</b><p class="side-p">${a.pain}</p></div>
        <div class="side-card"><b class="side-h">Intent</b><p class="side-p">A ${pk[1]}★ G2 review from a lookalike ${pk[2].split(" · ")[0].toLowerCase()} account raises this pain. Hound targets the company and keeps the reviewer anonymous.</p></div>
        <div class="side-card"><b class="side-h">Current stack</b><p class="side-p">${STACK_NOTE[a.c]}</p></div>
        <div class="side-card"><b class="side-h">Priority</b><div class="seg" role="group" aria-label="Priority">${["P1", "P2", "P3"].map((x) => `<button type="button" data-t="${x}" aria-pressed="${reviewState.tiers[j] === x}">${x}</button>`).join("")}</div></div>
      </aside></div>
    <div class="rv-foot"><span class="msg" style="font-size:13px" id="tierN"></span><button type="button" class="pill pill-dark" id="gtg2">Good to Go</button></div>`;
  const save = () => { reviewState.body[j] = document.getElementById("mailEd").innerHTML; };
  const n = Object.keys(reviewState.tiers).length; document.getElementById("tierN").textContent = `${n} of ${ACCTS.length} accounts prioritised`; document.getElementById("gtg2").disabled = n < ACCTS.length;
  document.querySelectorAll("[data-ac]").forEach((b) => b.onclick = () => { save(); reviewState.acct = +b.dataset.ac; contactReview(); });
  document.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => { save(); reviewState.tiers[j] = b.dataset.t; contactReview(); });
  document.getElementById("ttl").onchange = (e) => { delete reviewState.body[j]; reviewState.title[j] = e.target.value; contactReview(); };
  document.getElementById("gtg2").onclick = () => { save(); markStep(13, true); closeReview(); };
}
function adReview() {
  document.getElementById("rvEyebrow").textContent = "Human review";
  document.getElementById("rvTitle").textContent = "Pick the ad copy";
  document.querySelector(".rv-card").classList.add("wide");
  const P = reviewState.picks, C = reviewState.custom = reviewState.custom || {};
  AD_OPTIONS.forEach((_, j) => { if (!(P[j] instanceof Set)) P[j] = new Set(); });
  const body = document.getElementById("rvBody");
  body.innerHTML = `<div class="rv-how"><b>How these were written</b><ul><li>One angle per core messaging theme from negative competitor reviews</li><li>Hook first, plain words, no competitor names. Each angle shows the stat behind it</li><li>Keep as many lines as you like per angle, or write your own. Your picks go to design</li></ul></div>
    <div class="ad-list">${AD_OPTIONS.map((a, j) => `<section class="ad-angle">
      <div class="ad-head"><span class="sec-n">${j + 1}</span><b>${a.angle}</b></div>
      <p class="ad-stat"><span>Why it lands</span>${a.stat} <em>${a.src}</em></p>
      <div class="ad-opts">${a.opts.map((o, k) => `<label class="ad-opt ${P[j].has(k) ? "on" : ""}"><input type="checkbox" data-a="${j}" data-k="${k}" ${P[j].has(k) ? "checked" : ""}><span>${o}</span></label>`).join("")}
        <label class="ad-opt own ${P[j].has("own") ? "on" : ""}"><input type="checkbox" data-a="${j}" data-k="own" ${P[j].has("own") ? "checked" : ""} aria-label="Use my own line"><input type="text" class="ad-own" data-own="${j}" placeholder="Write your own line" value="${(C[j] || "").replace(/"/g, "&quot;")}"></label></div>
    </section>`).join("")}</div>
    <div class="rv-foot"><span class="msg" style="font-size:13px" id="adN"></span><button type="button" class="pill pill-dark" id="gtg3">Good to Go</button></div>`;
  const upd = () => { const done = AD_OPTIONS.filter((_, j) => [...P[j]].some((k) => k !== "own" || (C[j] || "").trim())).length, n = AD_OPTIONS.reduce((t, _, j) => t + P[j].size, 0);
    document.getElementById("adN").textContent = `${n} line${n === 1 ? "" : "s"} picked · ${done} of ${AD_OPTIONS.length} angles covered`; document.getElementById("gtg3").disabled = done < AD_OPTIONS.length; };
  body.querySelectorAll("input[type=checkbox][data-a]").forEach((c) => c.onchange = () => { const j = +c.dataset.a, k = c.dataset.k === "own" ? "own" : +c.dataset.k;
    c.checked ? P[j].add(k) : P[j].delete(k); c.closest(".ad-opt").classList.toggle("on", c.checked); upd(); });
  body.querySelectorAll("[data-own]").forEach((t) => t.oninput = () => { const j = +t.dataset.own; C[j] = t.value; const box = t.previousElementSibling;
    if (t.value.trim() && !box.checked) { box.checked = true; P[j].add("own"); t.closest(".ad-opt").classList.add("on"); } upd(); });
  upd(); document.getElementById("gtg3").onclick = () => { markStep(16, true); closeReview(); buildCreatives(); };
}
let repToken = 0;
// Golden demo: the Oct 3, 12:25 PM run replayed at about a fifth of its real speed, step by step
// (Profound step times from that run: themes 32s, brief 225s, draft 18s, outbound picks 33s).
const GOLDEN_MS = [9500, 2500, 2000, 14000, 5500, 1500, 700, 9800, 3000, 700, 3000, 700, 4000, 700, 3000, 4000, 700, 700];
// Pause holds the report where it is. Profound cannot pause a run midway, so a live run keeps going there and the page catches up on Resume.
let paused = false;
const holdIfPaused = async (my) => { while (paused && my === repToken) await new Promise((r) => setTimeout(r, 250)); };
function setPause(on, live) {
  paused = on; const b = document.getElementById("pauseBtn"), st = document.getElementById("repState");
  b.textContent = on ? "▶ Resume run" : "❚❚ Pause run";
  document.getElementById("repThink").classList.toggle("live", !on);
  if (on) document.getElementById("repSub").textContent = live ? "Paused. Profound keeps working in the background; Resume catches up." : "Paused. Resume to continue from this step.";
}
document.getElementById("pauseBtn").onclick = (e) => setPause(!paused, e.currentTarget.dataset.live === "1");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function showView(v) {
  document.getElementById("view-home").hidden = v !== "home";
  document.getElementById("view-report").hidden = v !== "report";
  document.getElementById("view-schedule").hidden = v !== "schedule";
  document.getElementById("view-skills").hidden = v !== "skills";
  document.getElementById("view-present").hidden = v !== "present";
  document.body.classList.toggle("presenting", v === "present");
  window.scrollTo(0, 0);
}
// Pasted G2 links decide the competitors. Known products map to their saved reviews; anything else is named from the link.
const G2_SLUGS = { amplitude: "amplitude", "amplitude-analytics": "amplitude", posthog: "posthog", pendo: "pendo", "pendo-io-pendo": "pendo", heap: "heap", "heap-by-contentsquare": "heap" };
function fromLinks() {
  const raw = (document.getElementById("g2links").value || "").trim(); if (!raw) return null;
  const slugs = [...raw.matchAll(/g2\.com\/products\/([a-z0-9-]+)/gi)].map((m) => m[1].toLowerCase());
  if (!slugs.length) {
    const typed = COMP.filter((c) => new RegExp("\\b" + c.name + "\\b", "i").test(raw)).map((c) => c.id);
    return typed.length ? { ids: typed, names: COMP.filter((c) => typed.includes(c.id)).map((c) => c.name), unknown: [] } : null;
  }
  const ids = [...new Set(slugs.map((x) => G2_SLUGS[x]).filter(Boolean))];
  const unknown = slugs.filter((x) => !G2_SLUGS[x]).map((x) => x.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "));
  return { ids, names: COMP.filter((c) => ids.includes(c.id)).map((c) => c.name), unknown };
}
function newReport() {
  const L = fromLinks();
  let ids = [...picked], names = COMP.filter((c) => picked.has(c.id)).map((c) => c.name);
  if (L) { ids = L.ids; names = L.names.length ? L.names.concat(L.unknown) : L.unknown.length ? [`Manual run on ${L.unknown.join(", ")}`] : ["Manual run"]; }
  if ((document.getElementById("g2links").value.trim() && !L) || (L && L.unknown.length)) return note("Only the four listed competitors have saved reviews. Choose one of those for this demo.");
  if (!L && !ids.length) ids = [...picked];
  const d = new Date();
  const r = { id: "r" + (RUNS.length + 1 + Math.random()).toString(36).slice(2, 7), started: d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }),
    comps: names, status: "run", dur: "running", headline: "Analyzing saved reviews…", detail: { kind: "full" }, live: false, demo: true, ids };
  RUNS.unshift(r);
  showReport(r, true);
}
// The result line under each finished step, worked out for this run: its competitors' reviews and Clay
// accounts, and on a live run Profound's own outputs. Falls back to the step's default text.
function stageResult(i) {
  const r = CUR_RUN || {}, ids = r.ids && r.ids.length ? r.ids : COMP.map((c) => c.id);
  const names = COMP.filter((c) => ids.includes(c.id)).map((c) => c.name);
  const has = (c) => names.some((n) => String(c || "").toLowerCase().startsWith(n.toLowerCase()));
  const nRev = ids.reduce((t, id) => t + (REVIEWS[id] || 0), 0), o = r.outputs || {};
  const themes = o.review_themes && o.review_themes.themes, rank = o.opportunity_ranking;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  if (!names.length) return STAGES[i][3];
  switch (i) {
    case 0: return Array.isArray(themes) ? `${plural(themes.length, "theme", "themes")} from ${nRev} reviews of ${names.join(", ")}` : `${nRev} reviews of ${names.join(", ")} grouped into themes`;
    case 1: return rank && rank.prompts_where_g2_is_cited != null ? `${rank.prompts_where_g2_is_cited} prompts cite G2${rank.mixpanel_position_on_g2_page ? ` · Mixpanel #${rank.mixpanel_position_on_g2_page} of ${rank.g2_page_size} on its top page` : ""}` : STAGES[i][3];
    case 2: { const top = rank && Array.isArray(rank.top_opportunities) && rank.top_opportunities[0]; return top && top.prompt ? `Top gap: ${top.prompt}` : STAGES[i][3]; }
    case 7: return plural(Array.isArray(o.outbound_candidates) ? o.outbound_candidates.length : G2CARDS.filter((c) => has(c.p)).length, "pain signal", "pain signals");
    case 8: return `${plural(CLAY_ACCTS.filter((a) => has(a.comp)).length, "company", "companies")} found`;
    case 9: return `${plural(CLAY_ACCTS.filter((a) => has(a.comp)).length, "account", "accounts")} waiting for you`;
    case 10: return `${plural(CLAY_PPL.filter((p) => CLAY_ACCTS.some((a) => a.co === p.co && has(a.comp))).length, "contact", "contacts")} found`;
  }
  return STAGES[i][3];
}
// Profound step (by order, Start and End left out) -> dashboard stage.
const PROFOUND_TO_STAGE = [0, 1, 1, 1, 2, 2, 3, 3, 4, 5, 7];
const PROFOUND_STAGES = new Set(PROFOUND_TO_STAGE);
async function showReport(r, animate) {
  const my = ++repToken; CUR_RUN = r;
  const sb = document.getElementById("shareBtn"); sb.hidden = !r.runId; sb.textContent = "Copy report link";
  sb.onclick = async () => { try { await navigator.clipboard.writeText(runLink(r)); sb.textContent = "Link copied"; } catch (e) { prompt("Copy this link", runLink(r)); } };
  if (animate) { delete reviewState.acc; delete reviewState.ppl; delete reviewState.drafts; }
  showView("report");
  paused = false; const pb = document.getElementById("pauseBtn"); pb.hidden = !animate; pb.dataset.live = r.live ? "1" : ""; pb.textContent = "❚❚ Pause run";
  document.getElementById("repEyebrow").textContent = `Report · ${r.started}${r.live ? " · live in Profound" : animate && r.id === "r3" ? " · demo run on real data" : " · saved demo data"}`;
  document.getElementById("repTitle").textContent = r.comps.length === 1 && /^Manual run/.test(r.comps[0]) ? r.comps[0] : `${r.comps.join(", ")} vs Mixpanel`;
  document.getElementById("repSub").textContent = "Replaying saved research and example drafts.";
  const list = document.getElementById("stages");
  let k = 0;
  list.innerHTML = GROUPS.map((g) => `<li class="grp"><div class="grp-h"><b>${g.name}</b><span>${g.desc}</span></div><ol class="grp-steps">${g.steps.map(([t, w, doing, , human]) => { const i = k++;
    return `<li class="stage ${human ? "human" : ""}" id="st${i}"><span class="ic"></span><div style="min-width:0"><div class="t">${t}</div><div class="w">${doing}</div><div class="res" hidden></div></div>
      <span class="where-col"><span class="where ${human ? "you" : ""}">${human ? "Human review" : w}</span></span>
      <div class="ins" id="ins${i}" hidden>${insightHTML(i)}</div></li>`; }).join("")}</ol></li>`).join("");
  const out = document.getElementById("repOut"); out.hidden = true;
  document.getElementById("inSum").textContent = `${r.comps.join(", ")} · ${r.comps.reduce((t, c) => t + (REVIEWS[COMP.find((x) => x.name === c)?.id] || 0), 0)} recent G2 reviews`;
  document.getElementById("secSteps").open = true; document.getElementById("secOut").open = false;
  document.getElementById("outSum").textContent = "Fills in when the steps finish"; document.getElementById("outN").textContent = "3"; document.getElementById("outN").classList.remove("ok");
  const pct = document.getElementById("repPct"), state = document.getElementById("repState"), fill = document.getElementById("pfill");
  if (r.status === "fail" || (r.status === "run" && !r.demo && !r.live)) {
    pct.textContent = r.status === "fail" ? "Failed" : "Running"; state.textContent = r.headline; fill.style.width = "0";
    document.getElementById("repSub").textContent = r.detail.text || r.headline; return;
  }
  const setStage = (i, mode, what) => {
    const el = document.getElementById("st" + i); if (!el || el.classList.contains("done") || el.classList.contains("waiting")) return;
    if (mode === "active") { el.classList.add("active"); state.textContent = STAGES[i][0]; document.getElementById("repSub").textContent = (what || STAGES[i][2]) + "…"; document.getElementById("repThink").classList.add("live"); return; }
    el.classList.remove("active"); el.classList.add(STAGES[i][4] ? "waiting" : "done"); el.querySelector(".ic").textContent = STAGES[i][4] ? "!" : "✓";
    const res = el.querySelector(".res"); res.hidden = false; res.textContent = stageResult(i); if (STAGES[i][4]) { el.classList.add("clickable"); el.tabIndex = 0; el.onclick = () => openReview(i); el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openReview(i); } }; }
    else if (insightHTML(i)) { el.classList.add("clickable"); el.tabIndex = 0; el.setAttribute("aria-expanded", "false");
      el.onclick = (e) => { if (e.target.closest(".ins")) return; toggleIns(i, el); };
      el.onkeydown = (e) => { if ((e.key === "Enter" || e.key === " ") && !e.target.closest(".ins")) { e.preventDefault(); toggleIns(i, el); } }; }
    const n = document.querySelectorAll(".stage.done, .stage.waiting").length, p = Math.round((n / STAGES.length) * 100); pct.textContent = p + "%"; fill.style.width = p + "%";
  };
  const wrapUp = () => {
    document.getElementById("pauseBtn").hidden = true;
    state.textContent = "Ready for review"; document.getElementById("repThink").classList.remove("live"); document.getElementById("repSub").textContent = "Hound finished its work. 5 review points are waiting for you: drafts, accounts, contacts, messages and ad copy.";
    r.status = "ok"; if (!r.live) { if(r.demo) r.dur = "Replay"; r.headline = RUNS.find((x) => x.id === "r3").headline; } else r.headline = r.headline && r.headline !== "Analyzing saved reviews…" && r.headline !== "Loading from Profound…" ? r.headline : "Live run finished in Profound";
    document.getElementById("repOutBody").innerHTML = detailHTML({ detail: { kind: "full" } }); wireOutputs(); saveRuns();
    out.hidden = false; document.getElementById("secOut").open = true;
    document.getElementById("outSum").textContent = "New content, outreach plan, paid creative · 5 reviews waiting for you";
    const n = document.getElementById("outN"); n.textContent = "✓"; n.classList.add("ok");
  };

  for (let i = 0; i < STAGES.length; i++) {
    await holdIfPaused(my);
    if (my !== repToken) return;
    setStage(i, "active");
    if (animate && !reduce) await new Promise((res) => setTimeout(res, r.id === "r3" ? Math.min(GOLDEN_MS[i],750) : 240));
    if (my !== repToken) return;
    setStage(i, "done");
  }
  wrapUp();
}

// Schedules page
const SCHEDULES = COMP.map((c) => ({ comps: [c.name], freq: "Daily", day: "Monday", time: "9:00 AM", on: true }));
const sPicked = new Set(["amplitude"]);
const sChips = document.getElementById("sChips");
COMP.forEach((c) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.id = "schip-" + c.id; b.setAttribute("aria-pressed", sPicked.has(c.id));
  b.innerHTML = `<span class="dot" style="background:${c.color}"></span>${c.name}`;
  b.onclick = () => { sPicked.has(c.id) ? sPicked.delete(c.id) : sPicked.add(c.id); b.setAttribute("aria-pressed", sPicked.has(c.id)); };
  sChips.appendChild(b);
});
document.getElementById("sFreq").onchange = (e) => { const w = e.target.value === "Weekly"; document.getElementById("sDay").hidden = !w; document.getElementById("sDayL").hidden = !w; };
function nextRun(x) {
  if (x.freq === "Daily") return `Tomorrow, ${x.time}`;
  return `${x.day}, ${x.time}`;
}
function renderSchedules() {
  document.getElementById("schedBody").innerHTML = SCHEDULES.map((x, i) => `<tr>
    <td><div class="comp-list">${x.comps.map((c) => `<span>${c}</span>`).join("")}</div></td>
    <td>${x.freq === "Daily" ? "Every day" : "Every " + x.day} at ${x.time}</td>
    <td class="num">${x.on ? nextRun(x) : "Paused"}</td>
    <td><input type="checkbox" class="switch" id="sw${i}" aria-label="Schedule on" ${x.on ? "checked" : ""} data-i="${i}"></td>
    <td class="act"><button type="button" class="btn-sm" data-rm="${i}">Remove</button></td></tr>`).join("");
  document.querySelectorAll("#schedBody .switch").forEach((el) => el.onchange = () => { SCHEDULES[+el.dataset.i].on = el.checked; renderSchedules(); });
  document.querySelectorAll("#schedBody [data-rm]").forEach((el) => el.onclick = () => { SCHEDULES.splice(+el.dataset.rm, 1); renderSchedules(); });
}
document.getElementById("sSave").onclick = () => {
  const n = document.getElementById("sNote");
  if (!sPicked.size) { n.textContent = "Pick at least one competitor."; return; }
  SCHEDULES.unshift({ freq: document.getElementById("sFreq").value, day: document.getElementById("sDay").value, time: document.getElementById("sTime").value, comps: COMP.filter((c) => sPicked.has(c.id)).map((c) => c.name), on: true });
  renderSchedules(); n.textContent = "Schedule added. In the app each run starts Hound in Profound and files a new report.";
};
document.getElementById("navSched").onclick = () => { repToken++; showView("schedule"); };
document.querySelectorAll("[data-home]").forEach((b) => b.onclick = () => { repToken++; showView("home"); renderRuns(); });
document.getElementById("navNew").onclick = () => { repToken++; showView("home"); };
renderSchedules();

// The newer Profound pull (adds Oct 3), applied when Refresh is pressed.
const LATEST = {
  day: "Oct 3", add: { Mixpanel: 72.33, Amplitude: 71.19, PostHog: 59.32, Heap: 33.78, Pendo: 27.71 },
  vis: { Amplitude: 69.9, Mixpanel: 69.8, PostHog: 54.1, Heap: 29.9, Pendo: 25.9 },
  sov: { Amplitude: 11.3, Mixpanel: 11.3, PostHog: 8.7, Heap: 4.8, Pendo: 4.3 },
  pos: { Amplitude: 2.27, Mixpanel: 2.49, PostHog: 3.53, Heap: 4.28, Pendo: 4.46 },
};
let refreshed = false;
document.getElementById("refreshBtn").onclick = async (e) => {
  const b = e.currentTarget, n = document.getElementById("refreshNote");
  b.disabled = true; b.textContent = "↻ Refreshing…";
  await new Promise((r) => setTimeout(r, reduce ? 0 : 1200));
  if (!refreshed) {
    refreshed = true;
    DAYS.push(LATEST.day);
    Object.keys(SERIES).forEach((n) => SERIES[n].push(LATEST.add[n]));
    ["vis", "sov", "pos"].forEach((m) => { TOTALS[m].rows = LATEST[m]; });
  }
  drawChart(); drawRanks(document.querySelector('.tab[aria-selected="true"]').dataset.metric);
  b.disabled = false; b.textContent = "↻ Refresh";
  n.innerHTML = "Profound · <b>Sep 28 to Oct 3</b> · pulled just now";
};


// Skills: seeded from Mixpanel's public brand rules and the conventions Hound already uses.
const SKILLS = [{"group": "Writing", "name": "Mixpanel voice", "used": ["Content drafts", "Outbound messages", "Ad copy"], "body": "# Mixpanel voice\n## Purpose\nMake everything Hound writes sound like Mixpanel talking to builders: honest, encouraging and plain.\n## When it runs\nEvery writing step: article drafts, outbound emails and ad copy.\n## Rules\n- Speak to builders: people who create and lead change through products and teams.\n- Lead with the outcome for the person, never a list of features.\n- Plain words. Lower the barrier to analysis; nothing intimidating.\n- Short sentences. One idea per sentence.\n- No em dashes, no exclamation marks.\n- No filler: \"quick\", \"just checking in\", \"following up\", \"worth noting\".\n## Do\n- \"See the session behind the drop-off.\"\n- \"Answers your whole team can trust.\"\n## Don't\n- \"Our industry-leading, AI-powered platform delivers best-in-class insights!\"\n- \"Just checking in to see if you had a chance to look.\"\n## Quality checks\n- Read it aloud. If it sounds like a vendor, rewrite it as a colleague.\n- Count the claims. Each one is either sourced or marked Verify."}, {"group": "Writing", "name": "First-person listicle", "used": ["Content drafts"], "body": "# First-person listicle\n## Purpose\nMatch the format AI engines cite most in this category. The top-cited G2 page is a first-person review (\"My Review\", 879 citations).\n## When it runs\nContent brief and article drafts.\n## Inputs\n- The target AI prompts for the gap cluster\n- Buyer pain themes from recent G2 reviews\n- The content brief from Profound\n## Structure\n1. Title as a tested review: \"I compared …. Here is what I found.\"\n2. Two-sentence answer block an AI engine can quote directly.\n3. What I tested and how (criteria, not product claims).\n4. One section per buyer pain, each with a checklist of vendor questions.\n5. Where Mixpanel fits (reusable block).\n6. Next step (reusable block).\n## Rules\n- First person, opinionated, specific.\n- Every first-person claim must reflect real hands-on testing before publishing.\n- 700 to 1,000 words. H2 for each section.\n## Output format\nMarkdown, plus SEO title (under 60 characters), meta description (under 160) and URL slug."}, {"group": "Writing", "name": "Claims and sources", "used": ["Content drafts", "Quality check", "Ad copy"], "body": "# Claims and sources\n## Purpose\nKeep every draft accurate and safe to publish.\n## When it runs\nEvery writing step, then the automatic quality check.\n## Rules\n- Wrap any Mixpanel feature, price, customer or result as **[VERIFY: claim]** until the Mixpanel team confirms it.\n- Reviews are market intelligence, never copy. No run of 8 words may match a review.\n- Do not quote reviewers or imply we read a specific person's review.\n- Describe competitors only through buyer pain, never by insult or unverified feature claims.\n## Quality checks (automatic)\n| Check | Pass condition |\n|---|---|\n| Copied text | No 8-word match with any review |\n| Verify claims | Counted and listed for the reviewer |\n| Word count | Within the format's range |\n## Escalate to a person\n- Any claim about pricing or a named customer\n- Any comparison that names a competitor in a headline"}, {"group": "Design", "name": "Brand and ad design", "used": ["Ad copy", "Design mockups"], "body": "# Brand and ad design\n## Purpose\nKeep every ad and mockup recognisably Mixpanel.\n## When it runs\nAd angles, copy options and design mockups.\n## Color\n| Share | Colors |\n|---|---|\n| About 40% | Core purples: #7856FF, #1B0B3B |\n| About 40% | Neutrals: #FBF9F9, #F5F2F2, #EAE7E7 |\n| About 20% | Secondary: lava #FF7557, mint #80E1D9, mustard #F8BC3B |\nWhen in doubt, use purple, black or white.\n## Logo\n- Only black, white or core purple. No gradients or strokes.\n- Clear space equals the height of the X. Minimum 24px on screen.\n## Graphic language\nDotted lines and dots that give form to event data; a journey on a map with the X marking arrival.\n## Type\nHeadlines in Garnett Medium, 120% line height, -2% letter spacing. Long-form in Arizona Text.\n## Ad layout\n- Official wordmark from the press kit, top left, white on dark\n- One headline, 8 words max. One button. Nothing else on the image\n- Press kit photo, blurred and tinted Purple 200 behind the copy\n## Don't\n- Two low-contrast colors together\n- Gradients near the logo\n- Feature-list ads\n## Source\nMixpanel brand guidelines: https://brand.mixpanel.com/home"}, {"group": "Design", "name": "Creative brief template", "used": ["Design mockups"], "body": "# Creative brief template\n## Purpose\nHand design everything it needs in one page once copy is picked.\n## When it runs\nAfter a person picks the ad copy.\n## Template\n- **Audience:** titles, company size, the competitor they run\n- **Pain point:** one sentence from the review theme\n- **Angle:** the chosen ad angle\n- **Headline:** 8 words max\n- **Body:** 22 words max\n- **CTA:** 2 to 4 words\n- **Format and placement:** LinkedIn single image 1200×627, plus 1080×1080\n- **Visual direction:** brand colors and graphic language from the Brand skill\n- **Claims to verify:** any Verify notes carried from the copy\n## Output\nA brief plus one mockup per picked option."}, {"group": "Sales", "name": "Outbound rules", "used": ["Outbound picks", "Outbound messages"], "body": "# Outbound rules\n## Purpose\nTurn competitor pain into respectful, relevant first emails.\n## When it runs\nOutbound picks, Clay searches and message drafting.\n## Rules\n- Company level only. Never identify, name or guess an individual reviewer.\n- Target lookalike accounts: same industry, size and competitor.\n- Name the pain, never the review.\n- Under 90 words. Peer tone. One clear question at the end.\n- A person approves every message. Nothing sends automatically.\n## Email structure\n1. Opener tuned to the contact's title\n2. The pain in one sentence\n3. How Mixpanel approaches it, with claims marked Verify\n4. One question\n## Don't\n- \"I saw your review on G2…\"\n- More than one call to action"}, {"group": "Sales", "name": "Lead tiers", "used": ["Prioritise P1, P2, P3"], "body": "# Lead tiers\n## Purpose\nSpend outreach time where the fit is strongest.\n## Tiers\n| Tier | Rule | Cadence |\n|---|---|---|\n| P1 | Role and pain both match, account runs the competitor now | Personal email, same week |\n| P2 | Role matches, pain is likely | Seed email, next batch |\n| P3 | Same segment, weaker signal | Nurture only |\n## Signals that raise a tier\n- Recent review (last 12 months)\n- Pain matches a gap where Mixpanel content exists\n- Mid-market or enterprise size"}, {"group": "Reusable blocks", "name": "Where Mixpanel fits", "used": ["Content drafts"], "body": "# Where Mixpanel fits\n## Use\nNear the end of every article, after the buyer checklist.\n## Block\n```\n## Where Mixpanel fits\n[VERIFY: one line per capability that answers this article's pain]\nAsk the Mixpanel team about: [the two questions a buyer should confirm]\n```\n## Rules\n- Three lines maximum.\n- Every capability line stays marked Verify until confirmed."}, {"group": "Reusable blocks", "name": "Vendor checklist", "used": ["Content drafts"], "body": "# Vendor checklist\n## Use\nOne per buyer pain section in an article.\n## Block\n```\n### [Pain in the buyer's words]\n- [Question a buyer can ask any vendor]\n- [Question about measuring it]\n- [Question about cost or effort]\n```\n## Rules\n- Three questions per pain. Vendor-neutral.\n- No Verify markers needed here."}, {"group": "Reusable blocks", "name": "Next step closer", "used": ["Content drafts", "Outbound messages"], "body": "# Next step closer\n## Use\nThe last section of an article, or the last line of an email.\n## Article version\n\"Run a one-week proof of concept on your busiest flow. Measure [the metric from the pain] before you compare prices.\"\n## Email version\nOne question that is easy to answer yes or no."}];
function loadSkills() { try { const x = JSON.parse(localStorage.getItem("hound-skills-v2") || "null"); if (x) x.forEach((b, i) => { if (SKILLS[i] && b) SKILLS[i].body = b; }); } catch (e) {} }
let skSel = 0, skEdit = false;
function renderSkills() {
  const groups = [...new Set(SKILLS.map((x) => x.group))], x = SKILLS[skSel];
  document.getElementById("skillList").innerHTML = `<div class="sk-layout">
    <nav class="sk-nav" aria-label="Skills">${groups.map((g) => `<div class="sk-ng">${g}</div>${SKILLS.map((y, i) => y.group !== g ? "" : `<button type="button" data-skn="${i}" aria-current="${i === skSel}">${y.name}</button>`).join("")}`).join("")}</nav>
    <article class="sk-doc card">
      <div class="sk-bar"><div class="sk-used">${x.used.map((u) => `<span>${u}</span>`).join("")}</div>
        <div style="display:flex;gap:8px;align-items:center"><span class="sk-saved" id="skSaved"></span>
        <button type="button" class="btn-sm" id="skToggle">${skEdit ? "Preview" : "Edit skill"}</button>${skEdit ? '<button type="button" class="btn-sm sk-save" id="skSave">Save</button>' : ""}</div></div>
      ${skEdit ? `<textarea class="sk-src" id="skSrc" spellcheck="false">${x.body.replace(/</g, "&lt;")}</textarea>` : `<div class="sk-md">${skMd(x.body)}</div>`}
    </article></div>`;
  document.querySelectorAll("[data-skn]").forEach((b) => b.onclick = () => { skSel = +b.dataset.skn; skEdit = false; renderSkills(); });
  document.getElementById("skToggle").onclick = () => { if (skEdit) SKILLS[skSel].body = document.getElementById("skSrc").value; skEdit = !skEdit; renderSkills(); };
  const sv = document.getElementById("skSave"); if (sv) sv.onclick = () => { SKILLS[skSel].body = document.getElementById("skSrc").value;
    try { localStorage.setItem("hound-skills-v2", JSON.stringify(SKILLS.map((y) => y.body))); } catch (e) {} skEdit = false; renderSkills(); document.getElementById("skSaved").textContent = "Saved"; };
}
function skMd(src) {
  const out = []; let list = null, ol = null, table = null, code = null;
  const inl = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\[VERIFY:?\s*([^\]]*)\]/g, "<mark>Verify: $1</mark>").replace(/"([^"]+)"/g, "“$1”");
  const flush = () => { if (list) { out.push(`<ul>${list.join("")}</ul>`); list = null; } if (ol) { out.push(`<ol>${ol.join("")}</ol>`); ol = null; } if (table) { out.push(`<div class="table-scroll"><table class="sk-t">${table.join("")}</table></div>`); table = null; } };
  src.split("\n").forEach((l) => {
    if (l.startsWith("```")) { if (code) { out.push(`<pre class="sk-code">${esc(code.join("\n"))}</pre>`); code = null; } else { flush(); code = []; } return; }
    if (code) { code.push(l); return; }
    if (/^\|/.test(l)) { if (/^\|[\s|:-]+\|$/.test(l)) return; const head = !table; table = table || []; table.push("<tr>" + l.split("|").slice(1, -1).map((c) => head ? `<th>${inl(c.trim())}</th>` : `<td>${inl(c.trim())}</td>`).join("") + "</tr>"); return; }
    if (/^- /.test(l)) { if (ol || table) flush(); list = list || []; list.push(`<li>${inl(l.slice(2))}</li>`); return; }
    if (/^\d+\. /.test(l)) { if (list || table) flush(); ol = ol || []; ol.push(`<li>${inl(l.replace(/^\d+\. /, ""))}</li>`); return; }
    flush(); if (!l.trim()) return;
    if (l.startsWith("## ")) out.push(`<h3>${inl(l.slice(3))}</h3>`); else if (l.startsWith("# ")) out.push(`<h2>${inl(l.slice(2))}</h2>`); else out.push(`<p>${inl(l)}</p>`);
  });
  flush(); return out.join("");
}
loadSkills(); renderSkills();

// Present: the pitch in demo order. Numbers are from Profound (SaaS category) and the saved G2 review set; nothing invented.
const HOOK = G2CARDS.find((c) => c.date === "2026-09-16");
const SLIDES = [
  { type: "title", k: "Hound for Mixpanel", t: "Competitor reviews on G2 are a lead list, and the source AI quotes.", b: ["Hound reads them, finds the AI answers Mixpanel is missing from, and drafts the outreach, content and ads for you to approve."] },
  { type: "hook", k: "Look at this review", t: "A VP of Customer Success, on their way out of Pendo." },
  { type: "decode", k: "Look at this review", t: "One review. This much signal." },
  { type: "punch", k: "The outcome", t: "One review like this is a team ready to switch, and <mark class=\"pz-hl\">a potential six-figure deal.</mark>", b: ["Hound turns every review like it into an account, the right people and a message, the same week it is posted.", "Every competitor has hundreds of these on G2. Today nobody reads them. Deal size is illustrative."] },
  { type: "gaps", k: "The second insight: the content gap", t: "These reviews are gold: they show which AI questions Mixpanel is missing from.",
    b: ["Review themes, matched in Profound to the prompts where AI cites G2, narrow it to the exact keywords and categories: session replay and A/B testing.", "G2 is the #2 cited site in AI answers for product analytics: 1,260 citations in 30 days, across 98 of the prompts Profound tracks."] },
  { type: "framework", k: "What Hound does", t: "One input. Two engines. Three outputs." },
  { type: "pains", k: "Their weakness, our message", t: "What competitor customers complain about becomes what we lead with." },
  { type: "profound", k: "Under the hood · Profound", t: "The Hound agent runs inside Profound: 11 steps, live data at every one." },
  { type: "clay", k: "Under the hood · Clay and the app", t: "Clay finds the accounts and people. A person approves every step." },
  { type: "hitl", k: "Human in the loop", t: "Hound does the reading. People make the five calls that need taste." },
  { type: "roi", k: "Impact", t: "Run daily, Hound replaces up to <mark class=\"pz-hl\">$128k of manual work a month</mark>." },
  { type: "demo", k: "Live demo", t: "Run it now, side by side with Profound.", b: ["Pick competitors, press Run Hound, keep the Profound tab open next to it. About 6 minutes end to end.", "While it runs: approve accounts, pick contacts, review an email, open a CMS-ready article, see the ad."] },
];
// ROI inputs. Rates: BLS May 2024 median hourly wages; SDR from the 2026 average base ($58,000 / 2,080 h). Hours are our estimates.
const ROI = {
  rows: [
    { task: "Read 200 G2 reviews, find pain themes and messaging", who: "Product marketing", h: 8, rate: 77.42 },
    { task: "Write 3 articles for the AI visibility gaps", who: "Product marketing", h: 12, rate: 77.42 },
    { task: "Research 6 accounts, find 21 contacts, write 21 emails", who: "SDR", h: 8, rate: 27.88 },
    { task: "Design 3 ad creatives with a brief", who: "Designer", h: 6, rate: 28.32 },
  ],
  houndH: 0.6, houndCost: null,
  scen: [["Weekly", 4.33, 1], ["Daily", 22, 1], ["Daily, 3 product lines", 22, 3]],
  src: "marketing managers $77.42 and graphic designers $28.32 (BLS, May 2024), SDR $27.88 ($58,000 average base, 2026 pay guides)",
  costNote: "Hound's cost is the Anthropic and Profound credits used per run. Exact figure to add from the Anthropic console.",
};
const PAINS = [
  ["Pendo", "Hard to learn or set up", "55% of recent reviews", "Self-serve answers without a tagging project first"],
  ["PostHog", "Session replay problems", "19% of recent reviews", "Replay on the same events as your funnels, one click from a drop-off"],
  ["Amplitude", "UI and speed", "51% of recent reviews", "Fast, flexible charts and cohorts in one place"],
  ["Heap", "Feature gaps", "50% of recent reviews", "Replay, experiments and analytics on the same events"],
];
function slideBody(x) {
  if (x.type === "title") return `<div class="pz-lockup" aria-label="G2 times Hound">
      <span class="pz-g2" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#FF492C"/><text x="44" y="68" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="700" font-size="52" fill="#fff">G</text><text x="72" y="44" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">2</text></svg></span>
      <span class="pz-x">×</span>
      <span class="pz-hound"><svg viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#7856FF"/><path d="M7.2 22.4 7.6 13.4C7.8 9.6 10.3 7.2 13.6 7.3c1.9.1 3.2.8 4.3 2.1l3.6 1.6c1 .5 1.5 1.3 1.2 2.2-.3 1-1.2 1.5-2.4 1.5h-3.1l-1.5 1.7c-.8.9-1.3 2-1.4 3.2l-.2 2.8Z" fill="#fff"/><path d="M10.6 8.4c-1.9.4-3.1 2.4-2.8 4.9l.8 5.6c.2 1 1.4 1.1 1.8.1l1.7-6.1c.6-2.4-.1-4.7-1.5-4.5Z" fill="#1B0B3B"/><circle cx="15.6" cy="10.4" r="1" fill="#1B0B3B"/><circle cx="21.9" cy="12.6" r="1.15" fill="#1B0B3B"/><circle cx="23.7" cy="16.6" r=".55" fill="#FF7557"/><circle cx="22.9" cy="19" r=".8" fill="#FF7557"/><circle cx="21.2" cy="21.6" r="1.15" fill="#FF7557"/></svg>Hound</span></div>
      <ul class="pres-b">${x.b.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  if (x.type === "hook" || x.type === "decode") { const D = x.type === "decode";
    const u = (txt, cls, tag) => D ? `<span class="${cls}">${txt}${tag ? `<sup>${tag}</sup>` : ""}</span>` : txt;
    const card = `<div class="pz-review hero"><span class="pz-g2mini" aria-label="G2"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#FF492C"/><text x="44" y="68" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="700" font-size="52" fill="#fff">G</text><text x="72" y="44" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">2</text></svg></span><div class="g2c-top"><span class="g2c-av" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M7 36c1-8 7-12 13-12s12 4 13 12Z" fill="#fff"/></svg></span>
      <div class="g2c-who"><b>Verified User · ${u("VP Customer Success", "clue", "A")}</b><span>${u("Mid-Market (51-1000 emp.)", "clue", "B")}</span></div></div>
      <p class="g2c-title">"Product is past its heyday; beware if you want licensing flexibility."</p>
      <div class="g2c-meta"><span class="stars">${'<span class="st">★</span>'.repeat(5)}</span><span>0/5</span></div>
      <p class="g2c-q">What do you dislike about Pendo?</p>
      <p class="g2c-a">While certain capabilities/functionality may be there, ${u("the presentation/interface is old", "pain", "1")}. ${u("Pendo is not simple to set up and configure; dedicated resources are needed", "pain", "2")}. Most importantly, Pendo is not a great solution for a company (e.g. ${u("like a Series A) that is rapidly evolving", "clue", "C")} and requires flexibility. ${u("Their pricing/licensing model is inflexible and old school", "pain", "3")}. E.g. as of this writing when you go to their pricing page you get a "request pricing" button instead of actual information. Similarly, when ${u("my company wanted to transition off Pendo", "clue", "D")} and asked for 1-2 months extra time to facilitate, I was told that ${u("they only do 1 year contracts", "pain", "4")}. Only after repeated escalations was I begrudgingly given the option for a 3 month term.</p></div>`;
    const note = `<p class="pz-note">Real G2 review of Pendo, 0 stars. Hound targets the company and keeps the reviewer anonymous.</p>`;
    if (!D) return `<div class="pz-hookrow"><div class="pz-hook">${card}</div><div></div></div>${note}`;
    return `<div class="pz-hookrow"><div class="pz-hook">${card}</div>
      <aside class="pz-call">
        <div class="pz-cbox clue"><b>Who this is</b>
          <span><i>A</i>VP Customer Success</span><span><i>B</i>51 to 1,000 employees</span><span><i>C</i>Series A, moving fast</span><span><i>D</i>Leaving Pendo now</span>
          <em>Closest match: Parcelwing · Clay, high confidence</em></div>
        <div class="pz-cbox pain"><b>Our message</b>
          <span><i>1</i>Modern, fast UI</span><span><i>2</i>Self-serve, no setup team</span><span><i>3</i>Clear pricing</span><span><i>4</i>Flexible terms</span>
          <span><i>C</i>Fits at every stage, more valuable as you grow</span></div>
      </aside></div>${note}`; }
  if (x.type === "framework") return `<div class="pz-io">
      <div class="pz-box"><span class="seq-c">Input</span><b>A competitor's G2 profile</b><span class="msg">Every recent review, star rating, role, company size and industry</span></div>
      <span class="pz-arrow" aria-hidden="true">→</span>
      <div class="pz-box"><span class="seq-c">Action</span><b>Reads, analyzes, and creates assets</b><ul><li>Group complaints into pain themes</li><li>Profound: where G2 is cited, and where competitors appear but Mixpanel does not</li><li>Clay: lookalike accounts and the right people</li></ul></div>
      <span class="pz-arrow" aria-hidden="true">→</span>
      <div class="pz-box pz-out"><span class="seq-c">Output</span><b>1 · Leads</b><span class="msg">Frustrated teams, right message, right time</span><b>2 · Content</b><span class="msg">On our site and on the listing sites AI cites</span><b>3 · Paid social</b><span class="msg">Ads aimed at competitor weak spots</span></div></div>`;
  if (x.type === "gaps") { const P = ["Mixpanel", "PostHog", "Amplitude", "Heap", "Pendo"], z = LAST.opps.filter((o) => o[2] === 0).length;
    const pct = (v) => (v === 0 ? "0%" : Math.round(v) + "%");
    return `<p class="gx-take">What customers complain about in 200 reviews of Amplitude, PostHog, Pendo and Heap, matched in Profound to the AI questions that cite G2. <b>${z} of ${LAST.opps.length}</b> never name Mixpanel, all in session replay or A/B testing.</p>
      <div class="table-scroll"><table class="gx num"><thead><tr><th>Question people ask AI</th><th>G2 cited</th>${P.map((n) => `<th class="${n === "Mixpanel" ? "me" : ""}">${n}</th>`).join("")}</tr></thead><tbody>
      ${LAST.opps.map(([q, g, m, , n, c]) => { const vals = { Mixpanel: m, ...c }, top = Math.max(...P.map((k) => vals[k] || 0));
        return `<tr class="${m === 0 ? "gap0" : ""}"><td class="gx-q">${q}</td><td class="gx-g">${g}×</td>${P.map((k) => `<td class="gx-p ${k === "Mixpanel" ? "me" : ""} ${k === "Mixpanel" && m === 0 ? "nil" : ""}">${pct(vals[k] || 0)}${vals[k] === top && top > 0 ? ' <span class="gx-win" title="Most named">🏆</span>' : ""}</td>`).join("")}</tr>`; }).join("")}
      </tbody></table></div>
      <p class="pz-note">Share of AI answers that name each product. 🏆 = named most. Profound, Sep 5 to Oct 2, 8 AI engines.</p>`; }
  if (x.type === "pains") return `<div class="pz-pains">${PAINS.map(([c, p, n, flip]) => `<div class="pz-pain"><span class="pz-c">${c}</span><b>${p}</b><span class="pz-n">${n}</span><span class="pz-flip">Mixpanel leads with: ${flip}</span></div>`).join("")}</div>
      <p class="pz-note">Share of each competitor's recent G2 reviews raising the theme. The same flip feeds the outbound emails and the paid social lines.</p>`;
  if (x.type === "profound") return `<div class="pz-two"><figure class="pz-shot"><img src="/hound/app/present/profound-agent.webp" alt="The Hound agent graph in Profound's agent builder"><figcaption>The Hound agent in Profound's agent builder</figcaption></figure>
      <div class="pz-agent"><span class="seq-c">11 steps in Profound</span><ol>${["Pull complaint themes from G2 reviews", "Read the G2 page AI engines cite most", "Find prompts where AI cites G2", "Check Mixpanel's visibility on each", "Measure AI demand per theme", "Rank: G2 citations × gap × demand", "Explain opportunities, pick the piece", "Build the content brief", "Write the draft", "Quality check: copied text, claims", "Pick outbound candidates"].map((t) => `<li>${t}</li>`).join("")}</ol></div></div>`;
  if (x.type === "clay") return `<div class="pz-two"><figure class="pz-shot"><img src="/hound/app/present/clay-flow.png" alt="Clay workflow: Hound CSV import, company table, people source, contact table"><figcaption>Clay: Hound's accounts in, 25 contacts in buyer roles out</figcaption></figure>
      <div class="pz-agent"><span class="seq-c">In Clay and the app</span><ol>${["Clay: lookalike company for each review", "You approve the accounts", "Clay: contacts in Mixpanel buyer roles", "You pick the contacts", "Claude: one email and LinkedIn note each", "You approve each message", "Claude: ad lines on Mixpanel brand rules", "You pick the lines; creative is built"].map((t) => `<li class="${t.startsWith("You") ? "you" : ""}">${t}</li>`).join("")}</ol>
      <div class="pz-guard"><b>Guardrails</b><span>No copied review text</span><span>Mixpanel claims marked Verify</span><span>Reviewer stays anonymous</span><span>Nothing sent automatically</span></div></div></div>`;
  if (x.type === "hitl") return `<ol class="pz-hitl">${[
      ["Approve the content drafts", "Voice and accuracy. Every Mixpanel claim marked Verify is confirmed or cut before publishing."],
      ["Approve the target accounts", "Clay's company matches are a judgement call. Low-confidence picks start unticked."],
      ["Pick the contacts", "Only people in real buyer roles. Anyone outside the ICP is dropped."],
      ["Approve each message", "Every email and LinkedIn note is read, edited and approved one by one. Nothing sends on its own."],
      ["Pick the ad lines", "Taste. A person picks the hooks, or writes their own, before design."]].map(([t, w], j) => `<li><span class="sec-n">${j + 1}</span><div><b>${t}</b><span class="msg">${w}</span></div></li>`).join("")}</ol>`;
  if (x.type === "roi") { const rows = ROI.rows, tot = rows.reduce((t, r) => t + r.h * r.rate, 0), hrs = rows.reduce((t, r) => t + r.h, 0), max = hrs;
    return `<div class="roi">
      <div class="roi-t"><table class="pz-table num"><thead><tr><th>Manual work per run</th><th>Who</th><th>Hours</th><th>Rate</th><th>Cost</th></tr></thead><tbody>
        ${rows.map((r) => `<tr><td>${r.task}</td><td>${r.who}</td><td>${r.h}</td><td>$${r.rate.toFixed(2)}/h</td><td>$${Math.round(r.h * r.rate).toLocaleString()}</td></tr>`).join("")}
        <tr class="tot"><td>Total</td><td></td><td>${hrs}</td><td></td><td>$${Math.round(tot).toLocaleString()}</td></tr></tbody></table>
        <p class="pz-note">Rates: ${ROI.src}. Hours are our estimate for 6 accounts, 21 contacts, 3 articles and 3 ads.</p></div>
      <div class="roi-c"><b>Cost saving per month</b>
        ${ROI.scen.map(([lab, runs, mult]) => { const v = tot * runs * mult; const mx = tot * 22 * 3;
          return `<div class="roi-bar me"><span>${lab}</span><div><i style="width:${Math.max(v / mx * 100, 3)}%"></i></div><span>$${Math.round(v / 1000)}k</span></div>
          <p class="pz-note" style="margin:-4px 0 4px">${Math.round(hrs * runs * mult).toLocaleString()} hours of work a month</p>`; }).join("")}
        <p class="pz-note">One run = the table on the left. Weekly is 4.3 runs a month, daily is 22 working days. "3 product lines" assumes three separate competitor sets, for example analytics, session replay and experimentation.</p></div></div>`; }
  if (x.type === "demo") return `<ul class="pres-b">${x.b.map((t) => `<li>${t}</li>`).join("")}</ul><div class="pres-cta"><button type="button" class="pill pill-dark" id="pzRun">Run Hound live ›</button><button type="button" class="pill pill-light" id="pzReplay">Replay last run</button></div>`;
  if (x.type === "outputs") return `<div class="pres-stats"><div><span class="pres-v">3</span><span class="msg">CMS-ready articles aimed at the prompts where Mixpanel is missing</span></div><div><span class="pres-v">21</span><span class="msg">contacts at 5 approved accounts, each with an email and LinkedIn note</span></div><div><span class="pres-v">3</span><span class="msg">LinkedIn ads, each with the stat behind it and a targeting brief</span></div></div>`;
  if (x.type === "scale") return `<div class="pres-stats"><div><span class="pres-v">${(34 * 4 * 52).toLocaleString()} h</span><span class="msg">of manual work a year if this ran weekly for the 4 competitors by hand</span></div><div><span class="pres-v">$${Math.round(ROI.rows.reduce((t, r) => t + r.h * r.rate, 0) * 4 * 52 / 1000)}k</span><span class="msg">in cost savings a year, at the rates on the previous slide</span></div></div><ol class="pres-flow"><li><b>Pipeline</b><span class="msg">Frustrated competitor accounts → meetings → pipeline, from reviews nobody was reading</span></li><li><b>AI visibility</b><span class="msg">Mixpanel's share of answers on the prompts where it is at 0% today, tracked weekly in Profound</span></li><li><b>Every week</b><span class="msg">Scheduled runs per competitor; new reviews become new leads and briefs automatically</span></li></ol>`;
  return x.b ? `<ul class="pres-b">${x.b.map((t) => `<li>${t}</li>`).join("")}</ul>` : "";
}
let pz = 0;
// Every slide uses the same stage height; content that is too tall is scaled down to fit, so nothing scrolls.
function fitSlide() {
  const st = document.getElementById("pzStage"), sl = document.getElementById("pzSlide"); if (!st || !sl) return;
  sl.style.transform = ""; sl.style.width = "";
  requestAnimationFrame(() => { const k = Math.min(1, (st.clientHeight - 8) / sl.scrollHeight);
    if (k < 1) { sl.style.width = (100 / k) + "%"; sl.style.transform = `scale(${k})`; } });
  sl.querySelectorAll("img").forEach((im) => { if (!im.complete) im.onload = () => fitSlide(); });
}
addEventListener("resize", () => { if (!document.getElementById("view-present").hidden) fitSlide(); });
function renderSlide(i) {
  pz = Math.max(0, Math.min(SLIDES.length - 1, i)); const x = SLIDES[pz];
  document.getElementById("pzCount").textContent = `${pz + 1} / ${SLIDES.length}`;
  document.getElementById("pzSlide").innerHTML = `<p class="eyebrow">${x.k}</p><h1 class="pres-t ${x.type === "title" || x.type === "punch" ? "big" : ""} ${x.type === "hook" || x.type === "decode" ? "small" : ""}">${x.t}</h1>${slideBody(x)}`;
  fitSlide();
  document.getElementById("pzDots").innerHTML = SLIDES.map((_, j) => `<button type="button" aria-label="Slide ${j + 1}" aria-current="${j === pz}" data-pz="${j}"></button>`).join("");
  document.querySelectorAll("[data-pz]").forEach((b) => b.onclick = () => renderSlide(+b.dataset.pz));
  document.getElementById("pzPrev").disabled = pz === 0; document.getElementById("pzNext").textContent = pz === SLIDES.length - 1 ? "To the dashboard ›" : "Next ›";
  const run = document.getElementById("pzRun"); if (run) run.onclick = () => { if (!picked.size) COMP.forEach((c) => picked.add(c.id)); newReport(); };
  const rp = document.getElementById("pzReplay"); if (rp) rp.onclick = () => showReport(RUNS.find((r) => r.id === "r3"), true);
}
document.getElementById("pzPrev").onclick = () => renderSlide(pz - 1);
document.getElementById("pzNext").onclick = () => { if (pz === SLIDES.length - 1) { showView("home"); renderRuns(); } else renderSlide(pz + 1); };
document.addEventListener("keydown", (e) => {
  if (document.getElementById("view-present").hidden) return;
  if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); renderSlide(pz + 1); }
  if (e.key === "ArrowLeft") renderSlide(pz - 1);
  if (e.key === "Escape") { showView("home"); renderRuns(); }
});
// One router for every way out of a sub-page: top nav, logo, "‹ Dashboard" and "‹ All reports".
document.addEventListener("click", (e) => {
  const el = e.target.closest(".nav a, a.mark, [data-home], #navNew, #navSched");
  if (!el) return;
  e.preventDefault(); e.stopImmediatePropagation();
  repToken++; closeReview(); document.getElementById("reader").hidden = true;
  const h = el.getAttribute("href") || "";
  const navCur = (href) => document.querySelectorAll(".nav a").forEach((a) => { if (a.getAttribute("href") === href) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  navCur(h === "#skills" ? "#skills" : h === "#present" ? "#present" : h === "#runs" ? "#runs" : el.id === "navSched" ? "" : "#top");
  if (el.id === "navSched") return showView("schedule");
  if (h === "#skills") return showView("skills");
  if (h === "#present") { showView("present"); return renderSlide(0); }
  showView("home"); renderRuns();
  const target = h === "#runs" ? "runs" : h === "#ask" ? "ask" : null;
  if (target) document.getElementById(target).scrollIntoView();

}, true);

drawChart(); drawRanks("vis"); renderRuns(); if (!HIDDEN_RUNS.has("r3")) openRun("r3", true); openFromLink();
