const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const mod = (p) => require(path.join(process.env.RTT_MODE_TEST_BUILD, p));

const {
  f1DistanceAt300Kmh,
  formatPhysicalComparison,
  formatEmojiShare,
  computeVisualAudioDelta,
  computeF1Summary,
  computeChoiceSummary,
  buildHomeChallengeInvite,
  getSmartNextStep,
} = mod("modes/metrics");
const { snapRefreshRate } = mod("modes/refreshRate");
const { TOOL_SLUGS, modeBundle } = mod("modes/registry");
const { decodeChallenge } = mod("challenge/codec");

const LANGS = ["en", "zh", "ko", "ja", "de", "fr", "vi"];

test("f1DistanceAt300Kmh & formatPhysicalComparison are deterministic across all 7 languages", () => {
  assert.equal(f1DistanceAt300Kmh(200), 16.7);
  assert.equal(f1DistanceAt300Kmh(300), 25.0);
  for (const lang of LANGS) {
    const text = formatPhysicalComparison(200, lang);
    assert.ok(text.includes("200"), `Missing ms in ${lang}`);
    assert.ok(text.includes("16.7"), `Missing meters in ${lang}`);
    assert.ok(text.includes("69"), `Missing sound meters in ${lang}`);
  }
});

test("formatEmojiShare formats classic, f1, audio, choice, and stroop cleanly", () => {
  const classic = formatEmojiShare({
    mode: "classic",
    avgMs: 210,
    bestMs: 175,
    times: [210, 175, 220, 260, 185],
    isPersonalBest: true,
    url: "https://reactiontimetestonline.com",
  });
  assert.ok(classic.includes("210 ms"));
  assert.ok(classic.includes("(PB!)"));
  assert.ok(classic.includes("⚡ 175"));
  assert.ok(classic.includes("🟩 210"));
  assert.ok(classic.includes("🟨 260"));

  const stroop = formatEmojiShare({
    mode: "stroop",
    avgMs: 410,
    correctCount: 9,
    totalCount: 10,
    accuracyPct: 90,
    times: [410, null, 320],
  });
  assert.ok(stroop.includes("9/10 (90%)"));
  assert.ok(stroop.includes("❌ X"));
  assert.ok(stroop.includes("🟧 410"));
});

test("computeVisualAudioDelta handles present and empty visual histories", () => {
  const empty = computeVisualAudioDelta(180, []);
  assert.equal(empty.latestVisualAvg, null);
  assert.equal(empty.deltaVsLatest, null);

  const delta = computeVisualAudioDelta(175, [
    { rounds: [], average: 215, best: 195, date: 200 },
    { rounds: [], average: 190, best: 180, date: 100 },
  ]);
  assert.equal(delta.latestVisualAvg, 215);
  assert.equal(delta.bestVisualAvg, 190);
  assert.equal(delta.deltaVsLatest, 40);
  assert.equal(delta.deltaVsBest, 15);
});

test("computeF1Summary calculates single, series, and jump starts", () => {
  const none = computeF1Summary([], 2);
  assert.equal(none.avgMs, null);
  assert.equal(none.jumpStarts, 2);

  const series = computeF1Summary([240, 200, 210, 230, 220], 1);
  assert.equal(series.completedStarts, 5);
  assert.equal(series.bestMs, 200);
  assert.equal(series.avgMs, 220);
  assert.equal(series.medianMs, 220);
  assert.equal(series.jumpStarts, 1);
  assert.equal(series.distanceMeters300Kmh, 18.3);
});

