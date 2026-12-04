export type LanguageCode = 'ko' | 'en' | 'ja' | 'zh' | 'es' | 'fr';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  locale: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', locale: 'ko-KR' },
  { code: 'en', nativeName: 'English', englishName: 'English', locale: 'en-US' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', locale: 'ja-JP' },
  { code: 'zh', nativeName: '简体中文', englishName: 'Chinese', locale: 'zh-CN' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', locale: 'es-ES' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', locale: 'fr-FR' },
];

export interface TranslationSchema {
  meta: {
    pageTitle: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    helper: string;
  };
  nav: {
    brand: string;
    ariaLabel: string;
    battery: string;
    warmth: string;
    justOne: string;
    receipt: string;
    breatheButton: string;
    languageButtonLabel: string;
  };
  battery: {
    welcomeA: string;
    welcomeB: string;
    heading: string;
    pluggedIn: string;
    sliderLabel: string;
    presets: {
      15: string;
      30: string;
      60: string;
      90: string;
    };
    levels: {
      lowStatus: string;
      lowMessage: string;
      midStatus: string;
      midMessage: string;
      highStatusPlenty: string;
      highStatusSteady: string;
      highMessage: string;
    };
    paceQuestion: string;
    lowEnergyNotice: string;
    rechargeButton: string;
    steadyButton: string;
    rechargeFeedback: string;
    steadyFeedback: string;
  };
  warmth: {
    kickerPrefix: string;
    nextButton: string;
    lines: { text: string; theme: string }[];
  };
  watch: {
    title: string;
    onLabel: string;
    offLabel: string;
    helperText: string;
    infoAriaLabel: string;
    infoSpikeTitle: string;
    infoSpikeBody: string;
    infoGentleTitle: string;
    infoGentleBody: string;
    bpmUnit: string;
    durations: {
      calm: string;
      briefSpike: string;
      sustainedHigh: string;
    };
    spikeToggleOn: string;
    spikeToggleOff: string;
    spikeMessage: string;
    checkinHeader: string;
    cycleCheckin: string;
    checkinMessages: string[];
    breatheAction: string;
    keepGoingAction: string;
  };
  justOne: {
    kicker: string;
    stats: (visibleCount: number, completedCount: number) => string;
    heading: string;
    careLabel: string;
    currentLabel: string;
    emptyLabel: string;
    emptyTitle: string;
    completeButton: string;
    passButton: string;
    inputLabel: string;
    inputPlaceholder: string;
    addButton: string;
    backlogToggle: (count: number) => string;
    backlogEmpty: string;
    restingTag: string;
    deleteAria: (text: string) => string;
    samples: {
      sample1: string;
      sample2: string;
      sample3: string;
    };
    careActions: string[];
    feedback: {
      careDone: string;
      taskDone: string;
      passed: string;
      recharging: string;
    };
  };
  receipt: {
    kicker: string;
    selectedCount: (count: number) => string;
    heading: string;
    presets: {
      perfection: string;
      replies: string;
      compare: string;
      'todo-clear': string;
      'pretend-ok': string;
      'clean-room': string;
      'study-subject': string;
      'read-mood': string;
      ruminate: string;
      'force-meaning': string;
    };
    inputLabel: string;
    inputPlaceholder: string;
    addButton: string;
    paperTitle: string;
    paperIssuer: (dateStr: string) => string;
    stampText: string;
    emptyPrompt: string;
    savedMinutesTag: (mins: number) => string;
    totalTimeLabel: string;
    guiltLeftLabel: string;
    footerNote: string;
    saveButton: string;
    saveAgainButton: string;
    formatDuration: (totalMinutes: number) => string;
    blessings: string[];
  };
  bgm: {
    ariaLabel: string;
    drawerKicker: string;
    collapseButton: string;
    prePlayHint: string;
    statusPlaying: string;
    statusPaused: string;
    moodsButton: string;
    pauseButton: string;
    playButton: string;
    tracks: {
      meditation: { presetLabel: string; title: string; subtitle: string };
      morning: { presetLabel: string; title: string; subtitle: string };
      tired: { presetLabel: string; title: string; subtitle: string };
      night: { presetLabel: string; title: string; subtitle: string };
    };
  };
  breathing: {
    title: string;
    closeAria: string;
    inhale: string;
    hold: string;
    exhale: string;
    guide: string;
    returnButton: string;
  };
}

