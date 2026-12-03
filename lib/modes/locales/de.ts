import { ModeLocaleBundle } from "../types";

export const de: ModeLocaleBundle = {
  lang: "de",
  dock: {
    ariaLabel: "Reaktionstest-Modi",
    classic: "Klassisch (5 Runden)",
    f1: "F1-Startampel",
    audio: "Audio-Test",
    choice: "Auswahl & Stroop",
    challenge: "Freunde-Duell",
    reflex: "Reflex-Test",
  },
  ui: {
    discoverTitle: "Weitere Möglichkeiten, deine Reaktion zu testen",
    discoverSubtitle: "Wechsle zwischen Sinnen und Entscheidungsaufgaben — direkt im Browser ohne Anmeldung.",
    soundOn: "Ton an",
    soundOff: "Ton aus",
    autoNext: "Auto-Weiter",
    autoNextOn: "Auto-Weiter aktiv",
    autoNextCountdown: "Nächste Runde startet automatisch…",
    median: "Median",
    range: "Streuung",
    copyImage: "Bild kopieren",
    imageCopied: "Ergebnisbild in die Zwischenablage kopiert!",
    imageCopyFallback: "Zwischenablage nicht verfügbar — PNG gespeichert.",
    copyEmoji: "Emoji kopieren",
    emojiCopied: "Emoji-Zusammenfassung kopiert!",
    challengeWithScore: "Mit diesem Ergebnis direkt einen Freund herausfordern",
    challengeDesc: "Erzeuge aus genau diesen 5 Runden sofort einen Einladungslink — kein erneutes Spielen nötig.",
    challengeNicknameLabel: "Dein Name in der Herausforderung",
    challengeNicknamePlaceholder: "Spieler",
    challengeNicknameError: "Bitte 1–20 normale Zeichen ohne Steuerzeichen eingeben.",
    challengeCreateCopy: "Einladungslink kopieren",
    challengeLinkCopied: "Link kopiert! Schicke ihn direkt an einen Freund.",
    challengeOpenLink: "Herausforderung ansehen",
    challengeUnavailable: "Alle 5 Runden müssen unter 5.000 ms liegen, um einen Link zu erstellen.",
    pbGap: "Nur {delta} ms von deiner persönlichen Bestzeit entfernt!",
    newPb: "Neue persönliche Bestzeit!",
    estRefreshRate: "Display ~{hz} Hz ({frameMs} ms/Frame)",
    smartNextLabel: "Empfohlener nächster Schritt",
    smartNextReasons: {
      early_control: {
        title: "Zu früh gedrückt? Teste deine Impulskontrolle bei 4-fach-Auswahl & Stroop.",
        cta: "Zum Auswahl- & Stroop-Test",
      },
      pb_challenge: {
        title: "Starkes Tempo! Stell dich jetzt der F1-Startampel.",
        cta: "F1-Startampel testen",
      },
      high_spread: {
        title: "Große Schwankung zwischen deinen Runden? Tipps für mehr Konstanz.",
        cta: "Tipps zur Konstanz lesen",
      },
      try_f1: {
        title: "Bereit für Rennstart-Spannung? Reagiere genau beim Erlöschen der 5 roten Lichter.",
        cta: "F1-Startampel spielen",
      },
      try_audio: {
        title: "Schall wird oft schneller verarbeitet als Licht — teste dein Gehör.",
        cta: "Zum Audio-Reaktionstest",
      },
      try_choice: {
        title: "Einfache Klicks gemeistert? Probier 4-fach-Auswahl und Stroop-Interferenz.",
        cta: "Auswahl & Stroop testen",
      },
      try_visual: {
        title: "Mache den 5-Runden-Test auf der Startseite für den Audio-vs.-Visuell-Vergleich.",
        cta: "Zum visuellen Test",
      },
    },
    shareCardHint: "Browser-Messung · Nur auf demselben Gerät vergleichen",
    homeLinkLabel: "Zurück zum 5-Runden-Reaktionstest",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "F1-Startampel",
      shortSummary: "Warte, bis alle fünf roten Lichter leuchten, und reagiere beim Erlöschen.",
      metaTitle: "F1 Reaktionstest — Startampel-Simulator (Lights Out)",
      metaDescription: "Teste deine F1-Startreaktion: Warte auf 5 rote Lichter, reagiere beim Erlöschen, vermeide Fehlstarts und sieh die Strecke bei 300 km/h.",
      h1: "F1 Reaktionstest: Lights Out",
      lead: "Verfolge die fünf roten Startlichter, bleibe in der unberechenbaren Pause ruhig und starte in der Millisekunde, in der alles erlischt.",
      interactive: {
        modeSingle: "1-Start-Sprint",
        modeSeries: "5-Start-Serie",
        idleTitle: "Bereit in der Startaufstellung",
        idleDesc: "Klicken, tippen oder Leertaste drücken, um die 5 Lichter zu starten.",
        waitingTitle: "Halten… auf Erlöschen warten",
        waitingDesc: "Nicht drücken, bevor alle fünf Lichter ausgehen.",
        goTitle: "LICHTER AUS — LOS!",
        goDesc: "Jetzt reagieren!",
        earlyTitle: "FEHLSTART (Jump Start)!",
        earlyDesc: "Zu früh bewegt. Klicken oder Leertaste zum Neustart.",
        interruptedTitle: "Start abgebrochen",
        interruptedDesc: "Fenster hat den Fokus verloren. Für einen sauberen Start neu beginnen.",
        startButton: "Startsequenz starten",
        playAgainButton: "Nochmal starten",
        roundLabel: "Start",
        bestLabel: "Bester Start",
        averageLabel: "Durchschnitt",
        medianLabel: "Median",
        jumpStartsLabel: "Fehlstarts",
        distanceLabel: "Strecke bei 300 km/h",
      },
      sections: [
        {
          title: "So funktioniert die F1-Startampel",
          paragraphs: [
            "Beim stehenden Formel-1-Start leuchten fünf rote Lichterpaare im Sekundentakt nacheinander auf. Sobald alle fünf brennen, hält die Rennleitung eine zufällige Pause, bevor alle Lampen gleichzeitig erlöschen.",
            "Dieser Simulator bildet genau diesen Ablauf nach: fünf Lichter im 1-Sekunden-Takt, gefolgt von einer zufälligen Wartezeit zwischen 0,2 und 3,0 Sekunden. Jede Eingabe davor zählt als Fehlstart.",
          ],
          bullets: [
            "Der 1-Start-Sprint misst einen einzelnen intensiven Rennstart.",
            "Die 5-Start-Serie mittelt fünf gültige Starts für einen stabileren Vergleichswert.",
            "Optionale Signaltöne begleiten die roten Lichter, während das Erlöschen rein visuell bleibt.",
          ],
        },
        {
          title: "Warum Browserzeiten von Cockpit-Telemetrie abweichen",
          paragraphs: [
            "Echte Fahrer lösen Kupplungspaddles am Lenkrad, und Streckensensoren arbeiten ohne Bildschirm-Scanout-Verzögerung. Vergleiche deine Zeiten daher immer auf demselben Bildschirm und Eingabegerät.",
          ],
        },
        {
          title: "Was 200 ms bei 300 km/h bedeuten",
          paragraphs: [
            "Bei 300 km/h (83,3 m/s) legt ein Fahrzeug in nur 200 ms bereits 16,7 Meter zurück. Konstanz ohne Fehlstart ist im Motorsport entscheidend.",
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
          q: "Welche Zeit gilt bei diesem F1-Starttest als gut?",
          a: "Ohne Raten liegen viele Desktop-Nutzer mit Maus oder Leertaste zwischen 200 ms und 280 ms. Konstante Starts ohne Fehlstart sind wertvoller als ein Glückstreffer.",
        },
        {
          q: "Warum dauert die Pause nach dem 5. Licht unterschiedlich lang?",
          a: "Um Takt-Raten zu verhindern, variiert die Haltezeit zufällig zwischen 200 ms und 3.000 ms.",
        },
        {
          q: "Helfen 120-Hz- oder 144-Hz-Monitore beim Ergebnis?",
          a: "Ja, höhere Bildwiederholraten reduzieren die Darstellungsverzögerung um einige Millisekunden gegenüber 60 Hz.",
        },
        {
          q: "Sollte ich den 1-Start-Sprint oder die 5-Start-Serie wählen?",
          a: "Für schnelle Vergleiche eignet sich der Sprint, für echte Konstanz die 5-Start-Serie.",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "Audio-Test",
      shortSummary: "Schließe die Augen, reagiere auf den 1000-Hz-Ton und vergleiche Audio vs. Visuell.",
      metaTitle: "Audio-Reaktionstest — Akustische vs. visuelle Geschwindigkeit",
      metaDescription: "Kostenloser 5-Runden-Audio-Reaktionstest. Reagiere sofort auf den Signalton und vergleiche deine Hör- mit deiner Sehreaktion.",
      h1: "Audio-Reaktionstest",
      lead: "Schließe gern die Augen und drücke sofort, sobald der Signalton erklingt.",
      interactive: {
        testSound: "Ton testen",
        soundReadyHint: "Stelle vorab eine angenehme Lautstärke ein.",
        closeEyesHint: "Tipp: Augen schließen und Finger auf der Leertaste lassen.",
        idleTitle: "Bereit zum Zuhören",
        idleDesc: "5 Runden · Reagiere sofort beim 1000-Hz-Signalton.",
        waitingTitle: "Lauschen… ruhig bleiben",
        waitingDesc: "Warte auf den Ton. Nicht zu früh drücken.",
        goTitle: "TON!",
        goDesc: "Jetzt drücken!",
        earlyTitle: "Zu früh!",
        earlyDesc: "Vor dem Ton gedrückt. Klicken oder Leertaste drücken für neuen Versuch.",
        interruptedTitle: "Test pausiert",
        interruptedDesc: "Tab hat den Fokus verloren. Klicken oder Leertaste für Neustart.",
        startButton: "Audio-Test starten",
        playAgainButton: "Nochmal testen",
        roundLabel: "Runde",
        bestLabel: "Beste Runde",
        averageLabel: "Audio-Schnitt",
        medianLabel: "Median",
        audioVsVisualTitle: "Audio vs. Visuell",
        audioFasterText: "Dein Audio-Schnitt ist {delta} ms schneller als dein letzter visueller Test ({visual} ms).",
        audioSlowerText: "Dein Audio-Schnitt ist {delta} ms langsamer als dein letzter visueller Test ({visual} ms).",
        audioEqualText: "Dein Audio-Schnitt entspricht genau deinem letzten visuellen Test ({visual} ms).",
        noVisualBaselineText: "Mache den 5-Runden-Test auf der Startseite, um deinen Audio-vs.-Visuell-Unterschied freizuschalten.",
        takeVisualTestCta: "Visuellen Test starten",
      },
      sections: [
        {
          title: "Warum akustische Reaktionen oft schneller sind als visuelle",
          paragraphs: [
            "In Experimenten fallen einfache akustische Reaktionszeiten oft 20–50 ms schneller aus als visuelle. Die mechanische Signalumwandlung im Innenohr arbeitet schneller als die photochemische Kaskade der Netzhaut.",
            "Mit kabelgebundenen Kopfhörern umgehst du zudem die Bildwiederhol-Verzögerung des Monitors.",
          ],
        },
        {
          title: "So gelingt eine saubere Messung",
          paragraphs: [
            "Nutze zuerst die Schaltfläche „Ton testen“, damit der Audiopfad deines Systems aktiv ist.",
          ],
          bullets: [
            "Schließe während der Wartezeit die Augen, um visuelle Reize auszublenden.",
            "Verwende möglichst Lautsprecher oder Kabelkopfhörer statt Bluetooth.",
            "Prüfe danach direkt den automatischen Vergleich mit deiner visuellen Historie.",
          ],
        },
        {
          title: "Hinweis zu Bluetooth-Latenz",
          paragraphs: [
            "Kabellose Kopfhörer puffern Audiopakete oft 40–150 ms lang. Falls Audio langsamer wirkt als Visuell, teste mit Kabel oder internem Lautsprecher.",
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
          q: "Warum sollte Audio schneller sein als Visuell?",
          a: "Die mechanische Schallwandlung im Ohr ist schneller als die photochemische Verarbeitung im Auge und spart bei niedriger Audio-Latenz oft 20–50 ms.",
        },
        {
          q: "Warum ist mein Audio-Wert langsamer als mein visueller Wert?",
          a: "Bluetooth-Kopfhörer oder externe Audio-Interfaces fügen häufig 50–200 ms Pufferlatenz hinzu.",
        },
        {
          q: "Kann ich währenddessen die Augen schließen?",
          a: "Ja, starte den Test und drücke bei geschlossenen Augen die Leertaste, sobald der Ton ertönt.",
        },
        {
          q: "Wie funktioniert der Audio-vs.-Visuell-Vergleich?",
          a: "Er liest deinen lokal gespeicherten 5-Runden-Verlauf der Startseite aus und berechnet den exakten Millisekunden-Unterschied.",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "Auswahl & Stroop",
      shortSummary: "4-fach-Auswahlreaktion (Hick’sches Gesetz) oder Stroop-Farb-Wort-Interferenz.",
      metaTitle: "Auswahlreaktionstest & Stroop-Test — 4-Tasten-Speed",
      metaDescription: "Miss 4-fach-Auswahlreaktion und Stroop-Interferenz in 10 Runden. Bedienung per Maus, Touch, 1–4, WASD oder Pfeiltasten.",
      h1: "Auswahlreaktions- & Stroop-Test",
      lead: "Wähle schnell die richtige von vier Farben — oder wechsle in den Stroop-Modus und ignoriere irreführende Farbwörter.",
      interactive: {
        standardLabel: "4-fach-Auswahl (Hick)",
        stroopLabel: "Stroop-Interferenz",
        standardHint: "Klicke das aufleuchtende Farbfeld oder drücke 1–4 / Pfeile / WASD.",
        stroopHint: "Wähle die TINTENFARBE des Wortes, nicht die Wortbedeutung!",
        idleTitle: "10-Runden-Entscheidungstest",
        idleDesc: "Misst Entscheidungsgeschwindigkeit zusammen mit Treffsicherheit.",
        waitingTitle: "Auf Signal warten…",
        waitingDesc: "Finger bereit über 1–4 oder den Feldern halten.",
        goTitle: "Wählen!",
        goDesc: "Passende Farbe wählen.",
        earlyTitle: "Zu früh gedrückt",
        earlyDesc: "Vor Erscheinen des Signals gedrückt.",
        wrongTitle: "Falsche Wahl",
        timeoutTitle: "Zeit abgelaufen",
        interruptedTitle: "Lauf abgebrochen",
        interruptedDesc: "Fokus verloren. Starte für ein komplettes 10-Runden-Ergebnis neu.",
        startButton: "10-Runden-Test starten",
        playAgainButton: "Nochmal spielen",
        roundLabel: "Runde",
        bestLabel: "Bester Treffer",
        averageLabel: "Treffer-Schnitt",
        medianLabel: "Median",
        accuracyLabel: "Genauigkeit",
        earlyLabel: "Zu früh",
        wrongLabel: "Falsch",
        congruentLabel: "Kongruent",
        incongruentLabel: "Inkongruent",
        interferenceLabel: "Stroop-Interferenz",
        colorNames: {
          red: "ROT",
          blue: "BLAU",
          green: "GRÜN",
          amber: "GELB",
        },
      },
      sections: [
        {
          title: "Einfach- vs. Auswahlreaktion (Hick’sches Gesetz)",
          paragraphs: [
            "Bei der einfachen Reaktion gibt es nur einen Reiz und eine Taste. Bei der 4-fach-Auswahl musst du zuerst erkennen, welches Signal erscheint, und die passende Antwort wählen.",
            "Nach dem Hick’schen Gesetz (1952) wächst die Entscheidungszeit logarithmisch mit der Anzahl der Optionen — meist 100–250 ms länger als beim einfachen Klick.",
          ],
        },
        {
          title: "Wie der Stroop-Modus kognitive Kontrolle prüft",
          paragraphs: [
            "Wenn „ROT“ in blauer Schrift steht, muss dein Gehirn das automatische Lesen unterdrücken und die Schriftfarbe auswählen.",
            "Die Differenz zwischen kongruenten und inkongruenten Runden zeigt deine persönliche Stroop-Interferenz in Millisekunden.",
          ],
        },
        {
          title: "Genauigkeit vor blinder Geschwindigkeit",
          paragraphs: [
            "Raten senkt die Trefferquote. Der Durchschnitt zählt nur korrekte Antworten; lies Geschwindigkeit und Genauigkeit immer zusammen.",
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
          q: "Warum ist die 4-fach-Auswahl langsamer als der Startseiten-Test?",
          a: "Erkennung und Auswahl unter vier Optionen kosten gemäß Hick’schem Gesetz typischerweise 100–250 ms zusätzlich.",
        },
        {
          q: "Welche Tasten funktionieren?",
          a: "Beide Modi unterstützen 1–4 sowie Maus/Touch. Im 4-fach-Modus funktionieren zusätzlich Pfeiltasten und WASD.",
        },
        {
          q: "Was bedeutet der Stroop-Interferenzwert?",
          a: "Es ist der Zeitunterschied zwischen widersprüchlichen und übereinstimmenden Runden in Millisekunden.",
        },
        {
          q: "Sind die Felder auch bei Farbsehschwäche unterscheidbar?",
          a: "Ja, jedes Feld trägt ein eigenes Symbol, die Ziffer 1–4 und einen klaren Farbnamen.",
        },
      ],
    },
  },
};
