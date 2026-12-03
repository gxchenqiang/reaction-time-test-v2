import { ModeLocaleBundle } from "../types";

export const ko: ModeLocaleBundle = {
  lang: "ko",
  dock: {
    ariaLabel: "반응 속도 테스트 모드",
    classic: "클래식 5회",
    f1: "F1 출발등",
    audio: "청각 테스트",
    choice: "선택 · 스트룹",
    challenge: "친구 대결",
    reflex: "시각 억제 테스트",
  },
  ui: {
    discoverTitle: "다양한 반응 속도 테스트 모드",
    discoverSubtitle: "감각과 판단 모드를 바꿔 테스트하고 가입 없이 바로 기록을 비교해 보세요.",
    soundOn: "사운드 켜짐",
    soundOff: "사운드 꺼짐",
    autoNext: "자동 진행",
    autoNextOn: "자동 진행 켜짐",
    autoNextCountdown: "다음 라운드가 곧 시작됩니다…",
    median: "중앙값",
    range: "편차 범위",
    copyImage: "이미지 복사",
    imageCopied: "결과 이미지가 클립보드에 복사되었습니다!",
    imageCopyFallback: "클립보드 복사를 지원하지 않아 PNG 파일로 저장했습니다.",
    copyEmoji: "이모지 복사",
    emojiCopied: "이모지 요약이 복사되었습니다!",
    challengeWithScore: "이 기록으로 바로 친구에게 도전장 보내기",
    challengeDesc: "다시 플레이할 필요 없이 방금 완료한 5라운드 점수로 대결 링크를 만듭니다.",
    challengeNicknameLabel: "도전장에 표시할 닉네임",
    challengeNicknamePlaceholder: "플레이어",
    challengeNicknameError: "제어 문자를 제외한 1~20자를 입력해 주세요.",
    challengeCreateCopy: "도전 링크 복사",
    challengeLinkCopied: "도전 링크가 복사되었습니다! 친구에게 공유해 보세요.",
    challengeOpenLink: "도전 페이지 열기",
    challengeUnavailable: "모든 5라운드를 5,000 ms 이내로 완료해야 도전 링크를 만들 수 있습니다.",
    pbGap: "개인 최고 기록까지 단 {delta} ms 차이!",
    newPb: "새로운 개인 최고 기록!",
    estRefreshRate: "화면 주사율 약 {hz}Hz (프레임당 {frameMs} ms)",
    smartNextLabel: "추천 다음 단계",
    smartNextReasons: {
      early_control: {
        title: "너무 일찍 눌렀나요? 4지선다·스트룹 테스트로 제어력을 확인해 보세요.",
        cta: "선택 반응 테스트하기",
      },
      pb_challenge: {
        title: "최상급 컨디션이네요! F1 5연등 소등 출발에 도전해 보세요.",
        cta: "F1 출발등 도전",
      },
      high_spread: {
        title: "라운드 간 기록 편차가 크다면 일관성 훈련 가이드를 읽어보세요.",
        cta: "안정성 팁 보기",
      },
      try_f1: {
        title: "서킷 출발의 긴장감을 느끼고 싶다면 F1 출발등 테스트를 해보세요.",
        cta: "F1 출발등 플레이",
      },
      try_audio: {
        title: "소리는 빛보다 빠르게 처리되는 경우가 많습니다. 청각 속도를 재보세요.",
        cta: "청각 테스트 해보기",
      },
      try_choice: {
        title: "단순 클릭이 익숙하다면 4지선다 판단과 스트룹 간섭을 추가해 보세요.",
        cta: "선택·스트룹 플레이",
      },
      try_visual: {
        title: "홈에서 5라운드 시각 테스트를 완료하면 청각 vs 시각 차이를 비교할 수 있습니다.",
        cta: "시각 테스트 하러 가기",
      },
    },
    shareCardHint: "브라우저 측정 결과 · 동일 기기 기준 비교 권장",
    homeLinkLabel: "5라운드 기본 시각 테스트로 돌아가기",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "F1 출발등",
      shortSummary: "5개의 빨간 불이 차례로 켜진 뒤 한꺼번에 꺼지는 순간 출발하세요.",
      metaTitle: "F1 반응 속도 테스트 — 스타트 라이트 소등 시뮬레이터",
      metaDescription: "F1 5연등 스타트 시뮬레이터로 출발 반응 속도를 측정하세요. 1회 스프린트와 5회 연속 측정, 부정 출발 감지 및 시속 300km 이동 거리 환산을 제공합니다.",
      h1: "F1 반응 속도 테스트: 라이트 아웃",
      lead: "다섯 개의 빨간 출발등이 순서대로 켜진 뒤 무작위 대기 후 모두 꺼지는 찰나에 반응하세요.",
      interactive: {
        modeSingle: "1회 스프린트",
        modeSeries: "5회 연속",
        idleTitle: "그리드 대기 완료",
        idleDesc: "클릭, 터치 또는 Space 키를 눌러 5연등 카운트를 시작하세요.",
        waitingTitle: "집중… 불이 꺼질 때까지 대기",
        waitingDesc: "모든 빨간 불이 꺼지기 전에 누르면 반칙입니다.",
        goTitle: "출발! GO!",
        goDesc: "지금 누르세요!",
        earlyTitle: "부정 출발 (Jump Start)!",
        earlyDesc: "불이 꺼지기 전에 움직였습니다. 클릭하거나 Space 키로 다시 시도하세요.",
        interruptedTitle: "출발 중단됨",
        interruptedDesc: "화면 포커스가 벗어났습니다. 다시 시작해 주세요.",
        startButton: "출발 시퀀스 시작",
        playAgainButton: "다시 레이스",
        roundLabel: "스타트",
        bestLabel: "최고 기록",
        averageLabel: "평균",
        medianLabel: "중앙값",
        jumpStartsLabel: "부정 출발",
        distanceLabel: "300 km/h 주행 거리",
      },
      sections: [
        {
          title: "F1 스타트 라이트 시퀀스 원리",
          paragraphs: [
            "포뮬러 1 스탠딩 스타트에서는 5쌍의 적색 등이 1초 간격으로 차례대로 켜집니다. 모든 등이 점등된 후 심판이 예측 불가능한 시간 동안 유지하다가 동시에 모두 소등합니다.",
            "이 시뮬레이터는 동일한 리듬을 구현하여 5개 점등 후 0.2~3.0초 무작위 대기 뒤 한 번에 꺼집니다. 소등 전에 입력하면 즉시 부정 출발로 처리됩니다.",
          ],
          bullets: [
            "1회 스프린트는 단 한 번의 긴장감 넘치는 스타트를 측정합니다.",
            "5회 연속 모드는 5번의 유효 스타트 평균을 구해 일관성을 평가합니다.",
            "사운드를 켜면 점등 시 비프음이 울리고, 소등 순간에는 무음으로 순수 시각 반응을 측정합니다.",
          ],
        },
        {
          title: "브라우저 측정치와 실제 레이스카의 차이",
          paragraphs: [
            "실제 F1 드라이버는 스티어링 휠의 클러치 패들을 놓고, 트랙 전용 센서는 디스플레이 스캔아웃 지연이 없습니다. 따라서 같은 모니터와 입력 장치에서 자신의 기록 변화를 비교하는 용도가 가장 정확합니다.",
          ],
        },
        {
          title: "시속 300km에서 200ms가 뜻하는 거리",
          paragraphs: [
            "시속 300km(초속 83.3m)로 달리는 차량은 200ms 지연 동안 이미 16.7m를 전진합니다. 모터스포츠에서 부정 출발을 피하면서 편차를 줄이는 훈련이 중요한 이유입니다.",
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
          q: "F1 반응 속도 테스트에서 좋은 기록 기준은 얼마인가요?",
          a: "예측 클릭 없이 데스크톱 마우스나 스페이스바로 보통 200~280ms대가 나옵니다. 부정 출발 없이 꾸준히 210ms 이하를 유지하면 매우 빠른 편입니다.",
        },
        {
          q: "5번째 불이 켜진 뒤 왜 매번 기다리는 시간이 다른가요?",
          a: "리듬을 외워 찍는 것을 막기 위해 200ms에서 3,000ms 사이의 무작위 대기 시간을 적용합니다.",
        },
        {
          q: "120Hz·144Hz 고주사율 모니터가 도움이 되나요?",
          a: "네. 60Hz 대비 화면 출력 지연이 수 밀리초 줄어들지만, 마우스/키보드 폴링 레이트와 브라우저 처리 시간도 함께 작용합니다.",
        },
        {
          q: "1회 스프린트와 5회 연속 중 어떤 모드가 좋나요?",
          a: "가볍게 최고 기록을 노릴 때는 1회 스프린트를, 실력을 정확히 파악하려면 5회 연속 모드를 추천합니다.",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "청각 테스트",
      shortSummary: "눈을 감고 1000 Hz 신호음에 반응해 시각 기록과 직접 비교해 보세요.",
      metaTitle: "청각 반응 속도 테스트 — 소리 vs 시각 반응 비교",
      metaDescription: "무료 5라운드 청각 반응 속도 테스트. 신호음이 들리는 순간 반응하고, 저장된 시각 반응 기록과의 밀리초 차이를 바로 확인하세요.",
      h1: "청각 반응 속도 테스트",
      lead: "눈을 감아도 좋습니다. 1000 Hz 신호음이 들리는 순간 즉시 클릭하거나 스페이스바를 누르세요.",
      interactive: {
        testSound: "소리 테스트",
        soundReadyHint: "시작 전 볼륨을 알맞게 맞춰 주세요.",
        closeEyesHint: "팁: 시작 후 눈을 감고 스페이스바 위에 손을 올려두면 청각에만 집중할 수 있습니다.",
        idleTitle: "청각 신호 준비 완료",
        idleDesc: "총 5라운드 · 1000 Hz 비프음이 들리면 즉시 반응하세요.",
        waitingTitle: "소리에 집중하세요…",
        waitingDesc: "신호음이 울리기 전에는 누르지 마세요.",
        goTitle: "소리 신호!",
        goDesc: "지금 누르세요!",
        earlyTitle: "너무 빨랐어요!",
        earlyDesc: "신호음이 울리기 전에 눌렀습니다. 클릭하거나 Space로 다시 시도하세요.",
        interruptedTitle: "테스트 중단됨",
        interruptedDesc: "창 포커스가 이동했습니다. 다시 시작해 주세요.",
        startButton: "청각 테스트 시작",
        playAgainButton: "다시 테스트",
        roundLabel: "라운드",
        bestLabel: "최고 기록",
        averageLabel: "청각 평균",
        medianLabel: "중앙값",
        audioVsVisualTitle: "청각 vs 시각 비교",
        audioFasterText: "청각 평균이 최근 시각 테스트({visual} ms)보다 {delta} ms 빠릅니다.",
        audioSlowerText: "청각 평균이 최근 시각 테스트({visual} ms)보다 {delta} ms 느립니다.",
        audioEqualText: "청각 평균과 최근 시각 테스트({visual} ms)가 동일합니다.",
        noVisualBaselineText: "홈에서 5라운드 시각 테스트를 완료하면 청각과 시각 속도 차이를 자동으로 계산해 드립니다.",
        takeVisualTestCta: "시각 테스트 하러 가기",
      },
      sections: [
        {
          title: "왜 청각 반응이 시각 반응보다 빠를까요?",
          paragraphs: [
            "인지과학 연구에서 단순 청각 반응 시간은 단순 시각 반응보다 보통 20~50ms 빠르게 측정됩니다. 달팽이관의 기계적 신호 변환이 망막의 광화학적 변환보다 뇌에 더 빨리 도달하기 때문입니다.",
            "또한 웹 브라우저에서는 디스플레이 주사율 지연의 영향을 받지 않는 점도 영향을 줍니다(유선 오디오 사용 시).",
          ],
        },
        {
          title: "정확한 청각 측정을 위한 팁",
          paragraphs: [
            "테스트 시작 전 ‘소리 테스트’ 버튼을 눌러 오디오 출력 장치를 미리 활성화해 두세요. 무선 블루투스 이어폰보다는 유선 이어폰이나 내장 스피커가 지연이 적습니다.",
          ],
          bullets: [
            "대기 중 눈을 감으면 시각적 방해 요소를 줄일 수 있습니다.",
            "블루투스 오디오는 전송 버퍼링으로 40~150ms가 추가될 수 있습니다.",
            "완료 후 아래 ‘청각 vs 시각 비교’ 카드에서 내 기록 차이를 확인하세요.",
          ],
        },
        {
          title: "블루투스 지연 안내",
          paragraphs: [
            "청각 기록이 시각 기록보다 유독 느리게 나온다면 무선 이어폰이나 외부 오디오 장치의 버퍼링 지연 때문일 가능성이 높습니다.",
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
          q: "청각 테스트가 시각 테스트보다 보통 얼마나 빠른가요?",
          a: "유선 환경에서는 일반적으로 20~50ms 정도 빠르지만 개인차와 오디오 하드웨어 지연에 따라 달라집니다.",
        },
        {
          q: "왜 제 청각 기록이 시각보다 느리게 나오나요?",
          a: "블루투스 이어폰의 코덱·버퍼 지연(50~200ms)이 원인인 경우가 많습니다. 유선 이어폰이나 기기 스피커로 측정해 보세요.",
        },
        {
          q: "시각 테스트를 먼저 해야 하나요?",
          a: "아니요, 바로 청각 테스트를 진행할 수 있으며 같은 브라우저에 시각 기록이 저장되어 있으면 자동으로 비교 결과를 보여줍니다.",
        },
        {
          q: "소리 발생 시점 측정은 어떻게 이루어지나요?",
          a: "브라우저 Web Audio API로 즉시 1000 Hz 톤을 재생하는 시점에 performance.now()로 경과 시간을 측정합니다.",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "선택 · 스트룹",
      shortSummary: "4지선다 선택 반응(힉의 법칙)과 스트룹 색상 간섭 모드를 모두 지원합니다.",
      metaTitle: "선택 반응 속도 테스트 & 스트룹 테스트 — 4키 판단력",
      metaDescription: "10라운드 4지선다 선택 반응과 스트룹 색상 간섭 테스트. 마우스·터치 및 1–4 / WASD / 방향키를 지원하며 정확도와 반응 속도를 함께 측정합니다.",
      h1: "선택 반응 속도 & 스트룹 테스트",
      lead: "네 가지 선택지 중 알맞은 색을 빠르게 고르거나, 스트룹 모드에서 글자 뜻의 방해를 이겨내고 실제 글자 색을 선택하세요.",
      interactive: {
        standardLabel: "4지선다 선택 (힉의 법칙)",
        stroopLabel: "스트룹 색상 간섭",
        standardHint: "켜진 색상 타일을 클릭하거나 숫자 1–4 / 방향키 / WASD를 누르세요.",
        stroopHint: "글자 내용이 아니라 글자가 칠해진 ‘잉크 색상’ 버튼을 누르세요!",
        idleTitle: "10라운드 판단력 테스트",
        idleDesc: "선택 정확도와 반응 속도를 함께 측정합니다.",
        waitingTitle: "신호를 기다리세요…",
        waitingDesc: "1–4 키 또는 타일 위에 손을 준비하세요.",
        goTitle: "선택하세요!",
        goDesc: "일치하는 색상을 고르세요.",
        earlyTitle: "조기 입력",
        earlyDesc: "신호가 나오기 전에 눌렀습니다.",
        wrongTitle: "오답",
        timeoutTitle: "시간 초과",
        interruptedTitle: "테스트 중단됨",
        interruptedDesc: "포커스가 이동했습니다. 10라운드 전체 측정을 다시 시작하세요.",
        startButton: "10라운드 시작",
        playAgainButton: "다시 도전",
        roundLabel: "라운드",
        bestLabel: "최고 적중",
        averageLabel: "정답 평균",
        medianLabel: "중앙값",
        accuracyLabel: "정확도",
        earlyLabel: "조기 입력",
        wrongLabel: "오답",
        congruentLabel: "일치 조건",
        incongruentLabel: "불일치 조건",
        interferenceLabel: "스트룹 간섭 비용",
        colorNames: {
          red: "빨강",
          blue: "파랑",
          green: "초록",
          amber: "노랑",
        },
      },
      sections: [
        {
          title: "단순 반응 vs 선택 반응 (힉의 법칙)",
          paragraphs: [
            "단순 반응 테스트는 하나의 신호에 하나의 동작만 수행합니다. 반면 4지선다 선택 반응에서는 어떤 신호가 떴는지 판별한 뒤 대응하는 키를 골라야 합니다.",
            "힉의 법칙(Hick, 1952)에 따르면 선택지가 늘어날수록 의사결정 시간은 로그 함수적으로 증가하므로, 4지선다는 단순 클릭보다 보통 100~250ms 더 걸립니다.",
          ],
        },
        {
          title: "스트룹(Stroop) 간섭 모드란?",
          paragraphs: [
            "예를 들어 파란색 글씨로 ‘빨강’이라고 적혀 있을 때, 자동화된 읽기 습관을 억제하고 실제 색상(파랑)을 골라내야 합니다.",
            "일치 라운드와 불일치 라운드의 평균 반응 시간 차이를 통해 인지 간섭 비용(ms)을 확인할 수 있습니다.",
          ],
        },
        {
          title: "속도보다 정확도를 함께 확인하세요",
          paragraphs: [
            "아무 키나 빨리 누르면 오답이 늘어납니다. 평균 반응 시간은 정답 라운드만 반영하므로 정확도와 함께 해석해야 합니다.",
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
          q: "4지선다 기록이 기본 테스트보다 느린 이유는 무엇인가요?",
          a: "신호 식별과 반응 선택 단계가 추가되기 때문이며(힉의 법칙), 일반적으로 단순 클릭보다 100~250ms 이상 더 소요됩니다.",
        },
        {
          q: "어떤 키보드 단축키를 지원하나요?",
          a: "두 모드 모두 1–4 숫자 키와 화면 터치/클릭을 지원하며, 4지선다 모드에서는 방향키와 WASD도 사용할 수 있습니다.",
        },
        {
          q: "스트룹 간섭 비용은 무엇을 의미하나요?",
          a: "글자와 색이 다른 불일치 문제에서 일치 문제보다 얼마나 더 시간이 걸렸는지(ms)를 보여줍니다.",
        },
        {
          q: "색각 이상이 있어도 이용할 수 있나요?",
          a: "네. 각 타일에 고유한 도형 아이콘, 1–4 번호, 색상 이름 텍스트가 함께 표시됩니다.",
        },
      ],
    },
  },
};