export const translations: Record<LanguageCode, TranslationSchema> = {
  ko: {
    meta: { pageTitle: '숨 고르기 · 작은 쉼터' },
    onboarding: {
      title: '편한 언어로 쉬어가세요',
      subtitle: '지친 마음을 잠시 내려놓는 작은 쉼터, 숨 고르기에 오신 걸 환영해요.',
      helper: '언제든 상단 메뉴에서 언어를 바꿀 수 있어요.',
    },
    nav: {
      brand: '숨 고르기',
      ariaLabel: '주요 구역 이동',
      battery: '배터리 체크',
      warmth: '오늘의 온기',
      justOne: '지금 딱 하나',
      receipt: '포기 영수증',
      breatheButton: '잠시 숨 고르기',
      languageButtonLabel: '언어',
    },
    battery: {
      welcomeA: '오랫동안 안 들어와도 괜찮아. 언제든 다시 와요',
      welcomeB: '연속 기록이나 알림 없는 조용한 쉼터',
      heading: '지금 당신의 배터리는 몇 % 정도 남아 있나요?',
      pluggedIn: '충전 코드 연결됨',
      sliderLabel: '슬라이더를 움직이거나 아래 버튼을 눌러보세요',
      presets: {
        15: '15% 간당간당',
        30: '30% 살짝 방전',
        60: '60% 무난함',
        90: '90% 넉넉함',
      },
      levels: {
        lowStatus: '에너지가 아주 낮아요',
        lowMessage:
          '지금까지 버티느라 정말 애썼어요. 배터리가 간당간당할 때는 아무것도 더 얹지 않아도 괜찮아요.',
        midStatus: '살짝 방전된 상태예요',
        midMessage:
          '조금 지친 기색이 느껴져요. 오늘 해야 할 일 중 무거운 것들은 조금 덜어내도 괜찮은 날이에요.',
        highStatusPlenty: '마음에 여유가 있어요',
        highStatusSteady: '무난하게 흐르는 중이에요',
        highMessage:
          '오늘 컨디션이 나쁘지 않네요. 그렇다고 남은 배터리를 끝까지 다 써버릴 필요는 없어요.',
      },
      paceQuestion: '지금은 살짝 멈출까, 아니면 이대로 가볼까?',
      lowEnergyNotice: '배터리가 낮아 아래 할 일 목록을 자동으로 줄여두었어요',
      rechargeButton: '잠깐 충전 코드 꽂기',
      steadyButton: '이 속도로 천천히 가기',
      rechargeFeedback:
        '좋아요, 잠깐 플러그를 꽂고 숨만 쉬어가요. 아무것도 안 해도 충분한 시간이에요.',
      steadyFeedback:
        '당신의 보폭이 제일 좋아요. 서두르지 않고 지금 속도 그대로 걸어가요.',
    },
    warmth: {
      kickerPrefix: '오늘의 한 줄 온기',
      nextButton: '다른 한 줄 읽기',
      lines: [
        {
          text: '아무것도 해내지 못한 날에도 당신은 이미 충분히 사랑받는 존재예요. 지으신 분의 품 안에서 잠시 기대어 머물러요.',
          theme: '존재 자체로의 사랑',
        },
        {
          text: '들의 백합화도, 공중의 새도 애써 계획표를 채우지 않아도 돌봄을 받아요. 오늘의 내일 걱정은 잠시 내려놓아도 괜찮아요.',
          theme: '돌보심과 안심',
        },
        {
          text: '해가 저물어 어두워지는 것은 실패가 아니라 쉬어도 된다는 다정한 신호예요. 쉼표도 악보의 소중한 일부랍니다.',
          theme: '안식의 리듬',
        },
        {
          text: '남들보다 조금 느리게 걸어도, 잠깐 풀밭에 주저앉아도 당신을 향한 선한 시선은 한 번도 재촉하지 않아요.',
          theme: '재촉하지 않는 동행',
        },
        {
          text: '잔잔한 물가로 이끄시는 손길은 오늘 지친 마음을 고치려 하세요. 무언가를 증명하지 않아도 이미 곁에 계세요.',
          theme: '잔잔한 물가',
        },
        {
          text: '완벽하게 해낸 하루보다, 내 마음의 정직한 속도를 알아차려 준 하루가 훨씬 더 깊고 따뜻해요.',
          theme: '정직한 속도',
        },
        {
          text: '숨을 크게 들이마시고 내쉬는 이 찰나에도, 당신을 빚으신 분의 온기는 소리 없이 오늘을 감싸고 있어요.',
          theme: '숨결 속의 평안',
        },
        {
          text: '손에 쥔 짐이 너무 무거울 땐 잠시 내려놓고 빈손으로 서 있어도 좋아요. 그 빈손에 평안이 먼저 담길 거예요.',
          theme: '비움의 자리',
        },
        {
          text: '내 사랑아, 나는 졸지도 쉬지도 않고 변함없이 너를 지키고 사랑한단다.',
          theme: '변함없는 지켜주심',
        },
        {
          text: '내일 일을 위하여 염려하지 말라 내일 일은 내일이 염려할 것이요 한 날의 괴로움은 그날로 족하니라.',
          theme: '오늘 하루만 바라보기',
        },
      ],
    },
    watch: {
      title: '워치 심박수 연결 (선택)',
      onLabel: '켜짐',
      offLabel: '꺼짐',
      helperText:
        '기기를 연결하지 않아도 모든 기능을 그대로 사용할 수 있어요. 필요할 때만 가볍게 켜보세요.',
      infoAriaLabel: '워치 심박수 연결 안내 펼치기',
      infoSpikeTitle: '일시적 상승 제외',
      infoSpikeBody:
        '발표 직전이나 계단을 오를 때처럼 잠깐 오르는 심박수는 지나가요. 움직임 없이 안정 상태에서 심박수가 100+ BPM(또는 평소보다 +15 BPM)인 채로 20~30분 이상 이어질 때만 조용히 반응해요.',
      infoGentleTitle: '다정하게 안부를 건네요',
      infoGentleBody:
        '경고나 잔소리 대신 지금 어떤지 살펴보고, 어떻게 할지는 온전히 당신의 선택에 맡겨요.',
      bpmUnit: 'BPM',
      durations: {
        calm: '안정 상태 유지 중',
        briefSpike: '2분 상승 · 움직임 감지됨',
        sustainedHigh: '26분 지속 · 움직임 없음 (+34 BPM)',
      },
      spikeToggleOn: '계단 오르기 상태 끄기',
      spikeToggleOff: '계단 오르기 · 잠깐 상승 (무시)',
      spikeMessage:
        '방금 계단이나 이동으로 심박수가 잠깐 올랐지만 금방 내려왔어요. 일시적인 움직임이라 별도 알림을 띄우지 않았어요.',
      checkinHeader: '조용한 안부 인사',
      cycleCheckin: '다른 안부 보기',
      checkinMessages: [
        '방금까지 심장이 꽤 오래 빠르게 뛰었네요. 긴장되는 순간을 잘 버텨내느라 오늘 정말 수고했어요.',
        '오랫동안 마음이 바쁘거나 긴장된 채로 머물렀나 봐요. 지금은 잠깐 숨을 골라도 좋고, 이대로 가도 괜찮아요.',
        '심장이 꽤 오래 애썼네요. 무슨 일이 있었든 오늘 네 페이스로 잘 버텨낸 것만으로도 충분해요.',
        '계속 달리는 느낌이 들었나요? 원한다면 한숨 돌리고, 아니면 지금 하던 흐름을 그대로 이어가도 좋아요.',
      ],
      breatheAction: '잠시 숨 고르기',
      keepGoingAction: '그냥 이대로 두기',
    },
    justOne: {
      kicker: '지금 딱 하나 · 한 번에 하나만 바라보기',
      stats: (visibleCount, completedCount) =>
        `남겨둔 생각 ${visibleCount}개 · 오늘 마친 숨 ${completedCount}번`,
      heading: '지금 당장은 이것 하나면 충분해요',
      careLabel: '가장 가벼운 돌봄 카드',
      currentLabel: '지금 눈앞에 올려둔 딱 하나의 일',
      emptyLabel: '비어 있는 시간',
      emptyTitle: '지금은 아무것도 하지 않고 그냥 쉬어도 괜찮아요',
      completeButton: '해냈어요',
      passButton: '패스',
      inputLabel: '머릿속 할 일 내려놓기',
      inputPlaceholder: '머릿속에 맴도는 일을 여기에 살짝 내려놓으세요',
      addButton: '담기',
      backlogToggle: (count) =>
        `숨겨둔 목록 (${count}개) · 부담되지 않게 가려두었어요`,
      backlogEmpty: '내려놓은 할 일이 아직 없어요.',
      restingTag: '(오늘은 쉬어가는 차례)',
      deleteAria: (text) => `${text} 목록에서 지우기`,
      samples: {
        sample1: '미뤄둔 메일 1통만 간단히 회신하기',
        sample2: '책상 위 컵 정리하고 환기 3분 하기',
        sample3: '내일 일정 가볍게 훑어보기',
      },
      careActions: [
        '물 한 잔 천천히 마시기',
        '창밖 하늘 10초만 멍하니 바라보기',
        '어깨 힘 툭 빼고 크게 한 번 내쉬기',
        '두 손 따뜻하게 비벼 눈 위에 살짝 올리기',
        '좋아하는 컵에 따뜻한 차 한 모금 담아두기',
      ],
      feedback: {
        careDone: '작은 숨 돌리기도 오늘을 지키는 소중한 일이에요.',
        taskDone: '충분해요. 이것 하나만으로도 오늘을 잘 건넜어요.',
        passed: '잠깐 내려놓고, 아주 가벼운 돌봄으로 바꿔봤어요.',
        recharging: '충전 코드를 꽂았어요. 지금은 가벼운 돌봄 하나만 남겨둘게요.',
      },
    },
    receipt: {
      kicker: '오늘 안 해도 괜찮은 것들 · 최대 3개 선택',
      selectedCount: (count) => `${count} / 3 선택됨`,
      heading: '오늘의 내려놓기 · 포기 영수증',
      presets: {
        perfection: '완벽하게 해내려는 마음',
        replies: '모든 연락에 바로 답장하기',
        compare: '남의 속도와 내 하루 비교하기',
        'todo-clear': '오늘 계획표 다 비워내야 한다는 압박',
        'pretend-ok': '괜찮은 척 애써 밝게 웃기',
        'clean-room': '청소하기',
        'study-subject': '어학·전공 과목 공부하기',
        'read-mood': '내 기분보다 상대방 눈치 먼저 살피기',
        ruminate: '어제 했던 말이나 실수 곱씹기',
        'force-meaning': '하루의 의미를 억지로 찾아내려 애쓰기',
      },
      inputLabel: '오늘 포기할 일 직접 적기',
      inputPlaceholder: '내가 오늘 내려놓고 싶은 일 직접 적기',
      addButton: '내려놓기',
      paperTitle: '마음의 쉼표 · 포기 영수증',
      paperIssuer: (dateStr) => `${dateStr} · 발행: 숨 고르기 쉼터`,
      stampText: '잘 덜어냈어요',
      emptyPrompt: '위에서 오늘 하지 않기로 한 일을 1~3개 골라보세요.',
      savedMinutesTag: (mins) => `+${mins}분 여유`,
      totalTimeLabel: '오늘 되찾은 마음의 시간',
      guiltLeftLabel: '남은 죄책감',
      footerNote: '덜어낸 만큼 오늘의 숨이 깊어졌어요',
      saveButton: '영수증 만들고 축복받기',
      saveAgainButton: '축복 한 번 더 받기',
      formatDuration: (totalMinutes) => {
        if (totalMinutes <= 0) return '0분';
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        if (hours > 0 && mins > 0) return `${hours}시간 ${mins}분`;
        if (hours > 0) return `${hours}시간`;
        return `${mins}분`;
      },
      blessings: [
        '잘 내려놓았어요. 비워낸 빈자리에 평안과 다정한 축복이 가득 채워지길 바라요.',
        '오늘 덜어낸 시간만큼, 당신의 마음에 햇살 같은 쉼과 위로가 조용히 깃들기를 축복해요.',
        '애쓰지 않아도 괜찮은 하루, 지으신 이의 다정한 품 안에서 편히 숨 쉬길 축복해요.',
        '손에서 내려놓은 일들 대신, 오늘 당신에게 꼭 맞는 온기와 평안이 먼저 찾아오길 바라요.',
      ],
    },
    bgm: {
      ariaLabel: '잔잔한 피아노 배경음악 플레이어',
      drawerKicker: '분위기 고르기 · 잔잔한 피아노',
      collapseButton: '접어두기',
      prePlayHint: '아래 재생 버튼을 누르기 전까지는 자동으로 소리가 나지 않아요.',
      statusPlaying: '잔잔하게 흐르는 중',
      statusPaused: '지금은 조용히 멈춰 있음',
      moodsButton: '분위기 4곡',
      pauseButton: '잠시 멈추기',
      playButton: '🎹 잔잔한 피아노 켜기',
      tracks: {
        meditation: {
          presetLabel: '🌿 평온한 피아노',
          title: '평온히 머무는 오후의 피아노',
          subtitle: '마음의 속도를 천천히 늦추는 선율',
        },
        morning: {
          presetLabel: '☀️ 햇살 같은 아침 피아노',
          title: '창가에 스미는 햇살 피아노',
          subtitle: '부드러운 빛처럼 하루를 여는 연주',
        },
        tired: {
          presetLabel: '🌧️ 지치고 힘들 때 듣는 피아노',
          title: '지치고 힘들 때 기대는 피아노',
          subtitle: '말없이 곁을 지켜주는 따뜻한 건반',
        },
        night: {
          presetLabel: '🌙 외로운 밤에 듣는 피아노',
          title: '외로운 밤을 감싸는 낮은 피아노',
          subtitle: '깊은 밤 조용히 마음을 내려놓는 소리',
        },
      },
    },
    breathing: {
      title: '1분 숨 고르기',
      closeAria: '숨 고르기 닫기',
      inhale: '들이쉬기',
      hold: '머물기',
      exhale: '내쉬기',
      guide: '어깨에 들어간 힘을 잠시 풀고, 지금 이 순간의 숨결만 천천히 따라가 보세요.',
      returnButton: '쉼터로 돌아가기',
    },
  },

  en: {
    meta: { pageTitle: 'Take a Breather · Quiet Sanctuary' },
    onboarding: {
      title: 'Choose your comfortable language',
      subtitle: 'Welcome to a quiet sanctuary to pause, breathe, and let go of hustle pressure.',
      helper: 'You can switch languages anytime from the top bar.',
    },
    nav: {
      brand: 'Take a Breather',
      ariaLabel: 'Main navigation',
      battery: 'Energy Check',
      warmth: 'Daily Warmth',
      justOne: 'Just One',
      receipt: 'Letting Go Receipt',
      breatheButton: 'Pause & Breathe',
      languageButtonLabel: 'Language',
    },
    battery: {
      welcomeA: "It's okay if you've been away for a while. Come back anytime",
      welcomeB: 'A quiet space with no streaks or nagging alerts',
      heading: 'How much battery do you have left right now?',
      pluggedIn: 'Charging cable connected',
      sliderLabel: 'Move the slider or tap one of the presets below',
      presets: {
        15: '15% Running low',
        30: '30% A bit drained',
        60: '60% Doing okay',
        90: '90% Feeling full',
      },
      levels: {
        lowStatus: 'Very low energy today',
        lowMessage:
          "You worked hard just getting through the day. When your battery is this low, you don't need to carry anything extra.",
        midStatus: 'A little worn out',
        midMessage:
          "You seem a bit tired. It's completely fine to set down the heavier things on your mind today.",
        highStatusPlenty: 'Some gentle room to breathe',
        highStatusSteady: 'Flowing at a steady pace',
        highMessage:
          "Your energy feels steady today. Still, you never have to spend every last drop of your battery.",
      },
      paceQuestion: 'Should we pause for a moment, or keep going at this pace?',
      lowEnergyNotice: 'Tasks below have been gently trimmed to match your low battery',
      rechargeButton: 'Plug in for a brief recharge',
      steadyButton: 'Move gently at this pace',
      rechargeFeedback:
        "Good choice. Plug in for a moment and just breathe—doing nothing right now is more than enough.",
      steadyFeedback:
        'Your own pace is the best pace. Take your time and move gently without rushing.',
    },
    warmth: {
      kickerPrefix: 'Today’s Gentle Note',
      nextButton: 'Read another line',
      lines: [
        {
          text: 'Even on days when you accomplish nothing at all, you are already deeply loved. Rest for a moment in the care of the One who made you.',
          theme: 'Loved as you are',
        },
        {
          text: 'Wildflowers and birds never fill out a strict schedule, yet they are cared for. It is safe to set tomorrow’s worries down for today.',
          theme: 'Held without striving',
        },
        {
          text: 'When evening falls, it is not a failure—it is a gentle invitation to rest. A quiet pause belongs in the music too.',
          theme: 'Rhythm of rest',
        },
        {
          text: 'Even if you walk slower than others or sit down on the grass, the kind eyes watching over you never rush you forward.',
          theme: 'Unhurried company',
        },
        {
          text: 'Gentle hands guide you beside quiet waters to mend your tired heart. You do not need to prove anything to be held.',
          theme: 'Quiet waters',
        },
        {
          text: 'A day where you honored your honest pace is far warmer and deeper than a day checked off to perfection.',
          theme: 'Honest pace',
        },
        {
          text: 'Even in this single breath in and out, quiet warmth and care surround your day without making a sound.',
          theme: 'Peace in every breath',
        },
        {
          text: 'When what you hold feels too heavy, it is okay to stand with empty hands. Peace settles into open hands first.',
          theme: 'Room for peace',
        },
        {
          text: 'Dear one, I neither slumber nor sleep; I watch over you and love you steadily without changing.',
          theme: 'Unchanging care',
        },
        {
          text: 'Do not worry about tomorrow, for tomorrow will carry its own care. Today has enough of its own—let today simply be enough.',
          theme: 'One day at a time',
        },
      ],
    },
    watch: {
      title: 'Watch Heart Rate Sync (Optional)',
      onLabel: 'On',
      offLabel: 'Off',
      helperText:
        'Every feature works seamlessly without connecting a device. Turn it on lightly only when you want to.',
      infoAriaLabel: 'Toggle watch heart rate sync details',
      infoSpikeTitle: 'Temporary spikes ignored',
      infoSpikeBody:
        'Brief heart rate increases—like right before a presentation or climbing stairs—are ignored. It only responds when a resting heart rate stays at 100+ BPM (or +15 BPM above baseline) for 20–30+ minutes without movement.',
      infoGentleTitle: 'A gentle, caring check-in',
      infoGentleBody:
        'Instead of alarms or nagging, it softly checks how you are doing and leaves the choice entirely up to you.',
      bpmUnit: 'BPM',
      durations: {
        calm: 'Resting calmly',
        briefSpike: '2 min rise · Movement detected',
        sustainedHigh: 'Sustained 26 min · At rest (+34 BPM)',
      },
      spikeToggleOn: 'Clear stair-climb state',
      spikeToggleOff: 'Climbing stairs · Brief spike (Ignored)',
      spikeMessage:
        'Your heart rate rose briefly from movement and settled right back down. Since it was temporary, no alert was shown.',
      checkinHeader: 'Quiet Check-In',
      cycleCheckin: 'See another note',
      checkinMessages: [
        'Your heart was racing for quite a while. You did so well getting through a tense moment today.',
        'It seems your heart stayed busy or tense for a long time. You can pause for a breath now, or keep going at your own pace.',
        'Your heart worked hard for a long stretch. Whatever happened, holding your own pace today is more than enough.',
        'Did it feel like you were running non-stop? Feel free to pause for a breather, or stay right in your current flow.',
      ],
      breatheAction: 'Take a breather',
      keepGoingAction: 'Keep going as I am',
    },
    justOne: {
      kicker: 'Just One · Looking at one gentle step at a time',
      stats: (visibleCount, completedCount) =>
        `${visibleCount} tucked away · ${completedCount} breaths completed`,
      heading: 'Just this one thing is enough right now',
      careLabel: 'Ultra-light care card',
      currentLabel: 'One gentle thing in front of you',
      emptyLabel: 'Open space',
      emptyTitle: 'Right now, it is completely okay to do nothing and simply rest',
      completeButton: 'Did it',
      passButton: 'Pass',
      inputLabel: 'Set down a thought on your mind',
      inputPlaceholder: 'Set down whatever is circling your mind here',
      addButton: 'Add',
      backlogToggle: (count) =>
        `Tucked-away list (${count}) · Hidden so it never feels overwhelming`,
      backlogEmpty: 'Nothing waiting in the list right now.',
      restingTag: '(Saved for another day)',
      deleteAria: (text) => `Remove ${text} from list`,
      samples: {
        sample1: 'Send one short reply to an email you put off',
        sample2: 'Clear one cup from the desk and open a window for 3 minutes',
        sample3: 'Glance lightly over tomorrow’s schedule',
      },
      careActions: [
        'Drink a glass of water slowly',
        'Look out at the sky for 10 quiet seconds',
        'Drop your shoulders and let out one long sigh',
        'Warm your palms together and rest them gently over your eyes',
        'Pour a warm sip of tea into your favorite mug',
      ],
      feedback: {
        careDone: 'Taking a quiet moment to care for yourself matters today too.',
        taskDone: 'That is plenty. Doing just this one thing carried you through.',
        passed: 'Set it aside for now and swapped in something gentle and light.',
        recharging: 'Plugged in to recharge. Leaving only one gentle care action here.',
      },
    },
    receipt: {
      kicker: 'Okay to skip today · Pick up to 3',
      selectedCount: (count) => `${count} / 3 selected`,
      heading: 'Today’s Letting Go · Peace Receipt',
      presets: {
        perfection: 'Trying to do everything perfectly',
        replies: 'Replying to every message right away',
        compare: 'Comparing my pace to someone else’s day',
        'todo-clear': 'Pressure to empty today’s entire to-do list',
        'pretend-ok': 'Forcing a bright smile when I’m tired',
        'clean-room': 'Cleaning the room',
        'study-subject': 'Studying a tough subject today',
        'read-mood': 'Reading everyone’s mood before checking my own',
        ruminate: 'Replaying yesterday’s words or small mistakes',
        'force-meaning': 'Forcing myself to find deep meaning in every day',
      },
      inputLabel: 'Write something you want to let go of today',
      inputPlaceholder: 'Write anything you choose to let go of today',
      addButton: 'Let go',
      paperTitle: 'A Pause for the Heart · Letting Go Receipt',
      paperIssuer: (dateStr) => `${dateStr} · Issued by Quiet Sanctuary`,
      stampText: 'Well released',
      emptyPrompt: 'Pick 1 to 3 things above that you choose not to carry today.',
      savedMinutesTag: (mins) => `+${mins}m peace`,
      totalTimeLabel: 'Peaceful time reclaimed today',
      guiltLeftLabel: 'Remaining guilt',
      footerNote: 'The more you let go, the deeper your breath becomes',
      saveButton: 'Issue receipt & receive blessing',
      saveAgainButton: 'Celebrate & bless again',
      formatDuration: (totalMinutes) => {
        if (totalMinutes <= 0) return '0m';
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
        if (hours > 0) return `${hours}h`;
        return `${mins}m`;
      },
      blessings: [
        'You let go so well. May peace and gentle warmth fill every open space you created today.',
        'For every minute you reclaimed, may quiet sunlight, rest, and comfort gently settle into your heart.',
        'A day where you do not have to strive—may you breathe easily within steady, loving care.',
        'In place of what you set down, may the exact warmth and peace you need find you first today.',
      ],
    },
    bgm: {
      ariaLabel: 'Gentle piano background player',
      drawerKicker: 'Choose a mood · Gentle Piano',
      collapseButton: 'Collapse',
      prePlayHint: 'Audio stays silent until you press the play button below.',
      statusPlaying: 'Playing softly',
      statusPaused: 'Quietly paused',
      moodsButton: '4 Moods',
      pauseButton: 'Pause',
      playButton: '🎹 Play Gentle Piano',
      tracks: {
        meditation: {
          presetLabel: '🌿 Peaceful Piano',
          title: 'Unrushed Afternoon Piano',
          subtitle: 'Soft keys to gently slow down your mind',
        },
        morning: {
          presetLabel: '☀️ Morning Sunlight Piano',
          title: 'Warm Morning Light Piano',
          subtitle: 'A soft, sunlit melody to begin gently',
        },
        tired: {
          presetLabel: '🌧️ Piano for Tired Days',
          title: 'Comforting Keys for Heavy Days',
          subtitle: 'Warm piano notes quietly sitting beside you',
        },
        night: {
          presetLabel: '🌙 Late-Night Quiet Piano',
          title: 'Low Midnight Rest Piano',
          subtitle: 'Soft tones to set the day down at night',
        },
      },
    },
    breathing: {
      title: 'One-Minute Breather',
      closeAria: 'Close breathing space',
      inhale: 'Breathe in',
      hold: 'Hold softly',
      exhale: 'Breathe out',
      guide: 'Let your shoulders drop and simply follow the gentle rhythm of this single breath.',
      returnButton: 'Return to sanctuary',
    },
  },

  ja: {
    meta: { pageTitle: 'ひと息つく · 小さな休息所' },
    onboarding: {
      title: '心地よい言葉で休みましょう',
      subtitle: '忙しい毎日から少し離れて、心をそっと下ろせる場所へようこそ。',
      helper: 'いつでも上のメニューから言語を切り替えられます。',
    },
    nav: {
      brand: 'ひと息つく',
      ariaLabel: '主なセクションへ移動',
      battery: 'エネルギー確認',
      warmth: '今日のぬくもり',
      justOne: 'いま一つだけ',
      receipt: '手放しレシート',
      breatheButton: '少し深呼吸',
      languageButtonLabel: '言語',
    },
    battery: {
      welcomeA: 'しばらく来られなくても大丈夫。いつでも戻ってきてね',
      welcomeB: '連続記録も急かす通知もない静かな場所',
      heading: 'いま、あなたの心のバッテリーは何％くらい残っていますか？',
      pluggedIn: '充電ケーブル接続中',
      sliderLabel: 'スライダーを動かすか、下のボタンを選んでみてください',
      presets: {
        15: '15% ぎりぎり',
        30: '30% 少しお疲れ',
        60: '60% ほどほど',
        90: '90% ゆとりあり',
      },
      levels: {
        lowStatus: 'エネルギーがとても少ない状態です',
        lowMessage:
          'ここまで耐えてきて本当にお疲れさまでした。バッテリーが少ないときは、これ以上何も背負わなくて大丈夫です。',
        midStatus: '少し疲れがたまっています',
        midMessage:
          '少し疲れているようですね。今日やらなければならない重いことは、少し降ろしてもいい日ですよ。',
        highStatusPlenty: '心に少し余白があります',
        highStatusSteady: '穏やかな流れの中にいます',
        highMessage:
          '今日の調子は悪くなさそうですね。それでも、残りのバッテリーを最後まで使い切る必要はありません。',
      },
      paceQuestion: 'いまは少し立ち止まる？それともこのまま進む？',
      lowEnergyNotice: 'バッテリーが少ないため、下のタスク表示を自動で減らしました',
      rechargeButton: '少し充電コードをつなぐ',
      steadyButton: 'このペースでゆっくり進む',
      rechargeFeedback:
        'いいですね。少しだけ電源をつないで息を整えましょう。何もしなくても十分な時間です。',
      steadyFeedback:
        'あなたの歩幅がいちばんです。急がず、今の速さのまま歩いていきましょう。',
    },
    warmth: {
      kickerPrefix: '今日のひとこと',
      nextButton: '別の言葉を読む',
      lines: [
        {
          text: '何も成し遂げられなかった日でも、あなたはすでに十分に愛される存在です。あなたを造られた方の腕の中で、少し休んでいてくださいね。',
          theme: '存在そのものへの愛',
        },
        {
          text: '野のゆりも空の鳥も、ぎっしり予定表を埋めなくても大切に養われています。明日の心配は、今日はそっと脇に置いておきましょう。',
          theme: '見守りと安心',
        },
        {
          text: '日が暮れて暗くなるのは失敗ではなく、「休んでいいよ」という優しい合図。休符も楽譜の大切な一部です。',
          theme: '安らぎのリズム',
        },
        {
          text: '誰かより少しゆっくり歩いても、草むらに座り込んでも、あなたを見つめる優しいまなざしは一度も急かしません。',
          theme: '急かさないまなざし',
        },
        {
          text: '静かな水辺へ導く手が、今日疲れた心をそっと癒やそうとしています。何かを証明しなくても、もうそばにいてくれます。',
          theme: '静かな水辺',
        },
        {
          text: '完璧にやり切った一日よりも、自分の心の正直なペースに気づいてあげた一日のほうが、ずっと深くて温かいものです。',
          theme: '正直なペース',
        },
        {
          text: '大きく息を吸って吐くこの瞬間にも、あなたを形づくった方の温もりは音もなく今日を包んでいます。',
          theme: '呼吸の中の平安',
        },
        {
          text: '手に抱えた荷物が重すぎるときは、少し下ろして空っぽの手で立っていてもいいんです。その空いた手にまず平安が届きます。',
          theme: '手放した手のひら',
        },
        {
          text: '愛する人よ、わたしはまどろむことも休むこともなく、変わらずあなたを守り愛しているよ。',
          theme: '変わらない守り',
        },
        {
          text: '明日のことまで思い悩むことはありません。明日のことは明日が思い悩みます。一日の苦労はその日だけで十分なのです。',
          theme: '今日だけを見つめる',
        },
      ],
    },
    watch: {
      title: 'ウォッチ心拍数連携（任意）',
      onLabel: 'オン',
      offLabel: 'オフ',
      helperText:
        '端末をつながなくてもすべての機能をそのまま使えます。必要なときだけ気軽にオンにしてみてください。',
      infoAriaLabel: 'ウォッチ心拍数連携の説明を開く',
      infoSpikeTitle: '一時的な上昇は除外',
      infoSpikeBody:
        '発表直前や階段を上るときのような一時的な心拍の上昇は見送ります。動きのない安静状態で100+ BPM（または平常時より+15 BPM）が20〜30分以上続いたときだけ静かに反応します。',
      infoGentleTitle: 'やさしく声をかけます',
      infoGentleBody:
        '警告や小言の代わりに今の調子をそっと気にかけて、どうするかはすべてあなたの選択に委ねます。',
      bpmUnit: 'BPM',
      durations: {
        calm: '穏やかな状態を維持中',
        briefSpike: '2分間上昇 · 動きを検知',
        sustainedHigh: '26分継続 · 動きなし (+34 BPM)',
      },
      spikeToggleOn: '階段上昇テストを戻す',
      spikeToggleOff: '階段を上る · 一時的上昇（無視）',
      spikeMessage:
        '先ほど移動によって心拍数が少し上がりましたが、すぐ落ち着きました。一時的な動きのため通知は出していません。',
      checkinHeader: '静かな気遣いメッセージ',
      cycleCheckin: '別の言葉を見る',
      checkinMessages: [
        'さっきまで心臓がかなり長いあいだ速く打っていましたね。緊張する場面をよく乗り越えて、今日は本当にお疲れさまでした。',
        '長いあいだ心が忙しかったり緊張したままだったのかもしれません。今はひと息ついてもいいし、このまま進んでも大丈夫です。',
        '心臓がずいぶん頑張っていましたね。何があっても今日あなたのペースで乗り切っただけで十分ですよ。',
        'ずっと走り続けている感じがしましたか？よかったら一休みして、そうでなければ今の流れをそのまま続けてもいいですよ。',
      ],
      breatheAction: '少し深呼吸する',
      keepGoingAction: 'このままにする',
    },
    justOne: {
      kicker: 'いま一つだけ · 一度にひとつだけ見つめる',
      stats: (visibleCount, completedCount) =>
        `預けた思い ${visibleCount}件 · 今日のひと息 ${completedCount}回`,
      heading: 'いまは、これひとつだけで十分です',
      careLabel: 'いちばん軽いケアカード',
      currentLabel: 'いま目の前に置いたたったひとつのこと',
      emptyLabel: '空いている時間',
      emptyTitle: 'いまは何もせず、ただ休んでいても大丈夫です',
      completeButton: 'できた',
      passButton: 'パス',
      inputLabel: '頭の中のやることを手放す',
      inputPlaceholder: '頭に残っていることをここにそっと預けてください',
      addButton: '預ける',
      backlogToggle: (count) =>
        `隠しているリスト (${count}件) · 負担にならないようしまっています`,
      backlogEmpty: '預けているタスクはまだありません。',
      restingTag: '（今日はお休みの順番）',
      deleteAria: (text) => `${text} をリストから削除`,
      samples: {
        sample1: '後回しにしていたメールを1通だけ短く返信する',
        sample2: '机の上のコップを片付けて3分だけ換気する',
        sample3: '明日の予定を軽く眺めておく',
      },
      careActions: [
        'コップ1杯の水をゆっくり飲む',
        '窓の外の空を10秒だけぼんやり眺める',
        '肩の力を抜いて大きく息を吐き出す',
        '両手を温めてそっと目の上に乗せる',
        'お気に入りのマグに温かいお茶を一口分いれる',
      ],
      feedback: {
        careDone: '小さなひと息も、今日を守る大切なことのひとつです。',
        taskDone: '十分です。これひとつだけでも今日をよく乗り越えました。',
        passed: 'いったん脇に置いて、とても軽いケアに変えてみました。',
        recharging: '充電モードにしました。いまは軽いケアをひとつだけ残しておきます。',
      },
    },
    receipt: {
      kicker: '今日はしなくていいこと · 最大3つ選択',
      selectedCount: (count) => `${count} / 3 選択中`,
      heading: '今日の手放し · あきらめレシート',
      presets: {
        perfection: '完璧にやり切ろうとする気持ち',
        replies: 'すべての連絡にすぐ返信すること',
        compare: '誰かのペースと今日を比べること',
        'todo-clear': '予定を全部終わらせなければという焦り',
        'pretend-ok': '大丈夫なふりをして無理に笑うこと',
        'clean-room': '掃除をすること',
        'study-subject': '語学や専門科目の勉強をすること',
        'read-mood': '自分の気持ちより相手の顔色を先に伺うこと',
        ruminate: '昨日の言葉や小さな失敗を思い返すこと',
        'force-meaning': '一日の意味を無理に見つけようと頑張ること',
      },
      inputLabel: '今日手放したいことを自分で書く',
      inputPlaceholder: '今日手放したいことを自由に書いてみてください',
      addButton: '手放す',
      paperTitle: '心の句読点 · 手放しレシート',
      paperIssuer: (dateStr) => `${dateStr} · 発行：ひと息つく休息所`,
      stampText: 'よく手放しました',
      emptyPrompt: '上から今日やらないと決めることを1〜3つ選んでみてください。',
      savedMinutesTag: (mins) => `+${mins}分のゆとり`,
      totalTimeLabel: '今日取り戻した心の時間',
      guiltLeftLabel: '残った罪悪感',
      footerNote: '手放したぶんだけ、今日の呼吸が深くなりました',
      saveButton: 'レシートを発行して祝福を受け取る',
      saveAgainButton: 'もう一度祝福を受け取る',
      formatDuration: (totalMinutes) => {
        if (totalMinutes <= 0) return '0分';
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        if (hours > 0 && mins > 0) return `${hours}時間${mins}分`;
        if (hours > 0) return `${hours}時間`;
        return `${mins}分`;
      },
      blessings: [
        '上手に手放せましたね。空いた場所に平安と優しい祝福がいっぱい満たされますように。',
        '今日取り戻した時間のぶんだけ、あなたの心に陽だまりのような休息と慰めがそっと宿りますように。',
        '頑張らなくても大丈夫な一日、優しいぬくもりに包まれて安心して息ができますように。',
        '手から離したことの代わりに、今のあなたにぴったりの温かさと平安が先に届きますように。',
      ],
    },
    bgm: {
      ariaLabel: '穏やかなピアノBGMプレーヤー',
      drawerKicker: '雰囲気を選ぶ · 穏やかなピアノ',
      collapseButton: 'たたむ',
      prePlayHint: '再生ボタンを押すまで音は自動で流れません。',
      statusPlaying: '静かに流れています',
      statusPaused: 'いまは静かに停止中',
      moodsButton: '雰囲気 4曲',
      pauseButton: '一時停止',
      playButton: '🎹 穏やかなピアノを流す',
      tracks: {
        meditation: {
          presetLabel: '🌿 穏やかなピアノ',
          title: '午後にそっと寄り添うピアノ',
          subtitle: '心の速度をゆっくり緩める旋律',
        },
        morning: {
          presetLabel: '☀️ 陽だまりの朝ピアノ',
          title: '窓辺に差し込む朝のピアノ',
          subtitle: '柔らかな光のように一日を開く音色',
        },
        tired: {
          presetLabel: '🌧️ 疲れた日に聴くピアノ',
          title: '疲れたときに寄り添うピアノ',
          subtitle: '言葉なくそばにいてくれる温かい鍵盤',
        },
        night: {
          presetLabel: '🌙 寂しい夜に聴くピアノ',
          title: '寂しい夜を包む低いピアノ',
          subtitle: '深い夜に静かに心を下ろす音',
        },
      },
    },
    breathing: {
      title: '1分間の深呼吸',
      closeAria: '深呼吸を閉じる',
      inhale: '息を吸う',
      hold: '少し止める',
      exhale: '息を吐く',
      guide: '肩の力をそっと抜いて、いまこの瞬間の呼吸だけゆっくり追いかけてみましょう。',
      returnButton: '休息所へ戻る',
    },
  },

  zh: {
    meta: { pageTitle: '缓一口气 · 小小休息站' },
    onboarding: {
      title: '选择你觉得自在的语言',
      subtitle: '欢迎来到这个没有催促与压力的小小休息站，随时停下来缓一口气。',
      helper: '随时都可以从顶部栏切换语言。',
    },
    nav: {
      brand: '缓一口气',
      ariaLabel: '主导航',
      battery: '能量打卡',
      warmth: '今日暖意',
      justOne: '此刻只做一件',
      receipt: '放下收据',
      breatheButton: '先喘口气',
      languageButtonLabel: '语言',
    },
    battery: {
      welcomeA: '很久没来也没关系，随时回来就好',
      welcomeB: '没有连续打卡、没有提醒打扰的安静角落',
      heading: '此刻，你的心理电量大概还剩百分之多少？',
      pluggedIn: '已接上充电线',
      sliderLabel: '滑动调节，或轻点下方按钮',
      presets: {
        15: '15% 快耗尽了',
        30: '30% 有点累了',
        60: '60% 还算平稳',
        90: '90% 很充裕',
      },
      levels: {
        lowStatus: '能量很低的一天',
        lowMessage:
          '撑到现在真的很不容易。电量见底的时候，不需要再往身上加任何负担了。',
        midStatus: '稍微有点透支',
        midMessage:
          '感觉你有些疲惫。今天可以把心里沉重的事情稍微放一放，没关系的。',
        highStatusPlenty: '心里有些余地',
        highStatusSteady: '状态平缓流动中',
        highMessage:
          '今天的状态还不错，不过也不必把每一格电量都用到最后一滴。',
      },
      paceQuestion: '现在要轻轻停下来歇会儿，还是按这个节奏继续？',
      lowEnergyNotice: '因为电量偏低，已自动减少下方显示的任务数量',
      rechargeButton: '先插上充电线歇会儿',
      steadyButton: '按这个速度慢慢走',
      rechargeFeedback:
        '很好，先接上充电线呼吸一下吧。什么都不做，也已经是足够好的一段时光。',
      steadyFeedback:
        '你自己的步调就是最好的步调。不慌不忙，就照现在的速度走下去。',
    },
    warmth: {
      kickerPrefix: '今日一句暖意',
      nextButton: '换一句读读',
      lines: [
        {
          text: '哪怕在什么都没有做成的一天里，你依然是深深被爱着的存在。在造你之主的怀抱里，先安心靠一会儿吧。',
          theme: '本身就被珍爱',
        },
        {
          text: '野地的百合和天空的飞鸟都不必填满计划表，却依然被细心照料。明天的忧虑，今天就先轻轻放下吧。',
          theme: '被顾念的安心',
        },
        {
          text: '日落天黑并不是失败，而是温柔地告诉你“可以休息了”。休止符也是乐谱里珍贵的一部分。',
          theme: '安息的节奏',
        },
        {
          text: '就算比别人走得慢一点，或暂时坐在草地上歇脚，那双温柔注视你的眼睛也从未催促过你。',
          theme: '不催促的陪伴',
        },
        {
          text: '牵引你来到安静水边的手，正想抚平你今日的疲惫。不必证明什么，这份陪伴一直都在你身旁。',
          theme: '安静的水边',
        },
        {
          text: '比起把每一件事都做到完美，能察觉并尊重自己内心真实节奏的一天，要深厚温暖得多。',
          theme: '诚实的节奏',
        },
        {
          text: '就在这一呼一吸的片刻里，创造你的那份温柔也正悄无声息地环绕着你的今天。',
          theme: '呼吸间的平安',
        },
        {
          text: '手里提着的东西太重时，不妨暂时放下，空着手站一会儿。平安会最先落进松开的掌心。',
          theme: '留白的位置',
        },
        {
          text: '亲爱的孩子，我不打盹也不睡觉，始终如一地守护你、爱着你。',
          theme: '不变的守护',
        },
        {
          text: '不要为明天忧虑，因为明天自有明天的忧虑；一天的难处一天当就够了。',
          theme: '只看今天',
        },
      ],
    },
    watch: {
      title: '手表心率连接（可选）',
      onLabel: '已开启',
      offLabel: '已关闭',
      helperText:
        '不连接设备也能完整使用所有功能。只在你想的时候轻轻打开即可。',
      infoAriaLabel: '展开手表心率连接说明',
      infoSpikeTitle: '忽略短暂升高',
      infoSpikeBody:
        '像演讲前或爬楼梯那样短暂的心率上升会被自动忽略。只有在无明显身体活动、静息状态下心率持续 100+ BPM（或高于平常 +15 BPM）达 20–30 分钟以上时，才会轻轻回应。',
      infoGentleTitle: '温柔地向你问候',
      infoGentleBody:
        '没有警报或说教，只是温柔地问候你此刻好不好，把选择权完全交还给你。',
      bpmUnit: 'BPM',
      durations: {
        calm: '保持平稳状态中',
        briefSpike: '上升 2 分钟 · 检测到身体活动',
        sustainedHigh: '持续 26 分钟 · 静息状态 (+34 BPM)',
      },
      spikeToggleOn: '关闭爬楼梯模拟',
      spikeToggleOff: '爬楼梯 · 短暂心率上升（忽略）',
      spikeMessage:
        '刚才因走动心率短暂升高，但很快就回落了。因为只是短暂活动，所以没有弹出提醒。',
      checkinHeader: '安静的问候',
      cycleCheckin: '换一句问候',
      checkinMessages: [
        '刚才你的心跳持续偏快了挺长时间呢。撑过紧张的时刻，今天真的辛苦了。',
        '看来心里紧绷或忙碌了好一阵子。现在可以稍微喘口气，或者继续按原节奏走也没关系。',
        '心脏刚才一直很努力呢。不管经历了什么，今天能按自己的步调走过来就已经足够了。',
        '感觉像一直在不停奔跑吗？想的话就停下来歇一口气，或者保持现在的节奏继续也很好。',
      ],
      breatheAction: '先喘口气',
      keepGoingAction: '就这样吧',
    },
    justOne: {
      kicker: '此刻只做一件 · 每次只看眼前这一件',
      stats: (visibleCount, completedCount) =>
        `暂存想法 ${visibleCount} 项 · 今日已完成呼吸 ${completedCount} 次`,
      heading: '现在这一刻，做好这一件就够了',
      careLabel: '超轻柔照顾卡片',
      currentLabel: '此刻放在眼前的唯一一件事',
      emptyLabel: '留白时间',
      emptyTitle: '现在什么都不做，就这样好好歇着也完全可以',
      completeButton: '做到了',
      passButton: '跳过',
      inputLabel: '把脑海里的待办放下来',
      inputPlaceholder: '把脑子里绕来绕去的事轻轻放进这里',
      addButton: '放好',
      backlogToggle: (count) =>
        `已收起的列表 (${count}项) · 为了不给你压力先藏起来了`,
      backlogEmpty: '暂时没有存放其他待办事项。',
      restingTag: '（今天先轮休）',
      deleteAria: (text) => `从列表中移除 ${text}`,
      samples: {
        sample1: '只给搁置的一封邮件简短回一句话',
        sample2: '收拾桌上的水杯并开窗透气 3 分钟',
        sample3: '轻松看一眼明天的日程',
      },
      careActions: [
        '慢慢喝一杯温水',
        '看向窗外天空发呆 10 秒钟',
        '放松肩膀，深深吐出一口气',
        '搓热双手，轻轻敷在闭上的眼睛上',
        '用喜欢的杯子倒一小口热茶',
      ],
      feedback: {
        careDone: '哪怕是小小的喘息，也是今天很珍贵的照顾。',
        taskDone: '足够好了。今天能完成这一件就已经很棒了。',
        passed: '先把它放一边，换成一件很轻柔的小事吧。',
        recharging: '已进入充电状态，现在只为你留下一件轻柔的小照顾。',
      },
    },
    receipt: {
      kicker: '今天不做也可以的事 · 最多选 3 项',
      selectedCount: (count) => `已选 ${count} / 3`,
      heading: '今日放下清单 · 放弃收据',
      presets: {
        perfection: '想要把每件事都做到完美的心情',
        replies: '每一条消息都立刻回复',
        compare: '拿别人的速度和自己的一天比较',
        'todo-clear': '非要把今天计划表清空的压力',
        'pretend-ok': '明明很累却勉强挤出笑脸',
        'clean-room': '打扫房间',
        'study-subject': '学习某门功课或外语',
        'read-mood': '先顾虑别人脸色胜过自己的感受',
        ruminate: '反复回想昨天说错的话或小失误',
        'force-meaning': '强迫自己给每一天找出深刻意义',
      },
      inputLabel: '自己写下今天想放下的事',
      inputPlaceholder: '写下一件你决定今天先放下的事',
      addButton: '放下',
      paperTitle: '心灵停顿 · 放弃收据',
      paperIssuer: (dateStr) => `${dateStr} · 签发：缓一口气休息站`,
      stampText: '放得真好',
      emptyPrompt: '在上方选出 1–3 件今天决定不再勉强自己的事吧。',
      savedMinutesTag: (mins) => `+${mins}分钟余裕`,
      totalTimeLabel: '今天找回的内心时间',
      guiltLeftLabel: '剩余内疚感',
      footerNote: '放下多少，今天的呼吸就轻盈多少',
      saveButton: '生成收据并接收祝福',
      saveAgainButton: '再收一次祝福',
      formatDuration: (totalMinutes) => {
        if (totalMinutes <= 0) return '0分钟';
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        if (hours > 0 && mins > 0) return `${hours}小时 ${mins}分钟`;
        if (hours > 0) return `${hours}小时`;
        return `${mins}分钟`;
      },
      blessings: [
        '放下得真好。愿平安与温柔的祝福，轻轻填满你今天腾出来的每一处空隙。',
        '今天省下来的每一刻时间，都愿化作阳光般的休憩与安慰，静静落在你心里。',
        '不必逞强的一天，愿你在柔和慈爱的照看里舒展地呼吸。',
        '代替那些你放下的重担，愿刚刚好适合你的暖意与平安先找到你。',
      ],
    },
    bgm: {
      ariaLabel: '轻柔钢琴背景音乐播放器',
      drawerKicker: '选择氛围 · 轻柔钢琴',
      collapseButton: '收起',
      prePlayHint: '在你点击下方播放键之前，不会自动出声。',
      statusPlaying: '正在轻轻流淌',
      statusPaused: '此刻安静暂停中',
      moodsButton: '4 种氛围',
      pauseButton: '先暂停',
      playButton: '🎹 打开轻柔钢琴',
      tracks: {
        meditation: {
          presetLabel: '🌿 平静钢琴',
          title: '午后慢下来的平静钢琴',
          subtitle: '让心绪慢慢放缓的温柔旋律',
        },
        morning: {
          presetLabel: '☀️ 晨光钢琴',
          title: '洒进窗台的阳光钢琴',
          subtitle: '像柔和晨光一样开启今天',
        },
        tired: {
          presetLabel: '🌧️ 疲惫时听的钢琴',
          title: '累了时可以依靠的钢琴',
          subtitle: '不言不语静静陪在身旁的琴键',
        },
        night: {
          presetLabel: '🌙 深夜低吟钢琴',
          title: '包裹孤单夜晚的低沉钢琴',
          subtitle: '在夜深时轻轻放下思绪的声音',
        },
      },
    },
    breathing: {
      title: '1 分钟深呼吸',
      closeAria: '关闭深呼吸窗口',
      inhale: '轻轻吸气',
      hold: '停住感受',
      exhale: '缓缓呼气',
      guide: '把紧绷的肩膀沉下来，只专心跟着眼前这一口呼吸的节奏。',
      returnButton: '回到休息站',
    },
  },

  es: {
    meta: { pageTitle: 'Toma un Respiro · Refugio Tranquilo' },
    onboarding: {
      title: 'Elige el idioma que prefieras',
      subtitle: 'Bienvenido a un refugio sin prisas ni exigencias, para descansar un momento.',
      helper: 'Puedes cambiar el idioma en cualquier momento desde la barra superior.',
    },
    nav: {
      brand: 'Toma un Respiro',
      ariaLabel: 'Navegación principal',
      battery: 'Tu Energía',
      warmth: 'Calma Diaria',
      justOne: 'Solo Uno',
      receipt: 'Recibo de Soltar',
      breatheButton: 'Respirar un momento',
      languageButtonLabel: 'Idioma',
    },
    battery: {
      welcomeA: 'Está bien si llevas tiempo sin entrar. Vuelve cuando quieras',
      welcomeB: 'Un espacio sereno, sin rachas ni alertas molestas',
      heading: '¿Cuánta batería te queda en este momento?',
      pluggedIn: 'Cable de carga conectado',
      sliderLabel: 'Mueve el control o toca una de las opciones de abajo',
      presets: {
        15: '15% Al límite',
        30: '30% Algo agotada',
        60: '60% Estable',
        90: '90% Con holgura',
      },
      levels: {
        lowStatus: 'Tu energía está muy bajita hoy',
        lowMessage:
          'Te has esforzado mucho para llegar hasta aquí. Cuando tu batería está así de baja, no necesitas cargar con nada más.',
        midStatus: 'Un poco cansada',
        midMessage:
          'Se nota algo de cansancio. Hoy es un buen día para soltar las cosas más pesadas.',
        highStatusPlenty: 'Tienes espacio para respirar',
        highStatusSteady: 'Fluyendo con serenidad',
        highMessage:
          'Hoy tu ánimo se siente estable. Aun así, no hace falta gastar hasta la última gota de energía.',
      },
      paceQuestion: '¿Hacemos una breve pausa ahora, o seguimos a este ritmo?',
      lowEnergyNotice: 'Al tener poca batería, redujimos automáticamente la lista de abajo',
      rechargeButton: 'Enchufarme para recargar un poco',
      steadyButton: 'Seguir despacio a este ritmo',
      rechargeFeedback:
        'Qué buena elección. Quédate un momento respirando; no hacer nada ahora ya es suficiente.',
      steadyFeedback:
        'Tu propio paso es el mejor. Avanza con calma y sin ninguna prisa.',
    },
    warmth: {
      kickerPrefix: 'Calma de Hoy',
      nextButton: 'Leer otra frase',
      lines: [
        {
          text: 'Incluso en los días en que no logras hacer nada, ya eres profundamente amado tal como eres. Descansa un instante en los brazos de Quien te creó.',
          theme: 'Amado sin condiciones',
        },
        {
          text: 'Los lirios del campo y las aves del cielo no llenan agendas estrictas y aun así son cuidados. Hoy puedes dejar a un lado la carga del mañana.',
          theme: 'Cuidado y reposo',
        },
        {
          text: 'Que caiga la tarde no es un fracaso; es una señal tierna de que ya puedes descansar. Los silencios también forman parte de la música.',
          theme: 'Ritmo de descanso',
        },
        {
          text: 'Aunque camines más lento que los demás o te sientes un rato en la hierba, la mirada buena que te acompaña nunca te apura.',
          theme: 'Compañía sin prisa',
        },
        {
          text: 'Unas manos serenas te guían junto a aguas tranquilas para sanar tu cansancio. No tienes que demostrar nada para ser sostenido.',
          theme: 'Aguas tranquilas',
        },
        {
          text: 'Un día en el que respetaste tu ritmo honesto es mucho más cálido y valioso que un día cumplido a la perfección.',
          theme: 'Ritmo honesto',
        },
        {
          text: 'Incluso en este simple respirar hacia adentro y hacia afuera, una calidez silenciosa envuelve todo tu día.',
          theme: 'Paz en cada aliento',
        },
        {
          text: 'Cuando lo que cargas pesa demasiado, está bien soltarlo y quedarte con las manos vacías. La paz llega primero a las manos abiertas.',
          theme: 'Manos abiertas',
        },
        {
          text: 'Amor mío, ni me duermo ni descanso; te cuido y te amo sin cambiar jamás.',
          theme: 'Cuidado constante',
        },
        {
          text: 'No te afanes por el día de mañana, porque el mañana traerá su propio cuidado. Basta a cada día su propio peso.',
          theme: 'Solo por hoy',
        },
      ],
    },
    watch: {
      title: 'Sincronizar Ritmo Cardíaco (Opcional)',
      onLabel: 'Activado',
      offLabel: 'Apagado',
      helperText:
        'Todas las funciones trabajan igual sin conectar un reloj. Enciéndelo suavemente solo si lo deseas.',
      infoAriaLabel: 'Desplegar información sobre la sincronización del reloj',
      infoSpikeTitle: 'Ignora picos pasajeros',
      infoSpikeBody:
        'Se ignoran las subidas breves de pulso, como al subir escaleras o antes de hablar en público. Solo responde si el pulso en reposo supera 100+ BPM (o +15 BPM sobre tu base) durante 20–30+ minutos sin movimiento.',
      infoGentleTitle: 'Un saludo amable y cercano',
      infoGentleBody:
        'En lugar de alarmas o regaños, te pregunta con cariño cómo estás y deja la decisión completamente en tus manos.',
      bpmUnit: 'BPM',
      durations: {
        calm: 'En calma estable',
        briefSpike: 'Subida de 2 min · Movimiento detectado',
        sustainedHigh: '26 min continuos · En reposo (+34 BPM)',
      },
      spikeToggleOn: 'Quitar estado de escaleras',
      spikeToggleOff: 'Subiendo escaleras · Pico breve (Ignorado)',
      spikeMessage:
        'Tu pulso subió un momento por el movimiento y volvió a bajar enseguida. Al ser pasajero, no mostramos ninguna alerta.',
      checkinHeader: 'Saludo Tranquilo',
      cycleCheckin: 'Ver otro mensaje',
      checkinMessages: [
        'Tu corazón estuvo latiendo rápido durante un buen rato. Lo hiciste muy bien atravesando un momento tenso hoy.',
        'Parece que tu corazón estuvo acelerado o tenso bastante tiempo. Puedes tomar un respiro ahora o seguir así, como prefieras.',
        'Tu corazón se esforzó mucho hoy. Pase lo que pase, sostener tu propio ritmo hoy ya es más que suficiente.',
        '¿Sentiste que no dejabas de correr? Si quieres descansa un segundo, o continúa tranquilamente con lo que hacías.',
      ],
      breatheAction: 'Tomar un respiro',
      keepGoingAction: 'Seguir así',
    },
    justOne: {
      kicker: 'Solo Uno · Mirando una cosa suave a la vez',
      stats: (visibleCount, completedCount) =>
        `${visibleCount} guardadas · ${completedCount} respiros completados`,
      heading: 'Por ahora, con esto es suficiente',
      careLabel: 'Tarjeta de cuidado ligero',
      currentLabel: 'Una sola cosa frente a ti ahora',
      emptyLabel: 'Tiempo libre',
      emptyTitle: 'Ahora mismo está perfecto no hacer nada y simplemente descansar',
      completeButton: 'Hecho',
      passButton: 'Pasar',
      inputLabel: 'Deja aquí una tarea que ronda tu mente',
      inputPlaceholder: 'Deja suavemente aquí lo que ronda tu cabeza',
      addButton: 'Guardar',
      backlogToggle: (count) =>
        `Lista oculta (${count}) · Guardada para no abrumarte`,
      backlogEmpty: 'No hay tareas esperando por ahora.',
      restingTag: '(Descansando por hoy)',
      deleteAria: (text) => `Quitar ${text} de la lista`,
      samples: {
        sample1: 'Responder con una línea breve a un correo pendiente',
        sample2: 'Recoger la taza del escritorio y ventilar 3 minutos',
        sample3: 'Echar un vistazo ligero al horario de mañana',
      },
      careActions: [
        'Beber un vaso de agua despacio',
        'Mirar el cielo por la ventana 10 segundos en silencio',
        'Soltar los hombros y exhalar largo',
        'Frotar las manos para entibiarlas y apoyarlas suavemente sobre los ojos',
        'Servir un sorbo de té tibio en tu taza favorita',
      ],
      feedback: {
        careDone: 'Darte un pequeño respiro también es una forma valiosa de cuidar tu día.',
        taskDone: 'Es suficiente. Solo con esto ya has atravesado bien el día.',
        passed: 'Lo apartamos por ahora y lo cambiamos por un cuidado muy ligero.',
        recharging: 'Modo recarga activado. Dejamos solo una pequeña acción de cuidado.',
      },
    },
    receipt: {
      kicker: 'Cosas que no hace falta hacer hoy · Elige hasta 3',
      selectedCount: (count) => `${count} / 3 elegidas`,
      heading: 'Soltar Hoy · Recibo de Renuncia',
      presets: {
        perfection: 'Querer hacerlo todo perfecto',
        replies: 'Responder cada mensaje al instante',
        compare: 'Comparar mi ritmo con el día de otros',
        'todo-clear': 'La presión de vaciar toda la lista hoy',
        'pretend-ok': 'Fingir una sonrisa cuando estoy cansada',
        'clean-room': 'Limpiar la habitación',
        'study-subject': 'Estudiar una materia difícil hoy',
        'read-mood': 'Cuidar el ánimo ajeno antes que el mío',
        ruminate: 'Darle vueltas a lo que dije o fallé ayer',
        'force-meaning': 'Forzarme a encontrarle sentido a todo cada día',
      },
      inputLabel: 'Escribe algo que eliges soltar hoy',
      inputPlaceholder: 'Escribe lo que quieras soltar hoy',
      addButton: 'Soltar',
      paperTitle: 'Pausa del Corazón · Recibo de Soltar',
      paperIssuer: (dateStr) => `${dateStr} · Emitido por Refugio Tranquilo`,
      stampText: 'Bien soltado',
      emptyPrompt: 'Elige arriba de 1 a 3 cosas que decides no cargar hoy.',
      savedMinutesTag: (mins) => `+${mins}m de paz`,
      totalTimeLabel: 'Tiempo de calma recuperado hoy',
      guiltLeftLabel: 'Culpa restante',
      footerNote: 'Cuanto más sueltas, más profundo respiras hoy',
      saveButton: 'Emitir recibo y recibir bendición',
      saveAgainButton: 'Recibir otra bendición',
      formatDuration: (totalMinutes) => {
        if (totalMinutes <= 0) return '0 min';
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        if (hours > 0 && mins > 0) return `${hours} h ${mins} min`;
        if (hours > 0) return `${hours} h`;
        return `${mins} min`;
      },
      blessings: [
        'Lo soltaste muy bien. Que la paz y una dulce bendición llenen cada espacio que liberaste hoy.',
        'Por cada minuto recuperado, que un rayo tibio de descanso y consuelo repose en tu corazón.',
        'Un día sin tener que esforzarte de más: que respires con alivio bajo un cuidado tierno y fiel.',
        'En lugar de lo que soltaste, que la calma y la calidez exactas que necesitas te encuentren primero hoy.',
      ],
    },
    bgm: {
      ariaLabel: 'Reproductor de piano suave de fondo',
      drawerKicker: 'Elige un ambiente · Piano Suave',
      collapseButton: 'Plegar',
      prePlayHint: 'La música permanecerá en silencio hasta que pulses reproducir.',
      statusPlaying: 'Sonando suavemente',
      statusPaused: 'En pausa silenciosa',
      moodsButton: '4 Ambientes',
      pauseButton: 'Pausar',
      playButton: '🎹 Encender Piano Suave',
      tracks: {
        meditation: {
          presetLabel: '🌿 Piano Sereno',
          title: 'Piano de Tarde Tranquila',
          subtitle: 'Notas suaves para bajar el ritmo de la mente',
        },
        morning: {
          presetLabel: '☀️ Piano de Mañana Soleada',
          title: 'Piano de Luz en la Ventana',
          subtitle: 'Una melodía tibia para empezar sin prisa',
        },
        tired: {
          presetLabel: '🌧️ Piano para Días Cansados',
          title: 'Teclas Cálidas cuando Cuesta Seguir',
          subtitle: 'Piano sereno que te acompaña en silencio',
        },
        night: {
          presetLabel: '🌙 Piano Suave Nocturno',
          title: 'Piano Bajo para Noches Solitarias',
          subtitle: 'Tonos suaves para soltar el día al dormir',
        },
      },
    },
    breathing: {
      title: 'Respiro de 1 Minuto',
      closeAria: 'Cerrar espacio de respiración',
      inhale: 'Inhala',
      hold: 'Sostén suave',
      exhale: 'Exhala',
      guide: 'Deja caer los hombros y sigue con calma el vaivén de esta sola respiración.',
      returnButton: 'Volver al refugio',
    },
  },

  fr: {
    meta: { pageTitle: 'Souffler un Peu · Petit Sanctuaire' },
    onboarding: {
      title: 'Choisissez votre langue préférée',
      subtitle: 'Bienvenue dans un refuge paisible pour poser vos fardeaux et reprendre votre souffle.',
      helper: 'Vous pouvez changer de langue à tout moment depuis la barre supérieure.',
    },
    nav: {
      brand: 'Souffler un Peu',
      ariaLabel: 'Navigation principale',
      battery: 'Votre Énergie',
      warmth: 'Douceur du Jour',
      justOne: 'Juste Une Chose',
      receipt: 'Reçu de Lâcher-Prise',
      breatheButton: 'Respirer un instant',
      languageButtonLabel: 'Langue',
    },
    battery: {
      welcomeA: "Ce n'est pas grave si vous n'êtes pas venu depuis longtemps. Revenez quand vous voulez",
      welcomeB: 'Un lieu calme, sans séries obligatoires ni rappels pressants',
      heading: 'À combien de % estimez-vous votre batterie en ce moment ?',
      pluggedIn: 'Câble de charge branché',
      sliderLabel: 'Faites glisser le curseur ou touchez une option ci-dessous',
      presets: {
        15: '15% Tout juste',
        30: '30% Un peu à plat',
        60: '60% Tranquille',
        90: '90% À l’aise',
      },
      levels: {
        lowStatus: 'Énergie très basse aujourd’hui',
        lowMessage:
          'Vous avez fait de votre mieux pour tenir jusqu’ici. Quand la batterie est si basse, vous n’avez rien de plus à porter.',
        midStatus: 'Un peu fatigué',
        midMessage:
          'On sent un peu de fatigue. Aujourd’hui, vous pouvez alléger les pensées qui pèsent trop.',
        highStatusPlenty: 'De la place pour respirer',
        highStatusSteady: 'Un rythme paisible',
        highMessage:
          'Votre énergie semble stable aujourd’hui. Inutile pour autant d’utiliser la moindre réserve jusqu’au bout.',
      },
      paceQuestion: 'On fait une petite pause maintenant, ou on continue à ce rythme ?',
      lowEnergyNotice: 'Comme votre batterie est basse, la liste ci-dessous a été allégée',
      rechargeButton: 'Brancher pour recharger un peu',
      steadyButton: 'Continuer doucement à ce rythme',
      rechargeFeedback:
        'Très bien. Branchez-vous un instant et respirez : ne rien faire maintenant suffit largement.',
      steadyFeedback:
        'Votre propre allure est la meilleure. Avancez doucement, sans aucune hâte.',
    },
    warmth: {
      kickerPrefix: 'Douceur du Jour',
      nextButton: 'Lire une autre phrase',
      lines: [
        {
          text: 'Même les jours où vous n’accomplissez rien, vous êtes déjà profondément aimé tel que vous êtes. Reposez un moment dans les bras de Celui qui vous a créé.',
          theme: 'Aimé tel quel',
        },
        {
          text: 'Les lis des champs et les oiseaux du ciel ne remplissent aucun agenda serré, et pourtant ils sont gardés. Vous pouvez déposer les soucis de demain.',
          theme: 'Soin et apaisement',
        },
        {
          text: 'La tombée du soir n’est pas un échec, mais une tendre invitation à vous reposer. Les silences font aussi partie de la partition.',
          theme: 'Rythme du repos',
        },
        {
          text: 'Même si vous marchez plus lentement ou vous asseyez un instant dans l’herbe, le regard bienveillant sur vous ne vous presse jamais.',
          theme: 'Présence sans hâte',
        },
        {
          text: 'Des mains douces vous conduisent près d’eaux paisibles pour apaiser votre fatigue. Vous n’avez rien à prouver pour être soutenu.',
          theme: 'Eaux paisibles',
        },
        {
          text: 'Une journée où vous avez respecté votre rythme sincère vaut bien plus qu’une journée cochée à la perfection.',
          theme: 'Rythme sincère',
        },
        {
          text: 'Dans cette simple respiration qui entre et qui sort, une chaleur discrète enveloppe déjà toute votre journée.',
          theme: 'Paix dans le souffle',
        },
        {
          text: 'Quand ce que vous portez devient trop lourd, posez-le et restez les mains vides. C’est dans les mains ouvertes que la paix se dépose d’abord.',
          theme: 'Mains ouvertes',
        },
        {
          text: 'Mon bien-aimé, je ne sommeille ni ne dors ; je veille sur toi et je t’aime sans jamais changer.',
          theme: 'Veille constante',
        },
        {
          text: 'Ne vous inquiétez pas pour demain, car demain aura soin de lui-même. À chaque jour suffit sa peine.',
          theme: 'Un jour à la fois',
        },
      ],
    },
    watch: {
      title: 'Synchroniser la Fréquence Cardiaque (Optionnel)',
      onLabel: 'Activé',
      offLabel: 'Désactivé',
      helperText:
        'Toutes les fonctions marchent sans connecter d’appareil. Activez-le légèrement seulement si vous le souhaitez.',
      infoAriaLabel: 'Afficher les détails de la synchronisation',
      infoSpikeTitle: 'Hausses passagères ignorées',
      infoSpikeBody:
        'Les brèves montées du pouls—comme avant de parler ou en montant des escaliers—sont ignorées. Il réagit uniquement si votre pouls au repos reste à 100+ BPM (ou +15 BPM au-dessus de votre base) pendant 20–30+ minutes sans mouvement.',
      infoGentleTitle: 'Un mot doux pour prendre de vos nouvelles',
      infoGentleBody:
        'Au lieu d’alarmes ou de reproches, il prend doucement de vos nouvelles et vous laisse entièrement le choix.',
      bpmUnit: 'BPM',
      durations: {
        calm: 'Rythme calme et stable',
        briefSpike: 'Hausse de 2 min · Mouvement détecté',
        sustainedHigh: '26 min continues · Au repos (+34 BPM)',
      },
      spikeToggleOn: 'Effacer le test escaliers',
      spikeToggleOff: 'Monter des escaliers · Pic bref (Ignoré)',
      spikeMessage:
        'Votre rythme est monté brièvement en bougeant puis est vite redescendu. Comme c’était passager, aucune alerte n’a été affichée.',
      checkinHeader: 'Petit Mot Doux',
      cycleCheckin: 'Voir un autre mot',
      checkinMessages: [
        'Votre cœur a battu vite assez longtemps tout à l’heure. Vous avez très bien traversé un moment tendu aujourd’hui.',
        'Il semble que votre cœur soit resté très sollicité ou tendu un bon moment. Soufflez un peu si vous voulez, ou continuez ainsi sans souci.',
        'Votre cœur a beaucoup travaillé. Quoi qu’il se soit passé, avancer à votre propre rythme aujourd’hui suffit largement.',
        'Avez-vous eu l’impression de courir sans arrêt ? Prenez une pause si cela vous dit, ou gardez tranquillement votre élan.',
      ],
      breatheAction: 'Respirer un instant',
      keepGoingAction: 'Laisser tel quel',
    },
    justOne: {
      kicker: 'Juste Une Chose · Un seul pas à la fois',
      stats: (visibleCount, completedCount) =>
        `${visibleCount} posées là · ${completedCount} respirations accomplies`,
      heading: 'Pour l’instant, cette seule chose suffit',
      careLabel: 'Carte de soin tout léger',
      currentLabel: 'Une seule chose devant vous maintenant',
      emptyLabel: 'Temps libre',
      emptyTitle: 'En ce moment, il est tout à fait permis de ne rien faire et de se reposer',
      completeButton: 'Fait',
      passButton: 'Passer',
      inputLabel: 'Déposer une tâche qui trotte en tête',
      inputPlaceholder: 'Déposez doucement ici ce qui tourne dans votre tête',
      addButton: 'Ajouter',
      backlogToggle: (count) =>
        `Liste cachée (${count}) · Rangée pour ne pas vous peser`,
      backlogEmpty: 'Rien en attente pour le moment.',
      restingTag: '(En pause pour aujourd’hui)',
      deleteAria: (text) => `Retirer ${text} de la liste`,
      samples: {
        sample1: 'Répondre en une phrase courte à un e-mail remis à plus tard',
        sample2: 'Ranger la tasse du bureau et aérer 3 minutes',
        sample3: 'Jeter un coup d’œil léger au programme de demain',
      },
      careActions: [
        'Boire un verre d’eau lentement',
        'Regarder le ciel par la fenêtre pendant 10 secondes calmes',
        'Relâcher les épaules et expirer longuement',
        'Réchauffer ses paumes et les poser doucement sur les yeux',
        'Verser une petite gorgée de thé chaud dans sa tasse préférée',
      ],
      feedback: {
        careDone: 'Prendre un petit moment pour soi compte tout autant aujourd’hui.',
        taskDone: 'C’est amplement suffisant. Cette seule étape a suffi pour aujourd’hui.',
        passed: 'Mis de côté pour l’instant, remplacé par un geste tout doux.',
        recharging: 'Mode recharge activé. Une seule petite attention reste ici.',
      },
    },
    receipt: {
      kicker: 'Ce qu’on peut laisser aujourd’hui · Jusqu’à 3 choix',
      selectedCount: (count) => `${count} / 3 choisis`,
      heading: 'Lâcher-Prise · Reçu de Renoncement',
      presets: {
        perfection: 'Vouloir tout faire à la perfection',
        replies: 'Répondre à chaque message sur-le-champ',
        compare: 'Comparer mon rythme à la journée des autres',
        'todo-clear': 'La pression de vider toute la liste aujourd’hui',
        'pretend-ok': 'Forcer un sourire quand je suis fatigué',
        'clean-room': 'Faire le ménage',
        'study-subject': 'Étudier une matière difficile aujourd’hui',
        'read-mood': 'Deviner l’humeur des autres avant la mienne',
        ruminate: 'Ruminer mes mots ou petites erreurs d’hier',
        'force-meaning': 'Me forcer à trouver un sens profond chaque jour',
      },
      inputLabel: 'Écrire ce que vous voulez lâcher aujourd’hui',
      inputPlaceholder: 'Écrivez librement ce que vous choisissez de laisser',
      addButton: 'Lâcher',
      paperTitle: 'Pause du Cœur · Reçu de Lâcher-Prise',
      paperIssuer: (dateStr) => `${dateStr} · Émis par Petit Sanctuaire`,
      stampText: 'Bien relâché',
      emptyPrompt: 'Choisissez ci-dessus 1 à 3 choses que vous décidez de ne pas porter aujourd’hui.',
      savedMinutesTag: (mins) => `+${mins} min de paix`,
      totalTimeLabel: 'Temps de calme retrouvé aujourd’hui',
      guiltLeftLabel: 'Culpabilité restante',
      footerNote: 'Plus vous lâchez prise, plus votre souffle s’apaise',
      saveButton: 'Émettre le reçu & recevoir la bénédiction',
      saveAgainButton: 'Recevoir une nouvelle bénédiction',
      formatDuration: (totalMinutes) => {
        if (totalMinutes <= 0) return '0 min';
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        if (hours > 0 && mins > 0) return `${hours} h ${mins} min`;
        if (hours > 0) return `${hours} h`;
        return `${mins} min`;
      },
      blessings: [
        'Vous avez bien su lâcher prise. Que la paix et une douce bénédiction remplissent l’espace libéré aujourd’hui.',
        'Pour chaque minute retrouvée, qu’un rayon de repos et de réconfort se pose doucement sur votre cœur.',
        'Une journée sans avoir à forcer : puissiez-vous respirer librement dans une tendre bienveillance.',
        'À la place de ce que vous avez déposé, que la chaleur et la paix dont vous avez besoin viennent à vous en premier.',
      ],
    },
    bgm: {
      ariaLabel: 'Lecteur de musique piano douce',
      drawerKicker: 'Choisir une ambiance · Piano Doux',
      collapseButton: 'Replier',
      prePlayHint: 'Aucun son ne se lancera tant que vous n’aurez pas appuyé sur lecture.',
      statusPlaying: 'Joue doucement',
      statusPaused: 'En pause silencieuse',
      moodsButton: '4 Ambiances',
      pauseButton: 'Pause',
      playButton: '🎹 Lancer le Piano Doux',
      tracks: {
        meditation: {
          presetLabel: '🌿 Piano Paisible',
          title: 'Piano d’Après-Midi Calme',
          subtitle: 'Une mélodie douce pour ralentir l’esprit',
        },
        morning: {
          presetLabel: '☀️ Piano Matin Ensoleillé',
          title: 'Piano Lumière du Matin',
          subtitle: 'Une clarté douce pour commencer sans hâte',
        },
        tired: {
          presetLabel: '🌧️ Piano pour Jours Fatigués',
          title: 'Notes Tendres quand Tout Pèse',
          subtitle: 'Un piano discret qui veille à vos côtés',
        },
        night: {
          presetLabel: '🌙 Piano Bas du Soir',
          title: 'Piano Doux pour Nuits Calmes',
          subtitle: 'Des notes graves pour déposer la journée',
        },
      },
    },
    breathing: {
      title: 'Pause Respiration · 1 min',
      closeAria: 'Fermer l’espace de respiration',
      inhale: 'Inspirez',
      hold: 'Retenez doux',
      exhale: 'Expirez',
      guide: 'Relâchez les épaules et suivez simplement le mouvement calme de ce seul souffle.',
      returnButton: 'Revenir au sanctuaire',
    },
  },
};
