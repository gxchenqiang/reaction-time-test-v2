import { ModeLocaleBundle } from "../types";

export const zh: ModeLocaleBundle = {
  lang: "zh",
  dock: {
    ariaLabel: "反应测试模式切换",
    classic: "经典 5 轮",
    f1: "F1 起步灯",
    audio: "听觉测试",
    choice: "选择 / Stroop",
    challenge: "好友挑战",
    reflex: "视觉抑制测试",
  },
  ui: {
    discoverTitle: "更多反应力玩法与专项测试",
    discoverSubtitle: "切换不同感官与决策模式，或把成绩直接发给好友对决，无需登录。",
    soundOn: "音效开",
    soundOff: "音效关",
    autoNext: "自动连测",
    autoNextOn: "已开启自动连测",
    autoNextCountdown: "正在自动进入下一轮…",
    median: "中位数",
    range: "波动幅度",
    copyImage: "复制图片",
    imageCopied: "成绩图片已复制到剪贴板！",
    imageCopyFallback: "当前浏览器不支持复制图片，已为你下载 PNG。",
    copyEmoji: "复制战报",
    emojiCopied: "Emoji 战报已复制！",
    challengeWithScore: "用这把成绩直接向好友下战书",
    challengeDesc: "无需重打，直接把这 5 轮真实成绩生成挑战链接发给好友。",
    challengeNicknameLabel: "你在挑战中的昵称",
    challengeNicknamePlaceholder: "玩家",
    challengeNicknameError: "请输入 1–20 个正常字符（不要包含控制字符）。",
    challengeCreateCopy: "生成并复制战书链接",
    challengeLinkCopied: "战书链接已复制！快发给好友比一比。",
    challengeOpenLink: "打开预览挑战页",
    challengeUnavailable: "5 轮成绩均需小于 5,000 ms 才能生成挑战链接。",
    pbGap: "距离你的个人历史最佳仅差 {delta} ms！",
    newPb: "刷新个人最佳纪录！",
    estRefreshRate: "当前屏幕约 {hz}Hz（单帧 {frameMs} ms）",
    smartNextLabel: "推荐下一步",
    smartNextReasons: {
      early_control: {
        title: "刚才抢跑了？来试试考验抑制力的 4 键选择与干扰测试。",
        cta: "挑战选择反应",
      },
      pb_challenge: {
        title: "手感正热！去 F1 发车格试试五红灯熄灭瞬间起步。",
        cta: "挑战 F1 起步灯",
      },
      high_spread: {
        title: "5 轮成绩起伏较大？看看如何提高反应稳定性。",
        cta: "查看提升指南",
      },
      try_f1: {
        title: "想体验赛车手起跑紧张感？来挑战五红灯全灭瞬间。",
        cta: "玩 F1 起步灯",
      },
      try_audio: {
        title: "听觉通路通常比视觉更快，测测你的耳朵比眼睛快多少毫秒。",
        cta: "测听觉反应",
      },
      try_choice: {
        title: "单键太简单？加上 4 选 1 决策与 Stroop 颜色干扰试试。",
        cta: "玩选择 / Stroop",
      },
      try_visual: {
        title: "先去首页完成 5 轮视觉测试，即可解锁「听觉 vs 视觉」差值对比。",
        cta: "去做视觉测试",
      },
    },
    shareCardHint: "浏览器实测成绩 · 建议在同一设备上对比趋势",
    homeLinkLabel: "返回经典 5 轮视觉反应测试",
  },
  tools: {
    "/f1-reaction-time-test": {
      slug: "/f1-reaction-time-test",
      navLabel: "F1 起步灯",
      shortSummary: "等待五组红灯依次亮起并保持屏息，在灯灭一瞬间爆发起步。",
      metaTitle: "F1 起步灯反应测试 — 模拟赛车发车灭灯反应时间",
      metaDescription: "在线模拟 F1 赛车五盏红灯熄灭起步测试。支持单次冲刺与 5 次连测，检测抢跑并自动换算 300 km/h 时速下驶出的距离。",
      h1: "F1 起步灯反应测试",
      lead: "紧盯五盏红灯依次点亮，顶住随机停顿的心理博弈，在红灯全灭的一毫秒瞬间完成起步。",
      interactive: {
        modeSingle: "单次起步",
        modeSeries: "5 轮连测",
        idleTitle: "发车格就绪",
        idleDesc: "点击测试区或按空格键，启动五盏红灯发车流程。",
        waitingTitle: "屏息等待灭灯…",
        waitingDesc: "红灯全灭前千万不要按键！",
        goTitle: "灯灭！GO！",
        goDesc: "立刻起步！",
        earlyTitle: "抢跑犯规（Jump Start）",
        earlyDesc: "红灯熄灭前提前触发了。点击或按空格重新发车。",
        interruptedTitle: "起步已中止",
        interruptedDesc: "页面失去焦点。点击或按空格重新开始。",
        startButton: "开始发车程序",
        playAgainButton: "再来一次起步",
        roundLabel: "发车",
        bestLabel: "最快起步",
        averageLabel: "平均成绩",
        medianLabel: "中位数",
        jumpStartsLabel: "抢跑次数",
        distanceLabel: "300 km/h 前行距离",
      },
      sections: [
        {
          title: "F1 发车灯序列是如何运作的？",
          paragraphs: [
            "在真实的一级方程式静态起步中，龙门架上的五组红灯会每隔 1 秒依次点亮。当五组红灯全部亮起后，发车裁判会维持一段不可预测的随机时间，随后在瞬间同时熄灭所有红灯。",
            "本模拟器还原了这一节奏：5 组红灯逐一亮起后，随机保持 0.2 至 3.0 秒再同时熄灭。任何提前按键都会被判定为抢跑（Jump Start）。",
          ],
          bullets: [
            "「单次起步」适合追求极速单把爆发或与朋友轮流比拼。",
            "「5 轮连测」取五次有效起步均值，更能反映真实稳定的专注力。",
            "开启音效时，亮灯阶段伴随递进提示音，灭灯瞬间保持静音以检验纯粹视觉反应。",
          ],
        },
        {
          title: "为什么网页测出的 F1 成绩不能直接套用赛场数据？",
          paragraphs: [
            "真实 F1 车手使用的是方向盘离合器拨片，赛车也配备了不受浏览器帧刷新与系统输入轮询影响的专用传感器。因此，同一台电脑/手机和同一套外设上的纵向对比才最有参考价值。",
          ],
        },
        {
          title: "300 km/h 时速下，200 毫秒意味着什么？",
          paragraphs: [
            "以 300 km/h（每秒约 83.3 米）高速行驶时，仅仅 200 ms 的反应延迟，赛车就已经冲出了 16.7 米。这也是车手必须在“绝不抢跑”和“极快反应”之间找到平衡的原因。",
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
          q: "在这个 F1 起步测试中多少毫秒算优秀？",
          a: "在不靠预判偷跑的前提下，普通玩家用鼠标或空格键通常在 200 ms 到 280 ms 之间。连续 5 次都不抢跑且稳定在 210 ms 以内已经非常敏锐。",
        },
        {
          q: "为什么第 5 盏灯亮起后有时候等好久才灭？",
          a: "为了防止玩家背节奏抢跑，第 5 盏红灯亮起后的保持时间会在 200 ms 到 3,000 ms 之间随机变化。",
        },
        {
          q: "120Hz 或 144Hz 高刷屏幕会影响 F1 测试成绩吗？",
          a: "会有一点帮助。相比 60Hz 显示器（单帧约 16.7 ms），高刷屏幕能缩短图像刷新到屏幕显示的延迟，但键盘/鼠标回报率与浏览器调度同样占一部分耗时。",
        },
        {
          q: "单次起步和 5 轮连测推荐用哪个？",
          a: "刷个人极限或截图发朋友圈可以用「单次起步」；想真实评估自己今天是否走神，建议跑「5 轮连测」。",
        },
      ],
    },
    "/audio-reaction-time-test": {
      slug: "/audio-reaction-time-test",
      navLabel: "听觉测试",
      shortSummary: "闭上眼专注听 1000 Hz 提示音，并自动与你的视觉反应成绩做差值对比。",
      metaTitle: "听觉反应时间测试 — 声音 vs 视觉反应速度对比",
      metaDescription: "免费 5 轮听觉反应测试。听到提示音瞬间按键，自动对比你在本站测过的视觉反应成绩，揭示耳朵和眼睛差了多少毫秒。",
      h1: "听觉反应时间测试",
      lead: "建议戴上有线耳机或打开音量——你甚至可以闭上眼睛，在提示音响起的一瞬间立刻按键。",
      interactive: {
        testSound: "试听提示音",
        soundReadyHint: "开始前请先点击试听，将音量调到舒适清晰。",
        closeEyesHint: "小技巧：点击开始后闭上眼睛，手指放在空格键上专注听声。",
        idleTitle: "准备聆听信号",
        idleDesc: "共 5 轮 · 听到 1000 Hz 提示音后立刻点击或按空格。",
        waitingTitle: "安静聆听中…",
        waitingDesc: "提示音随时响起，请勿提前按键。",
        goTitle: "声音响了！",
        goDesc: "立刻按键！",
        earlyTitle: "按太早了！",
        earlyDesc: "提示音还没响就触发了。点击或按空格重测本轮。",
        interruptedTitle: "测试已中断",
        interruptedDesc: "页面切换或失去焦点。点击或按空格重新开始本轮。",
        startButton: "开始听觉测试",
        playAgainButton: "再测一组",
        roundLabel: "轮次",
        bestLabel: "最快一轮",
        averageLabel: "听觉平均",
        medianLabel: "中位数",
        audioVsVisualTitle: "听觉 vs 视觉对比",
        audioFasterText: "你的听觉平均速度比最近一次视觉测试（{visual} ms）快了 {delta} ms。",
        audioSlowerText: "你的听觉平均速度比最近一次视觉测试（{visual} ms）慢了 {delta} ms。",
        audioEqualText: "你的听觉平均速度与最近一次视觉测试（{visual} ms）完全持平。",
        noVisualBaselineText: "去首页完成一次 5 轮视觉反应测试，这里就会自动算出你的「听觉 vs 视觉」毫秒差值。",
        takeVisualTestCta: "去做视觉测试",
      },
      sections: [
        {
          title: "为什么人类对声音的反应往往比视觉更快？",
          paragraphs: [
            "心理学与神经科学实验普遍发现，简单听觉反应时间通常比简单视觉反应时间快约 20–50 毫秒。原因是内耳耳蜗把声波转化为神经电信号依靠机械通道，而视网膜需要经历更耗时的光化学级联转换。",
            "在电脑或手机上测试时，听觉通路还绕开了显示器刷新率延迟，因此用有线耳机测往往更容易跑出惊人的低毫秒数。",
          ],
        },
        {
          title: "测出最真实听觉速度的建议",
          paragraphs: [
            "开测前先按一下「试听提示音」，既能确认音量合适，也能唤醒浏览器与系统的音频输出通道，避免首轮卡顿。",
          ],
          bullets: [
            "闭上眼睛可以屏蔽屏幕闪烁和周围光线干扰，让大脑把注意力全部交给听觉。",
            "尽量使用设备扬声器或有线耳机，蓝牙耳机通常自带 40–150 ms 无线传输缓冲延迟。",
            "测完直接看底部的「听觉 vs 视觉对比」，直观对比自己两种感官的差值。",
          ],
        },
        {
          title: "蓝牙耳机的延迟提醒",
          paragraphs: [
            "如果你发现自己的听觉反应反而比视觉慢很多，大概率是因为佩戴了蓝牙耳机——音频编码和无线缓冲在声音到达耳朵前就已经消耗了数十到上百毫秒。",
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
          q: "为什么听觉测试可以用闭眼的方式？",
          a: "因为信号完全通过 Web Audio API 发声，闭眼反而能减少视觉皮层的并行干扰，更容易测出纯粹的听觉运动反应。",
        },
        {
          q: "为什么我的听觉成绩比视觉成绩还慢？",
          a: "最常见的原因是蓝牙耳机或外接无线音箱的音频缓存延迟（常见 50–200 ms）。改用手机/电脑自带扬声器或有线耳机通常会快很多。",
        },
        {
          q: "必须先测首页的视觉测试才能用吗？",
          a: "不需要，你可以直接开始听觉测试；如果你在同浏览器做过首页 5 轮视觉测试，结果区会自动读取历史并展示两者的毫秒差。",
        },
        {
          q: "这个提示音的计时精准吗？",
          a: "提示音由浏览器原生 Web Audio API 即时合成，并在触发瞬间使用 performance.now() 记录时间，但扬声器硬件唤醒和蓝牙传输仍会产生设备级延迟。",
        },
      ],
    },
    "/choice-reaction-time-test": {
      slug: "/choice-reaction-time-test",
      navLabel: "选择 / Stroop",
      shortSummary: "支持经典 4 键选择反应（希克定律）与 Stroop 颜色文字干扰双重模式。",
      metaTitle: "选择反应时间测试 & Stroop 颜色干扰测试",
      metaDescription: "10 轮 4 选 1 选择反应与 Stroop 认知干扰测试。支持鼠标触屏与 1-4 / WASD / 方向键，同步统计准确率、命中耗时与干扰成本。",
      h1: "选择反应时间与 Stroop 干扰测试",
      lead: "从四选一中精准选出目标颜色，或切换至 Stroop 干扰模式对抗大脑的“阅读惯性”。",
      interactive: {
        standardLabel: "4 键选择反应",
        stroopLabel: "Stroop 颜色干扰",
        standardHint: "点击亮起的颜色块，或按键盘 1–4 / WASD / 方向键。",
        stroopHint: "注意看文字的「字体颜色」而不是字面意思！例如蓝色的“红”字要选蓝色。",
        idleTitle: "10 轮决策反应测试",
        idleDesc: "同时考验识别速度、按键映射与准确率。",
        waitingTitle: "等待题目出现…",
        waitingDesc: "手指保持就位，不要提前按键。",
        goTitle: "立刻选择！",
        goDesc: "选出对应的颜色。",
        earlyTitle: "提前抢按",
        earlyDesc: "题目还没出现就按下了。",
        wrongTitle: "选错了",
        timeoutTitle: "超时未选",
        interruptedTitle: "测试已中断",
        interruptedDesc: "窗口失去焦点，请重新开始 10 轮完整测试。",
        startButton: "开始 10 轮测试",
        playAgainButton: "再测一次",
        roundLabel: "题号",
        bestLabel: "最快命中",
        averageLabel: "正确命中均值",
        medianLabel: "中位数",
        accuracyLabel: "准确率",
        earlyLabel: "抢按",
        wrongLabel: "按错",
        congruentLabel: "一致题均值",
        incongruentLabel: "冲突题均值",
        interferenceLabel: "Stroop 干扰差",
        colorNames: {
          red: "红",
          blue: "蓝",
          green: "绿",
          amber: "黄",
        },
      },
      sections: [
        {
          title: "简单反应 vs 选择反应（希克定律 Hick’s Law）",
          paragraphs: [
            "首页的经典测试属于「简单反应」——只有一种信号和一种动作。而在 4 键选择反应中，大脑必须先识别出现的是哪一个信号，再匹配到对应的按键或点击位置。",
            "心理学家希克（1952）发现，随着可选项数量增加，人的决策反应时间大致呈对数级增长。因此 4 选 1 的耗时通常会比单键反应长 100–250 ms。",
          ],
        },
        {
          title: "Stroop 颜色干扰测试测的是什么？",
          paragraphs: [
            "在 Stroop（1935）经典范式中，屏幕上会出现用「蓝色墨水」写成的「红」字。由于成年人阅读文字高度自动化，大脑必须抑制字义冲动，去提取字体本身的颜色。",
            "测试结束后，我们会分别列出「一致题」（字义=颜色）与「冲突题」（字义≠颜色）的平均耗时，差值就是你本次的认知干扰成本。",
          ],
        },
        {
          title: "准确率与速度必须一起看",
          paragraphs: [
            "盲目乱按虽然偶尔能撞出很快的毫秒数，但准确率会大幅下降。本测试仅把答对的题目计入平均耗时，请同时关注准确率与反应时间。",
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
          q: "为什么 4 键选择反应比首页测试慢这么多？",
          a: "因为多了“辨别信号 + 选择对应按键”的信息处理步骤（符合希克定律），通常需要 320–500 ms，而不像简单点击那样 200 ms 左右就能完成。",
        },
        {
          q: "可以用哪些键盘按键操作？",
          a: "两种模式都支持点击屏幕按钮和数字键 1–4；在「4 键选择反应」模式下，还可以直接用方向键 ↑←↓→ 或 W/A/S/D 对应四个方块。",
        },
        {
          q: "Stroop 干扰差值代表什么？",
          a: "它是「冲突题平均耗时 − 一致题平均耗时」。数值越小，说明你在干扰信息面前抑制冲动、聚焦目标属性的能力越稳。",
        },
        {
          q: "色觉辨识有困难的用户可以使用吗？",
          a: "可以。四个按钮不仅有高对比度配色，还配有不同几何图形、数字 1–4 编号和文字名称，不依赖单一颜色辨认。",
        },
      ],
    },
  },
};
