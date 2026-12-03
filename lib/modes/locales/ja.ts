import { ModeLocaleBundle } from "../types";

export const ja: ModeLocaleBundle = {
  lang: "ja",
  dock: {
    ariaLabel: "反応速度テストモード",
    classic: "クラシック 5回",
    f1: "F1 スタート灯",
    audio: "聴覚テスト",
    choice: "選択・ストループ",
    challenge: "フレンド対戦",
    reflex: "反射抑制テスト",
  },
  ui: {
    discoverTitle: "さまざまな反応速度テストモード",
    discoverSubtitle: "感覚や判断タスクを切り替えて測定でき、登録不要ですぐに挑戦できます。",
    soundOn: "サウンド ON",
    soundOff: "サウンド OFF",
    autoNext: "自動進行",
    autoNextOn: "自動進行オン",
    autoNextCountdown: "次のラウンドを自動開始しています…",
    median: "中央値",
    range: "ばらつき幅",
    copyImage: "画像をコピー",
    imageCopied: "結果画像をクリップボードにコピーしました！",
    imageCopyFallback: "コピー非対応のため PNG 画像を保存しました。",
    copyEmoji: "絵文字をコピー",
    emojiCopied: "絵文字レポートをコピーしました！",
    challengeWithScore: "このスコアでそのまま友達に挑戦する",
    challengeDesc: "やり直す必要はありません。今の5ラウンド結果から対戦リンクを作成します。",
    challengeNicknameLabel: "対戦に表示する名前",
    challengeNicknamePlaceholder: "プレイヤー",
    challengeNicknameError: "制御文字を含まない1〜20文字で入力してください。",
    challengeCreateCopy: "挑戦リンクをコピー",
    challengeLinkCopied: "挑戦リンクをコピーしました！友達に送ってみましょう。",
    challengeOpenLink: "挑戦ページを開く",
    challengeUnavailable: "5ラウンドすべてが 5,000 ms 未満の場合に挑戦リンクを作成できます。",
    pbGap: "自己ベストまであと {delta} ms！",
    newPb: "自己ベスト更新！",
    estRefreshRate: "表示 約{hz}Hz（1フレーム {frameMs} ms）",
    smartNextLabel: "おすすめ次のテスト",
    smartNextReasons: {
      early_control: {
        title: "フライングしましたか？4択やストループ課題で制御力を試しましょう。",
        cta: "選択反応テストへ",
      },
      pb_challenge: {
        title: "絶好調です！F1の5灯消灯スタートに挑戦してみましょう。",
        cta: "F1スタート灯を試す",
      },
      high_spread: {
        title: "ラウンドごとの差が大きいときは、安定性を高めるコツをチェック。",
        cta: "改善ガイドを読む",
      },
      try_f1: {
        title: "レースの緊張感を体験したいなら F1 スタート灯テストがおすすめです。",
        cta: "F1スタート灯を遊ぶ",
      },
      try_audio: {
        title: "聴覚は視覚より速く反応する傾向があります。耳の速さも測ってみましょう。",
        cta: "聴覚テストを試す",
      },
      try_choice: {
        title: "単純反応に慣れたら、4択判断やストループ干渉に挑戦しましょう。",
        cta: "選択・ストループへ",
      },
      try_visual: {
        title: "ホームで5回の視覚テストを行うと、聴覚と視覚の差分が表示されます。",
        cta: "視覚テストを受ける",
      },
    },
    shareCardHint: "ブラウザ実測値 · 同一端末での比較を推奨",
    homeLinkLabel: "5ラウンド視覚反応テストに戻る",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "F1 スタート灯",
      shortSummary: "5つの赤ランプが順に点灯し、一斉消灯する瞬間に反応します。",
      metaTitle: "F1 反応速度テスト — スタートライト消灯シミュレーター",
      metaDescription: "F1の5連赤信号消灯スタートを再現した反応速度テスト。1回スプリントと5回連続モード、フライング判定、時速300kmでの進行距離換算に対応。",
      h1: "F1 反応速度テスト：ライツアウト",
      lead: "5つの赤ランプが1秒ごとに点灯し、ランダムな待ち時間のあと一斉に消える瞬間に反応してください。",
      interactive: {
        modeSingle: "1回スプリント",
        modeSeries: "5回連続",
        idleTitle: "グリッド待機完了",
        idleDesc: "クリック・タップ・Spaceキーで5連赤ランプを開始します。",
        waitingTitle: "集中… 消灯まで待って",
        waitingDesc: "すべての赤ランプが消える前に押さないでください。",
        goTitle: "消灯！GO！",
        goDesc: "今すぐ反応！",
        earlyTitle: "フライング（Jump Start）！",
        earlyDesc: "消灯前に反応しました。クリックまたはSpaceでやり直せます。",
        interruptedTitle: "スタート中断",
        interruptedDesc: "ウィンドウのフォーカスが外れました。もう一度開始してください。",
        startButton: "スタート手順を開始",
        playAgainButton: "もう一度スタート",
        roundLabel: "スタート",
        bestLabel: "最速スタート",
        averageLabel: "平均",
        medianLabel: "中央値",
        jumpStartsLabel: "フライング数",
        distanceLabel: "300 km/h 進行距離",
      },
      sections: [
        {
          title: "F1 スタートライトの仕組み",
          paragraphs: [
            "F1のスタンディングスタートでは、5組の赤ランプが1秒間隔で順番に点灯します。5つすべてが点灯した後、予測できないランダムな待機時間を経て一斉に消灯します。",
            "本ツールも同じ流れを再現し、5灯点灯後に0.2〜3.0秒のランダム保持を経て同時に消灯します。消灯前の操作はフライングとして判定されます。",
          ],
          bullets: [
            "1回スプリントは一発勝負のスタート反応を計測します。",
            "5回連続モードは5回の平均を取り、安定した実力を測れます。",
            "サウンドON時は各点灯時にビープ音が鳴り、消灯時は無音で純粋な視覚反応を測ります。",
          ],
        },
        {
          title: "ブラウザ計測と実車テレメトリの違い",
          paragraphs: [
            "実際のF1ドライバーはステアリングのクラッチパドルを離し、専用計測器は画面リフレッシュ遅延の影響を受けません。自分のモニターと入力機器を固定して変化を見るのが最適です。",
          ],
        },
        {
          title: "時速300kmでの200msとは",
          paragraphs: [
            "時速300km（秒速83.3m）で走行中、わずか200msの間にマシンは16.7m進みます。フライングを防ぎつつ反応のばらつきを抑えることが重要です。",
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
          q: "このF1テストで速い目安は何msですか？",
          a: "見切り発車なしで、一般的なマウスやSpaceキーでは200〜280ms程度が多くなります。フライングなしで210ms未満を安定して出せれば非常に鋭い反応です。",
        },
        {
          q: "5灯目が点いてから消えるまでの時間が毎回違うのはなぜですか？",
          a: "タイミングを暗記したフライングを防ぐため、200ms〜3,000msの間でランダムに保持時間を変えています。",
        },
        {
          q: "120Hzや144Hzのモニターはスコアに影響しますか？",
          a: "はい。60Hzパネルより画面描画遅延が数ミリ秒短くなりますが、入力機器やブラウザ側の処理時間も関係します。",
        },
        {
          q: "1回スプリントと5回連続のどちらがおすすめですか？",
          a: "手軽に1回試すならスプリント、調子の安定度を確かめたいなら5回連続がおすすめです。",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "聴覚テスト",
      shortSummary: "目を閉じて1000 Hzの音に反応し、視覚テスト結果との差を比較できます。",
      metaTitle: "聴覚反応速度テスト — 音と視覚の反応時間比較",
      metaDescription: "無料5ラウンド聴覚反応速度テスト。ビープ音が鳴った瞬間に反応し、保存された視覚テスト平均とのミリ秒差を自動表示します。",
      h1: "聴覚反応速度テスト",
      lead: "目を閉じても構いません。1000 Hzの合図音が鳴った瞬間に反応してください。",
      interactive: {
        testSound: "音を確認する",
        soundReadyHint: "開始前に聴きやすい音量へ調整してください。",
        closeEyesHint: "ヒント：開始後、目を閉じてSpaceキーに指を置いて待つこともできます。",
        idleTitle: "聴覚テスト準備完了",
        idleDesc: "全5ラウンド · 1000 Hzの音が鳴ったら即座に反応してください。",
        waitingTitle: "音を待っています…",
        waitingDesc: "音が鳴るまで押さないでください。",
        goTitle: "音が出ました！",
        goDesc: "今すぐ押してください！",
        earlyTitle: "フライングです！",
        earlyDesc: "音が鳴る前に押しました。クリックまたはSpaceでこのラウンドをやり直せます。",
        interruptedTitle: "テスト中断",
        interruptedDesc: "フォーカスが外れました。クリックまたはSpaceで再開してください。",
        startButton: "聴覚テストを開始",
        playAgainButton: "もう一度測る",
        roundLabel: "ラウンド",
        bestLabel: "最速",
        averageLabel: "聴覚平均",
        medianLabel: "中央値",
        audioVsVisualTitle: "聴覚 vs 視覚 比較",
        audioFasterText: "聴覚の平均は直近の視覚テスト（{visual} ms）より {delta} ms 速い結果です。",
        audioSlowerText: "聴覚の平均は直近の視覚テスト（{visual} ms）より {delta} ms 遅い結果です。",
        audioEqualText: "聴覚の平均と直近の視覚テスト（{visual} ms）は同じ速度です。",
        noVisualBaselineText: "ホームで5回視覚テストを完了すると、聴覚と視覚の速度差がここに表示されます。",
        takeVisualTestCta: "視覚テストを受ける",
      },
      sections: [
        {
          title: "なぜ音への反応は視覚より速いことが多いのか",
          paragraphs: [
            "認知実験では、単純聴覚反応は単純視覚反応より約20〜50ms速い傾向があります。内耳の機械的な変換が網膜の光化学反応より短時間で脳へ伝わるためです。",
            "また有線オーディオ環境ではディスプレイの描画遅延を受けない点も有利に働きます。",
          ],
        },
        {
          title: "正確な計測のコツ",
          paragraphs: [
            "まず「音を確認する」ボタンを押して音声出力を立ち上げてから始めてください。Bluetoothイヤホンではなく有線イヤホンや本体スピーカーを推奨します。",
          ],
          bullets: [
            "待機中に目を閉じると視覚的な注意散漫を防げます。",
            "Bluetooth機器は無線バッファにより40〜150msの遅延が加わることがあります。",
            "終了後の比較パネルで視覚テストとのミリ秒差を確認できます。",
          ],
        },
        {
          title: "Bluetooth遅延の注意点",
          paragraphs: [
            "聴覚スコアが視覚より極端に遅い場合、ワイヤレスイヤホンの音声バッファ遅延が影響している可能性が高いです。",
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
          q: "聴覚反応は視覚反応よりどのくらい速いですか？",
          a: "有線環境では20〜50ms程度速いのが一般的ですが、個人差や音声機器の遅延によって変わります。",
        },
        {
          q: "なぜ聴覚テストの方が遅く出ることがあるのですか？",
          a: "Bluetoothイヤホンや外部オーディオ機器のバッファ遅延（50〜200ms）が主な原因です。有線接続や本体スピーカーでお試しください。",
        },
        {
          q: "先に視覚テストを受ける必要はありますか？",
          a: "いいえ、単独で測定できます。同じブラウザに視覚履歴があれば自動で比較が表示されます。",
        },
        {
          q: "音の発生タイミングはどう計測していますか？",
          a: "Web Audio APIで1000 Hzトーンを開始した瞬間に performance.now() で経過時間を計測しています。",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "選択・ストループ",
      shortSummary: "4択選択反応（ヒックの法則）とストループ色干渉テストを切り替えられます。",
      metaTitle: "選択反応時間テスト & ストループテスト — 4キー判断速度",
      metaDescription: "全10問の4択反応時間とストループ干渉テスト。クリック・1〜4・WASD・矢印キーに対応し、正答率と反応速度を同時に分析します。",
      h1: "選択反応時間・ストループテスト",
      lead: "4つの選択肢から正しい色を素早く選ぶか、ストループモードで文字の意味に惑わされず文字色を選んでください。",
      interactive: {
        standardLabel: "4択選択（ヒックの法則）",
        stroopLabel: "ストループ干渉",
        standardHint: "光った色のタイルをクリックするか、1–4 / 矢印キー / WASDを押してください。",
        stroopHint: "文字の意味ではなく、文字の「インクの色」に対応するボタンを押してください！",
        idleTitle: "10問判断スピードテスト",
        idleDesc: "判断の速さと正確さのバランスを測ります。",
        waitingTitle: "表示を待っています…",
        waitingDesc: "1–4キーまたはタイルの上で待機してください。",
        goTitle: "選択！",
        goDesc: "対応する色を選んでください。",
        earlyTitle: "フライング",
        earlyDesc: "表示前にキーが押されました。",
        wrongTitle: "不正解",
        timeoutTitle: "時間切れ",
        interruptedTitle: "テスト中断",
        interruptedDesc: "フォーカスが外れたため中断しました。最初からやり直してください。",
        startButton: "10問テストを開始",
        playAgainButton: "もう一度挑戦",
        roundLabel: "問目",
        bestLabel: "最速正解",
        averageLabel: "正解平均",
        medianLabel: "中央値",
        accuracyLabel: "正答率",
        earlyLabel: "フライング",
        wrongLabel: "誤答",
        congruentLabel: "一致条件",
        incongruentLabel: "不一致条件",
        interferenceLabel: "ストループ干渉差",
        colorNames: {
          red: "赤",
          blue: "青",
          green: "緑",
          amber: "黄",
        },
      },
      sections: [
        {
          title: "単純反応と選択反応の違い（ヒックの法則）",
          paragraphs: [
            "単純反応は1つの合図に1つの操作で応じます。4択選択反応では、4種類の合図から出たものを識別し、対応するボタンを選択する必要があります。",
            "ヒックの法則（1952年）のとおり、選択肢が増えるほど判断時間は対数的に長くなり、通常は単純クリックより100〜250msほど遅くなります。",
          ],
        },
        {
          title: "ストループ色干渉とは",
          paragraphs: [
            "青い文字で「赤」と書かれた場合、文字を読む自動処理を抑制し、実際の文字色（青）を選ぶ必要があります。",
            "一致試行と不一致試行の平均時間の差から、認知干渉コスト（ms）を算出します。",
          ],
        },
        {
          title: "正答率と速度をセットで確認",
          paragraphs: [
            "当てずっぽうで連打すると誤答が増えます。平均時間は正解した試行のみから計算されるため、正答率と併せて確認してください。",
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
          q: "なぜ4択テストはホームのテストより遅くなるのですか？",
          a: "どの色かを識別し対応キーを選ぶ処理が加わるため（ヒックの法則）、単純反応より100〜250msほど長くなります。",
        },
        {
          q: "どのキーボード操作に対応していますか？",
          a: "どちらのモードも1〜4キーとクリック/タップに対応し、4択モードでは矢印キーとWASDも使えます。",
        },
        {
          q: "ストループ干渉差は何を示していますか？",
          a: "不一致試行と一致試行の反応時間の差です。小さいほど視覚情報の干渉を抑えて切り替えられています。",
        },
        {
          q: "色覚特性があっても判別できますか？",
          a: "はい。各ボタンに異なる図形アイコン・1〜4番号・色名ラベルを併記しています。",
        },
      ],
    },
  },
};