test("computeChoiceSummary handles standard accuracy and stroop interference", () => {
  const trials = [
    { submode: "stroop", targetColor: "red", wordColor: "red", congruent: true, outcome: "hit", timeMs: 360 },
    { submode: "stroop", targetColor: "blue", wordColor: "blue", congruent: true, outcome: "hit", timeMs: 400 },
    { submode: "stroop", targetColor: "green", wordColor: "red", congruent: false, outcome: "hit", timeMs: 480 },
    { submode: "stroop", targetColor: "amber", wordColor: "blue", congruent: false, outcome: "wrong", timeMs: null },
    { submode: "stroop", targetColor: "red", wordColor: "green", congruent: false, outcome: "early", timeMs: null },
  ];
  const s = computeChoiceSummary(trials);
  assert.equal(s.total, 5);
  assert.equal(s.correct, 3);
  assert.equal(s.wrong, 1);
  assert.equal(s.early, 1);
  assert.equal(s.accuracyPct, 60);
  assert.equal(s.bestHitMs, 360);
  assert.equal(s.avgHitMs, 413);
  assert.equal(s.congruentAvgMs, 380);
  assert.equal(s.incongruentAvgMs, 480);
  assert.equal(s.interferenceMs, 100);
});

test("buildHomeChallengeInvite creates valid round-trippable classic invite links", () => {
  const res = buildHomeChallengeInvite(
    [210, 220, 195, 205, 215],
    "mouse",
    "  Ada  ",
    "https://reactiontimetestonline.com",
    "zh",
  );
  assert.ok(res);
  assert.ok(res.url.startsWith("https://reactiontimetestonline.com/zh/challenge#c="));
  const token = res.url.split("#c=")[1];
  const decoded = decodeChallenge(token);
  assert.equal(decoded.mode, "classic");
  assert.equal(decoded.kind, "invite");
  assert.equal(decoded.target.n, "Ada");
  assert.equal(decoded.target.i, "mouse");
  assert.deepEqual(decoded.target.r, [210, 220, 195, 205, 215]);

  // Rejects >= 5000 ms or wrong round count
  assert.equal(
    buildHomeChallengeInvite([210, 5000, 195, 205, 215], "mouse", "Ada", "https://reactiontimetestonline.com", "en"),
    null,
  );
  assert.equal(
    buildHomeChallengeInvite([210, 220, 195], "mouse", "Ada", "https://reactiontimetestonline.com", "en"),
    null,
  );
});

test("getSmartNextStep routes appropriately for en vs localized languages", () => {
  const enEarly = getSmartNextStep({ source: "classic", avgMs: 240, lang: "en", hadEarly: true });
  assert.equal(enEarly.targetPath, "/reflex-test");

  const zhEarly = getSmartNextStep({ source: "classic", avgMs: 240, lang: "zh", hadEarly: true });
  assert.equal(zhEarly.targetPath, "/choice-reaction-time-test");

  const audioNoVisual = getSmartNextStep({ source: "audio", avgMs: 180, lang: "ja", hasVisualHistory: false });
  assert.equal(audioNoVisual.targetPath, "");
});

test("snapRefreshRate snaps close values to standard display rates", () => {
  assert.deepEqual(snapRefreshRate(59.9), { hz: 60, frameMs: 16.7 });
  assert.deepEqual(snapRefreshRate(119.5), { hz: 120, frameMs: 8.3 });
  assert.deepEqual(snapRefreshRate(144.2), { hz: 144, frameMs: 6.9 });
});

test("All 7 locales provide complete metadata, sections, sources, and FAQs for all 3 tools", () => {
  for (const lang of LANGS) {
    const bundle = modeBundle(lang);
    assert.equal(bundle.lang, lang);
    assert.ok(bundle.dock.classic && bundle.dock.f1 && bundle.dock.audio && bundle.dock.choice);
    assert.ok(bundle.ui.copyImage && bundle.ui.copyEmoji && bundle.ui.challengeCreateCopy);
    for (const slug of TOOL_SLUGS) {
      const tool = bundle.tools[slug];
      assert.ok(tool, `Missing ${slug} for ${lang}`);
      assert.ok(tool.metaTitle.length > 10);
      assert.ok(tool.metaDescription.length > 30);
      assert.ok(tool.h1.length > 5);
      assert.ok(tool.sections.length >= 3);
      assert.ok(tool.sources.length >= 3);
      assert.ok(tool.faqs.length >= 4);
    }
  }
});
