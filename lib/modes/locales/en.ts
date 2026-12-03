import { ModeLocaleBundle } from "../types";

export const en: ModeLocaleBundle = {
  lang: "en",
  dock: {
    ariaLabel: "Reaction test modes",
    classic: "Classic",
    f1: "F1 Lights",
    audio: "Audio",
    choice: "Choice & Stroop",
    challenge: "Challenge",
    reflex: "Reflex",
  },
  ui: {
    discoverTitle: "More ways to test your reaction time",
    discoverSubtitle: "Switch modalities or challenge a friend — each test runs in your browser with zero sign-up.",
    soundOn: "Sound On",
    soundOff: "Sound Off",
    autoNext: "Auto-Next",
    autoNextOn: "Auto-next on",
    autoNextCountdown: "Next round starting automatically…",
    median: "Median",
    range: "Spread",
    copyImage: "Copy Image",
    imageCopied: "Image copied to clipboard!",
    imageCopyFallback: "Image saved (clipboard unavailable here).",
    copyEmoji: "Copy Emoji",
    emojiCopied: "Emoji summary copied!",
    challengeWithScore: "Challenge a friend with this score",
    challengeDesc: "Turn this exact 5-round run into an instant invite link — no need to replay.",
    challengeNicknameLabel: "Your name on the challenge",
    challengeNicknamePlaceholder: "Player",
    challengeNicknameError: "Use 1–20 normal characters without control symbols.",
    challengeCreateCopy: "Copy Invite Link",
    challengeLinkCopied: "Challenge link copied! Send it to a friend.",
    challengeOpenLink: "Preview challenge",
    challengeUnavailable: "Complete all 5 rounds under 5,000 ms to create a challenge link.",
    pbGap: "Only {delta} ms away from your personal best!",
    newPb: "New personal best!",
    estRefreshRate: "Display ~{hz}Hz ({frameMs} ms/frame)",
    smartNextLabel: "Recommended next step",
    smartNextReasons: {
      early_control: {
        title: "Jumped the signal? Test your impulse control on Go/No-Go.",
        cta: "Try Visual Reflex Test",
      },
      pb_challenge: {
        title: "Blistering pace! Put it to the test on the F1 starting grid.",
        cta: "Try F1 Start Lights",
      },
      high_spread: {
        title: "Big gap between your fastest and slowest rounds? Learn how to stabilize it.",
        cta: "Read Consistency Tips",
      },
      try_f1: {
        title: "Think you can beat a race start? Try waiting for 5 red lights to go out.",
        cta: "Play F1 Start Lights",
      },
      try_audio: {
        title: "Sound is often processed faster than sight — see how your ears compare.",
        cta: "Try Audio Reaction Test",
      },
      try_choice: {
        title: "Simple clicks mastered. Add 4 choices or Stroop color interference.",
        cta: "Try Choice & Stroop",
      },
      try_visual: {
        title: "Take the 5-round visual test to unlock your Audio vs Visual delta.",
        cta: "Take Classic Visual Test",
      },
    },
    shareCardHint: "Visual & browser measurement · Same-device comparisons only",
    homeLinkLabel: "Back to 5-round visual reaction test",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "F1 Start Lights",
      shortSummary: "Wait for five red gantry lights to illuminate, then react the instant they go out.",
      metaTitle: "F1 Reaction Time Test — Lights Out Start Simulator",
      metaDescription: "Test your F1 start reaction time. Wait for all 5 red lights, react on lights out, avoid a jump start, and see how far an F1 car travels at 300 km/h.",
      h1: "F1 Reaction Time Test: Lights Out",
      lead: "Wait through the five-light starting sequence, hold steady during the random pause, and react the millisecond the lights go out.",
      interactive: {
        modeSingle: "1-Start Sprint",
        modeSeries: "5-Start Series",
        idleTitle: "Ready on the grid",
        idleDesc: "Click, tap, or press Space to begin the 5-red-light sequence.",
        waitingTitle: "Hold… wait for lights out",
        waitingDesc: "Do not press until all five red lights switch off.",
        goTitle: "LIGHTS OUT — GO!",
        goDesc: "React now!",
        earlyTitle: "JUMP START!",
        earlyDesc: "You moved before lights out. Click or press Space to retry.",
        interruptedTitle: "Start aborted",
        interruptedDesc: "Window lost focus. Click or press Space for a clean start.",
        startButton: "Start Grid Sequence",
        playAgainButton: "Race Again",
        roundLabel: "Start",
        bestLabel: "Best Start",
        averageLabel: "Average",
        medianLabel: "Median",
        jumpStartsLabel: "Jump Starts",
        distanceLabel: "Distance @ 300 km/h",
      },
      sections: [
        {
          title: "How the F1 starting lights sequence works",
          paragraphs: [
            "In Formula 1 standing starts, five pairs of red lights illuminate one column at a time at one-second intervals. Once all five columns are lit, the starter holds the grid for a random, unpredictable pause before extinguishing every light simultaneously.",
            "This simulator reproduces that rhythm: five sequential red lights followed by a random 0.2–3.0 second hold. Pressing early counts as a jump start, mirroring real-world false-start detection.",
          ],
          bullets: [
            "1-Start Sprint measures a single high-stakes standing start.",
            "5-Start Series averages five consecutive starts for a steadier personal benchmark.",
            "Optional countdown beeps sound for each red light, while lights-out stays silent for authentic visual reaction.",
          ],
        },
        {
          title: "Why browser F1 times differ from cockpit telemetry",
          paragraphs: [
            "A driver releases a steering-wheel clutch paddle rather than clicking a mouse or tapping glass, and dedicated track timing hardware operates without browser frame buffering or display scan-out lag.",
            "Treat your score here as a fun, repeatable benchmark on your own hardware: compare your starts on the same monitor and input method rather than comparing directly against TV graphics.",
          ],
        },
        {
          title: "What happens in 200 ms at 300 km/h?",
          paragraphs: [
            "At 300 km/h (83.3 meters per second), a 200 ms delay covers 16.7 meters before a driver even begins braking or steering. That is why reducing false starts while keeping reaction variance tight matters so much in motorsport.",
          ],
        },
      ],
      sources: [
        {
          title: "FIA: Formula 1 World Championship Sporting Regulations",
          url: "https://www.fia.com/regulation/category/110",
        },
        {
          title: "Woods et al. (2015): Factors influencing the latency of simple reaction time",
          url: "https://pubmed.ncbi.nlm.nih.gov/25859198/",
        },
        {
          title: "MDN: Performance.now()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
        },
      ],
      faqs: [
        {
          q: "What is considered a good F1 reaction time in this test?",
          a: "Many people score between 200 ms and 280 ms on a desktop mouse or spacebar without anticipating the pause. Consistent starts without jump starts matter more than one lucky guess.",
        },
        {
          q: "Why did my jump start happen right after the 5th light?",
          a: "Once all five red lights are lit, the hold duration varies unpredictably between 200 ms and 3,000 ms. Guessing a short rhythm triggers a jump start.",
        },
        {
          q: "Does the 120Hz or 144Hz monitor refresh rate affect F1 starts?",
          a: "Yes. Higher refresh rates reduce display scan-out delay by several milliseconds compared with 60Hz panels, though browser event timing and input polling also contribute.",
        },
        {
          q: "Is 1-Start Sprint or 5-Start Series better for practice?",
          a: "Use 1-Start Sprint for quick single tries and 5-Start Series to measure genuine consistency across multiple unpredictable holds.",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "Audio Test",
      shortSummary: "Close your eyes, listen for the 1000 Hz tone, and compare sound vs visual speed.",
      metaTitle: "Audio Reaction Time Test — Sound vs Visual Reflex Speed",
      metaDescription: "Free 5-round auditory reaction time test. React as soon as you hear the cue and compare your audio speed directly against your visual test history.",
      h1: "Audio Reaction Time Test",
      lead: "Keep your ears sharp — close your eyes if you want, and press the instant you hear the tone.",
      interactive: {
        testSound: "Test Sound",
        soundReadyHint: "Adjust volume comfortably before starting.",
        closeEyesHint: "Tip: you can close your eyes and press Space when the beep plays.",
        idleTitle: "Ready to listen",
        idleDesc: "5 rounds · React the instant you hear the 1000 Hz tone.",
        waitingTitle: "Listening… stay still",
        waitingDesc: "Wait for the audio cue. Do not press early.",
        goTitle: "SOUND!",
        goDesc: "Press now!",
        earlyTitle: "Too soon!",
        earlyDesc: "You pressed before the tone played. Click or press Space to retry this round.",
        interruptedTitle: "Test paused",
        interruptedDesc: "Tab lost focus. Click or press Space to restart the round.",
        startButton: "Start Audio Test",
        playAgainButton: "Test Again",
        roundLabel: "Round",
        bestLabel: "Best",
        averageLabel: "Audio Average",
        medianLabel: "Median",
        audioVsVisualTitle: "Audio vs Visual Comparison",
        audioFasterText: "Your audio average is {delta} ms faster than your latest visual test ({visual} ms).",
        audioSlowerText: "Your audio average is {delta} ms slower than your latest visual test ({visual} ms).",
        audioEqualText: "Your audio average matches your latest visual test ({visual} ms).",
        noVisualBaselineText: "Complete the 5-round visual test on the homepage to compare your auditory vs visual speed side by side.",
        takeVisualTestCta: "Take Visual Test",
      },
      sections: [
        {
          title: "Why auditory reaction time is often faster than visual",
          paragraphs: [
            "In controlled cognitive studies, simple auditory reaction times frequently measure 20–50 ms faster than simple visual reaction times. Mechanical hair-cell transduction in the inner ear reaches the cortex faster than biochemical phototransduction in the retina.",
            "Your actual browser gap also reflects hardware: wired headphones avoid Bluetooth audio buffering (which can add 40–150 ms) and display refresh lag affects visual tests.",
          ],
        },
        {
          title: "Get a clean auditory measurement",
          paragraphs: [
            "Use the Test Sound button first so your system audio path is awake and at a comfortable volume. Wired speakers or wired headphones produce far more consistent timing than wireless Bluetooth earbuds.",
          ],
          bullets: [
            "Click, tap, or press Space / Enter the moment the 1000 Hz tone begins.",
            "Try closing your eyes during the waiting phase to eliminate visual distractions.",
            "Compare your score directly with your saved visual reaction time from the homepage.",
          ],
        },
        {
          title: "Bluetooth latency caveat",
          paragraphs: [
            "Wireless audio devices buffer packets before playback, adding tens of milliseconds to the moment sound reaches your ear. If your audio score looks slower than your visual score, try switching from Bluetooth to built-in speakers or wired headphones.",
          ],
        },
      ],
      sources: [
        {
          title: "Woods et al. (2015): Factors influencing the latency of simple reaction time",
          url: "https://pubmed.ncbi.nlm.nih.gov/25859198/",
        },
        {
          title: "MDN: Web Audio API",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API",
        },
        {
          title: "MDN: Performance.now()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
        },
      ],
      faqs: [
        {
          q: "Why should audio reaction time be faster than visual?",
          a: "Auditory signals require mechanical rather than photochemical transduction and typically reach cortical motor planning slightly sooner, often saving 20–50 ms on low-latency hardware.",
        },
        {
          q: "Why is my audio test slower than my visual test?",
          a: "Bluetooth headphones, external USB DACs, or OS audio power-saving sleep states can add 50–200 ms of output buffering delay. Wired audio removes most of that overhead.",
        },
        {
          q: "Can I close my eyes while taking this test?",
          a: "Yes. Start the test, keep Spacebar ready, and close your eyes while listening for the beep.",
        },
        {
          q: "How does the Audio vs Visual comparison work?",
          a: "It reads your saved local 5-round visual history from this browser and compares your latest and best visual averages against your audio average.",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "Choice & Stroop",
      shortSummary: "Test 4-choice decision speed (Hick’s Law) or switch to Stroop color-word interference.",
      metaTitle: "Choice Reaction Time Test & Stroop Test — 4-Key Speed",
      metaDescription: "Measure 4-choice reaction time and Stroop cognitive interference in 10 rounds. Click or use keys 1–4 / WASD / Arrow keys with instant accuracy and latency breakdown.",
      h1: "Choice Reaction Time & Stroop Test",
      lead: "React to the right option among four choices — or switch to Stroop mode and ignore conflicting color words.",
      interactive: {
        standardLabel: "4-Choice (Hick’s Law)",
        stroopLabel: "Stroop Interference",
        standardHint: "Click the highlighted color tile or press 1–4 / Arrow keys / WASD.",
        stroopHint: "Press the button matching the INK COLOR of the word, not what the word spells!",
        idleTitle: "10-round decision test",
        idleDesc: "Balances decision speed with choice accuracy.",
        waitingTitle: "Wait for the prompt…",
        waitingDesc: "Keep fingers ready over 1–4 or the tiles.",
        goTitle: "Choose!",
        goDesc: "Select the matching color.",
        earlyTitle: "Early press",
        earlyDesc: "Pressed before the prompt appeared.",
        wrongTitle: "Wrong choice",
        timeoutTitle: "Time out",
        interruptedTitle: "Run interrupted",
        interruptedDesc: "Focus changed mid-run. Restart for a full 10-round score.",
        startButton: "Start 10-Round Test",
        playAgainButton: "Play Again",
        roundLabel: "Round",
        bestLabel: "Best Hit",
        averageLabel: "Correct Hit Mean",
        medianLabel: "Median",
        accuracyLabel: "Accuracy",
        earlyLabel: "Early",
        wrongLabel: "Wrong",
        congruentLabel: "Congruent",
        incongruentLabel: "Incongruent",
        interferenceLabel: "Stroop Interference",
        colorNames: {
          red: "RED",
          blue: "BLUE",
          green: "GREEN",
          amber: "YELLOW",
        },
      },
      sections: [
        {
          title: "Simple vs Choice Reaction Time (Hick’s Law)",
          paragraphs: [
            "In a simple reaction test, there is one stimulus and one response. In a 4-choice reaction test, you must perceive which of four signals appeared and select the corresponding response.",
            "Hick’s Law (1952) showed that decision time rises roughly logarithmically as the number of equally likely choices increases, making 4-choice latency noticeably longer than simple 1-choice clicks.",
          ],
        },
        {
          title: "How Stroop Color Interference challenges executive control",
          paragraphs: [
            "In Stroop mode, a color word (such as RED) is painted in a conflicting ink color (such as BLUE). Because reading words is highly automated, your brain must actively inhibit the written word to select the ink color.",
            "Comparing your congruent rounds (word matches ink) against incongruent rounds (word conflicts with ink) isolates your personal Stroop interference cost in milliseconds.",
          ],
        },
        {
          title: "Read accuracy alongside millisecond speed",
          paragraphs: [
            "Wildly guessing keys can produce fast isolated clicks at the cost of accuracy. Your hit mean reports correct selections only, so always read accuracy percentage together with response time.",
          ],
        },
      ],
      sources: [
        {
          title: "Hick (1952): On the rate of gain of information",
          url: "https://doi.org/10.1080/17470215208416600",
        },
        {
          title: "Stroop (1935): Studies of interference in serial verbal reactions",
          url: "https://doi.org/10.1037/h0054651",
        },
        {
          title: "MDN: Performance.now()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
        },
      ],
      faqs: [
        {
          q: "Why is my 4-choice reaction time slower than the homepage test?",
          a: "Choosing between four alternatives adds stimulus-identification and response-selection stages (Hick’s Law), typically adding 100–250 ms compared with a single-button test.",
        },
        {
          q: "What keys work in 4-Choice and Stroop mode?",
          a: "You can click or tap the four color tiles directly, or use number keys 1–4. In 4-Choice mode, Arrow keys and WASD also map to the matching directional tiles.",
        },
        {
          q: "What is a normal Stroop interference effect?",
          a: "Most people respond noticeably slower on incongruent trials (where text and ink color disagree) than on congruent trials. The difference reflects cognitive conflict resolution.",
        },
        {
          q: "Are the tiles accessible for color vision differences?",
          a: "Yes. Every color tile includes a distinct geometric icon, number badge (1–4), and text label so selection does not rely on color alone.",
        },
      ],
    },
  },
};
