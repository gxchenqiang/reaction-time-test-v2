import { ModeLocaleBundle } from "../types";

export const fr: ModeLocaleBundle = {
  lang: "fr",
  dock: {
    ariaLabel: "Modes de test de réaction",
    classic: "Classique (5 essais)",
    f1: "Feux de départ F1",
    audio: "Test audio",
    choice: "Choix & Stroop",
    challenge: "Défi entre amis",
    reflex: "Test réflexe",
  },
  ui: {
    discoverTitle: "Plus de façons de tester votre temps de réaction",
    discoverSubtitle: "Changez de sens ou passez aux décisions rapides — directement dans votre navigateur sans inscription.",
    soundOn: "Son activé",
    soundOff: "Son coupé",
    autoNext: "Enchaînement auto",
    autoNextOn: "Enchaînement auto actif",
    autoNextCountdown: "Essai suivant automatique…",
    median: "Médiane",
    range: "Écart",
    copyImage: "Copier l’image",
    imageCopied: "Image copiée dans le presse-papiers !",
    imageCopyFallback: "Presse-papiers indisponible — PNG téléchargé.",
    copyEmoji: "Copier Emoji",
    emojiCopied: "Résumé Emoji copié !",
    challengeWithScore: "Défier un ami avec ce score exact",
    challengeDesc: "Transformez ces 5 essais en lien d’invitation immédiat, sans devoir rejouer.",
    challengeNicknameLabel: "Votre pseudo pour le défi",
    challengeNicknamePlaceholder: "Joueur",
    challengeNicknameError: "Utilisez 1 à 20 caractères normaux sans caractères de contrôle.",
    challengeCreateCopy: "Copier le lien du défi",
    challengeLinkCopied: "Lien copié ! Envoyez-le à un ami.",
    challengeOpenLink: "Ouvrir le défi",
    challengeUnavailable: "Réussissez les 5 essais sous 5 000 ms pour créer un lien de défi.",
    pbGap: "À seulement {delta} ms de votre record personnel !",
    newPb: "Nouveau record personnel !",
    estRefreshRate: "Écran ~{hz} Hz ({frameMs} ms/image)",
    smartNextLabel: "Étape suivante recommandée",
    smartNextReasons: {
      early_control: {
        title: "Départ anticipé ? Testez votre contrôle avec le mode Choix & Stroop.",
        cta: "Essayer Choix & Stroop",
      },
      pb_challenge: {
        title: "Rythme fulgurant ! Passez sur la grille de départ F1.",
        cta: "Tester les feux F1",
      },
      high_spread: {
        title: "Écart important entre vos essais ? Découvrez comment stabiliser vos temps.",
        cta: "Lire les conseils",
      },
      try_f1: {
        title: "Envie de tester un départ de Grand Prix ? Réagissez dès l’extinction des 5 feux.",
        cta: "Jouer aux feux F1",
      },
      try_audio: {
        title: "L’ouïe réagit souvent plus vite que la vue — comparez vos deux sens.",
        cta: "Essayer le test audio",
      },
      try_choice: {
        title: "Clic simple maîtrisé ? Ajoutez 4 choix ou l’effet Stroop.",
        cta: "Essayer Choix & Stroop",
      },
      try_visual: {
        title: "Faites le test visuel en 5 essais à l’accueil pour comparer audio et visuel.",
        cta: "Faire le test visuel",
      },
    },
    shareCardHint: "Mesure navigateur · Comparer uniquement sur le même appareil",
    homeLinkLabel: "Retour au test visuel en 5 essais",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "Feux F1",
      shortSummary: "Attendez l’allumage des cinq feux rouges et réagissez dès qu’ils s’éteignent.",
      metaTitle: "Test de temps de réaction F1 — Simulateur de départ",
      metaDescription: "Testez votre temps de départ F1 : attendez les 5 feux rouges, réagissez à l’extinction, évitez le faux départ et mesurez la distance à 300 km/h.",
      h1: "Test de temps de réaction F1 : Extinction des feux",
      lead: "Observez les cinq feux rouges s’allumer, résistez à la pause aléatoire et réagissez à la milliseconde où tout s’éteint.",
      interactive: {
        modeSingle: "Sprint 1 départ",
        modeSeries: "Série 5 départs",
        idleTitle: "Prêt sur la grille",
        idleDesc: "Cliquez, touchez ou appuyez sur Espace pour lancer la séquence des 5 feux.",
        waitingTitle: "Maintenez… attendez l’extinction",
        waitingDesc: "N’appuyez pas avant que les cinq feux ne s’éteignent.",
        goTitle: "FEUX ÉTEINTS — PARTEZ !",
        goDesc: "Réagissez maintenant !",
        earlyTitle: "FAUX DÉPART !",
        earlyDesc: "Vous avez bougé avant l’extinction. Cliquez ou Espace pour recommencer.",
        interruptedTitle: "Départ annulé",
        interruptedDesc: "La fenêtre a perdu le focus. Relancez pour une mesure propre.",
        startButton: "Lancer la procédure",
        playAgainButton: "Rejouer",
        roundLabel: "Départ",
        bestLabel: "Meilleur départ",
        averageLabel: "Moyenne",
        medianLabel: "Médiane",
        jumpStartsLabel: "Faux départs",
        distanceLabel: "Distance à 300 km/h",
      },
      sections: [
        {
          title: "Comment fonctionne la procédure de départ F1 ?",
          paragraphs: [
            "Lors d’un départ arrêté en Formule 1, cinq paires de feux rouges s’allument l’une après l’autre toutes les secondes. Une fois les cinq allumées, la direction de course marque une pause aléatoire avant de tout éteindre simultanément.",
            "Ce simulateur reproduit ce rythme : cinq allumages suivis d’une attente aléatoire de 0,2 à 3,0 secondes. Toute action anticipée déclenche un faux départ.",
          ],
          bullets: [
            "Le Sprint 1 départ mesure un unique départ sous pression.",
            "La Série 5 départs calcule la moyenne de cinq départs valides.",
            "Les bips sonores accompagnent l’allumage, puis l’extinction reste silencieuse pour tester la vue pure.",
          ],
        },
        {
          title: "Pourquoi un test navigateur diffère de la télémétrie F1",
          paragraphs: [
            "Un pilote relâche une palette d’embrayage et les capteurs de piste ne subissent pas le rafraîchissement d’un écran grand public. Comparez toujours vos scores sur le même appareil.",
          ],
        },
        {
          title: "Que représentent 200 ms à 300 km/h ?",
          paragraphs: [
            "À 300 km/h (83,3 m/s), une voiture parcourt 16,7 mètres en seulement 200 ms. La régularité sans faux départ est donc décisive.",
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
          q: "Quel est un bon temps sur ce test de départ F1 ?",
          a: "Sans anticiper au hasard, beaucoup de joueurs obtiennent entre 200 ms et 280 ms à la souris ou avec Espace. Enchaîner sous 210 ms sans faux départ est excellent.",
        },
        {
          q: "Pourquoi le délai après le 5e feu change-t-il à chaque fois ?",
          a: "Pour éviter de deviner un rythme fixe, la pause varie aléatoirement entre 200 ms et 3 000 ms.",
        },
        {
          q: "Un écran 120 Hz ou 144 Hz améliore-t-il le score ?",
          a: "Oui, il réduit de quelques millisecondes le délai d’affichage par rapport à un écran 60 Hz.",
        },
        {
          q: "Sprint 1 départ ou Série 5 départs ?",
          a: "Choisissez le sprint pour un essai rapide, et la série de 5 pour mesurer votre régularité réelle.",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "Test audio",
      shortSummary: "Fermez les yeux, écoutez le bip 1000 Hz et comparez votre ouïe à votre vue.",
      metaTitle: "Test de réaction audio — Vitesse auditive vs visuelle",
      metaDescription: "Test de réaction auditive gratuit en 5 essais. Réagissez dès le signal sonore et comparez directement avec votre historique visuel.",
      h1: "Test de temps de réaction audio",
      lead: "Fermez les yeux si vous le souhaitez et appuyez dès que vous entendez le signal sonore.",
      interactive: {
        testSound: "Tester le son",
        soundReadyHint: "Réglez un volume confortable avant de commencer.",
        closeEyesHint: "Astuce : fermez les yeux avec le doigt sur Espace pour vous concentrer sur le son.",
        idleTitle: "Prêt à écouter",
        idleDesc: "5 essais · Réagissez dès que retentit le ton à 1000 Hz.",
        waitingTitle: "À l’écoute… restez immobile",
        waitingDesc: "Attendez le signal sonore avant d’appuyer.",
        goTitle: "SON !",
        goDesc: "Appuyez maintenant !",
        earlyTitle: "Trop tôt !",
        earlyDesc: "Vous avez appuyé avant le bip. Cliquez ou Espace pour réessayer.",
        interruptedTitle: "Test en pause",
        interruptedDesc: "L’onglet a perdu le focus. Relancez l’essai.",
        startButton: "Démarrer le test audio",
        playAgainButton: "Recommencer",
        roundLabel: "Essai",
        bestLabel: "Meilleur",
        averageLabel: "Moyenne audio",
        medianLabel: "Médiane",
        audioVsVisualTitle: "Comparaison Audio vs Visuel",
        audioFasterText: "Votre moyenne audio est {delta} ms plus rapide que votre dernier test visuel ({visual} ms).",
        audioSlowerText: "Votre moyenne audio est {delta} ms plus lente que votre dernier test visuel ({visual} ms).",
        audioEqualText: "Votre moyenne audio est identique à votre dernier test visuel ({visual} ms).",
        noVisualBaselineText: "Faites le test visuel en 5 essais sur l’accueil pour débloquer la comparaison Audio vs Visuel.",
        takeVisualTestCta: "Faire le test visuel",
      },
      sections: [
        {
          title: "Pourquoi l’ouïe réagit souvent plus vite que la vue",
          paragraphs: [
            "Dans les études cognitives, la réaction auditive simple est souvent 20 à 50 ms plus rapide que la réaction visuelle simple. La transduction mécanique de l’oreille interne est plus courte que la cascade photochimique de la rétine.",
            "Avec un casque filaire, le son contourne aussi la latence de rafraîchissement de l’écran.",
          ],
        },
        {
          title: "Obtenir une mesure fiable",
          paragraphs: [
            "Cliquez d’abord sur « Tester le son » pour réveiller la sortie audio de votre appareil.",
          ],
          bullets: [
            "Fermer les yeux aide à éliminer toute distraction visuelle.",
            "Privilégiez un casque filaire ou les haut-parleurs intégrés plutôt que le Bluetooth.",
            "Comparez ensuite le résultat avec votre score visuel enregistré localement.",
          ],
        },
        {
          title: "Attention à la latence Bluetooth",
          paragraphs: [
            "Les écouteurs sans fil mettent en mémoire tampon le flux audio, ajoutant souvent 40 à 150 ms de délai.",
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
          q: "De combien l’audio est-il plus rapide que le visuel ?",
          a: "En filaire, on observe souvent 20 à 50 ms d’avance, selon les individus et le matériel.",
        },
        {
          q: "Pourquoi mon score audio est-il plus lent que le visuel ?",
          a: "Le Bluetooth ajoute fréquemment 50 à 200 ms de mise en mémoire tampon audio.",
        },
        {
          q: "Puis-je fermer les yeux pendant le test ?",
          a: "Oui, gardez le doigt sur Espace et écoutez simplement le signal.",
        },
        {
          q: "Comment fonctionne la comparaison Audio vs Visuel ?",
          a: "Elle lit votre historique local du test visuel en 5 essais sur ce même navigateur.",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "Choix & Stroop",
      shortSummary: "Test à 4 choix (loi de Hick) et mode interférence couleur-mot de Stroop.",
      metaTitle: "Test de réaction à choix & Test de Stroop — 4 touches",
      metaDescription: "Mesurez votre temps de réaction à 4 choix et l’effet Stroop en 10 essais. Souris, tactile, 1–4, WASD et flèches pris en charge.",
      h1: "Test de réaction à choix & Stroop",
      lead: "Sélectionnez rapidement la bonne couleur parmi quatre options, ou passez en mode Stroop et ignorez le sens du mot.",
      interactive: {
        standardLabel: "4 choix (Loi de Hick)",
        stroopLabel: "Interférence Stroop",
        standardHint: "Cliquez sur la case colorée ou utilisez 1–4 / Flèches / WASD.",
        stroopHint: "Choisissez la COULEUR DE L’ENCRE du mot, et non ce qui est écrit !",
        idleTitle: "Test de décision en 10 essais",
        idleDesc: "Évalue à la fois la rapidité et la précision de sélection.",
        waitingTitle: "Attendez le signal…",
        waitingDesc: "Gardez les doigts prêts sur 1–4 ou les tuiles.",
        goTitle: "Choisissez !",
        goDesc: "Sélectionnez la couleur correspondante.",
        earlyTitle: "Trop tôt",
        earlyDesc: "Appuyé avant l’affichage du signal.",
        wrongTitle: "Mauvais choix",
        timeoutTitle: "Temps écoulé",
        interruptedTitle: "Série interrompue",
        interruptedDesc: "Perte de focus détectée. Recommencez pour un score sur 10 essais.",
        startButton: "Démarrer les 10 essais",
        playAgainButton: "Rejouer",
        roundLabel: "Essai",
        bestLabel: "Meilleure touche",
        averageLabel: "Moyenne des réussites",
        medianLabel: "Médiane",
        accuracyLabel: "Précision",
        earlyLabel: "Trop tôt",
        wrongLabel: "Erreurs",
        congruentLabel: "Congruent",
        incongruentLabel: "Incongruent",
        interferenceLabel: "Coût Stroop",
        colorNames: {
          red: "ROUGE",
          blue: "BLEU",
          green: "VERT",
          amber: "JAUNE",
        },
      },
      sections: [
        {
          title: "Réaction simple vs réaction à choix (Loi de Hick)",
          paragraphs: [
            "Un test simple n’a qu’un signal et une action. À 4 choix, il faut d’abord identifier le stimulus puis sélectionner la réponse correspondante.",
            "D’après la loi de Hick (1952), le temps de décision augmente de façon logarithmique avec le nombre d’options, ajoutant typiquement 100 à 250 ms.",
          ],
        },
        {
          title: "L’effet Stroop : inhiber la lecture automatique",
          paragraphs: [
            "Lorsque le mot « ROUGE » s’affiche en bleu, le cerveau doit inhiber la lecture automatique pour sélectionner la couleur bleue.",
            "L’écart entre essais congruents et incongruents mesure votre coût d’interférence en millisecondes.",
          ],
        },
        {
          title: "Précision et vitesse vont de pair",
          paragraphs: [
            "Seuls les essais corrects comptent dans la moyenne. Lisez toujours le pourcentage de précision avec le temps en millisecondes.",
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
          q: "Pourquoi le test à 4 choix est-il plus lent que le test simple ?",
          a: "L’identification du signal et le choix de la touche ajoutent en moyenne 100 à 250 ms selon la loi de Hick.",
        },
        {
          q: "Quelles touches clavier fonctionnent ?",
          a: "Les touches 1–4 et le clic/tactile fonctionnent dans les deux modes ; les flèches et WASD fonctionnent aussi en mode 4 choix.",
        },
        {
          q: "Que mesure le coût Stroop ?",
          a: "La différence en millisecondes entre les essais conflictuels et les essais cohérents.",
        },
        {
          q: "Les boutons sont-ils accessibles en cas de daltonisme ?",
          a: "Oui, chaque bouton combine une icône géométrique distincte, un chiffre (1–4) et le nom de la couleur.",
        },
      ],
    },
  },
};
