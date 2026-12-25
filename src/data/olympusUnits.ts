import type { CurriculumUnit } from '@/types/curriculum';

export const OLYMPUS_UNITS: CurriculumUnit[] = [
  // =====================================
  // EBS 올림포스 영어독해 기본 1 (기초·핵심 유형)
  // =====================================
  {
    id: 'oly1-u01',
    trackId: 'olympus-1',
    order: 1,
    code: 'Unit 01',
    title: '글의 목적 · 심경 및 분위기',
    koreanTitle: '글쓴이의 의도와 감정 변화 단서 잡기',
    summary: '편지·안내문의 요청 표현과 이야기 속 감정 형용사 전환 지점을 빠르게 포착해요.',
    keyTags: ['목적 시그널', '심경 변화', '감정 형용사'],
    estimatedMinutes: 12,
    conceptOverview:
      '올림포스 기본 1의 출발점이에요! 글의 목적은 후반부 요청·제안 표현에, 심경 변화는 초반 분위기와 전환어(Suddenly, However) 뒤 감정 묘사에 결정적 단서가 숨어 있어요.',
    conceptRules: [
      {
        title: '글의 목적 3초 포착 공식',
        formula: 'I am writing to ~ / Please / Would you ~ / We encourage you to ~',
        explanation:
          '초반 인사말과 배경 설명 뒤에 나오는 요청·안내·사과 동사가 곧 정답이에요. "무엇을 해달라는가?"에만 집중하세요.',
        watchOut:
          '초반 배경 설명에 나온 단어가 선지에 그대로 들어가 매력적인 오답이 되는 경우가 많아요. 반드시 "최종 요청"을 확인하세요.',
      },
      {
        title: '심경 변화: 앞·뒤 감정 형용사 대조',
        formula: '[초반: tense / anxious / disappointed] → [전환] → [후반: relieved / thrilled]',
        explanation:
          '이야기 중간에 시선·표정·신체 반응(sighed with relief, hands stopped shaking)이 바뀌는 지점을 찾으면 답이 바로 보여요.',
        watchOut:
          '고2 빈출 감정 형용사(indifferent 무관심한, relieved 안도한, embarrassed 당황한, envious 부러운) 뜻을 정확히 알아야 해요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u01-ex1',
        english:
          'Due to unexpected gym repairs, we kindly ask all club members to relocate this Friday’s practice to the auditorium.',
        chunked:
          'Due to unexpected gym repairs, / we kindly ask (요청 핵심) / all club members / to relocate this Friday’s practice to the auditorium.',
        structureNote:
          '배경(체육관 수리)이 아니라 ask ~ to relocate(장소 변경 요청)가 글의 진짜 목적이에요.',
        korean:
          '예기치 못한 체육관 보수 공사로 인해, 모든 동아리원들에게 이번 금요일 연습 장소를 강당으로 옮겨 주시기를 정중히 요청합니다.',
      },
      {
        id: 'oly1-u01-ex2',
        english:
          'Her heart pounded as the judges paused, yet a wide smile spread across her face when her name echoed through the hall.',
        chunked:
          'Her heart pounded (긴장) / as the judges paused, / yet (전환) / a wide smile spread across her face (기쁨/안도).',
        structureNote:
          'heart pounded(nervous/anxious) → yet → wide smile(delighted/relieved)의 전형적인 심경 변화 구조예요.',
        korean:
          '심사위원들이 잠시 멈칫하자 그녀의 심장이 쿵쾅거렸지만, 강당에 자기 이름이 울려 퍼지자 얼굴에 환한 미소가 번졌다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u01-q1',
        prompt: '다음 안내문에서 글의 목적으로 가장 적절한 것은?',
        sentence: 'Thank you for using our study room. Because several desks are being replaced next Monday, please clear your personal lockers by Sunday evening.',
        choices: [
          '열람실 신규 등록 방법을 안내하려고',
          '사물함 개인 물품 정리를 요청하려고',
          '책상 고장 원인을 조사하려고',
          '열람실 운영 시간 연장을 축하하려고',
        ],
        answerIndex: 1,
        explanation:
          '명령문 `please clear your personal lockers`가 핵심 요청이므로 2번이 정답이에요.',
      },
      {
        id: 'oly1-u01-q2',
        prompt: '심경 변화 어휘 짝 중 뜻이 바르게 연결된 것을 고르세요.',
        choices: [
          'relieved = 후회하는',
          'indifferent = 매우 불안한',
          'envious = 부러워하는',
          'frustrated = 안도한',
        ],
        answerIndex: 2,
        explanation:
          'envious는 "부러워하는"이에요. relieved(안도한), indifferent(무관심한), frustrated(좌절한)도 꼭 외워두세요!',
      },
      {
        id: 'oly1-u01-q3',
        prompt: '다음 묘사가 나타내는 주인공의 심경 변화로 가장 알맞은 것은?',
        sentence: 'Staring at the blank sheet, Minho chewed his pen nervously. Suddenly, the formula clicked, and he exhaled deeply with a grin.',
        choices: [
          'anxious → relieved',
          'bored → furious',
          'proud → regretful',
          'hopeful → disappointed',
        ],
        answerIndex: 0,
        explanation:
          'chewed his pen nervously(불안한 anxious)에서 exhaled deeply with a grin(안도한 relieved)으로 바뀌었어요.',
      },
    ],
    practiceMission:
      '연습 지문에서 배경과 최종 요청을 구분하고, 심경/목적 단서를 AI 튜터와 확인해 보세요.',
    practicePassage:
      'Dear Students, our annual science fair has received a record number of creative entries this year. While we originally planned to open the exhibition hall at 10 a.m., setting up safety barriers for the robotics zone will take extra time. Therefore, we kindly request that all participating teams arrive by 8:30 a.m. to complete their table checks before visitors enter.',
    practiceGuideQuestion: '이 글에서 배경 설명과 진짜 목적 문장을 내가 먼저 찾아볼게, 힌트 질문해줘.',
  },
  {
    id: 'oly1-u02',
    trackId: 'olympus-1',
    order: 2,
    code: 'Unit 02',
    title: '함축 의미 추론',
    koreanTitle: '밑줄 친 비유 표현의 진짜 뜻 찾아내기',
    summary: '밑줄 표현을 직역하지 않고 글의 중심 생각과 재진술 단서로 치환하는 법을 익혀요.',
    keyTags: ['함축 의미', '비유→주제 치환', '재진술(Paraphrase)'],
    estimatedMinutes: 15,
    conceptOverview:
      '함축 의미 추론은 밑줄 친 말만 백 번 읽어도 안 풀려요! 밑줄 표현은 결국 글의 "주제"를 비유적으로 돌려 말한 것이므로, 앞뒤 문장의 구체적 설명과 연결하면 답이 선명해져요.',
    conceptRules: [
      {
        title: '비유 표현 = 글의 주제 재진술',
        formula: '밑줄 비유 확인 → 앞뒤 문장에서 같은 뜻의 일반 표현 찾기',
        explanation:
          '필자가 비유를 썼다면 반드시 그 앞이나 뒤에 쉬운 말로 풀어 설명해 줘요. 그 설명 문장이 곧 선지의 정답 표현으로 바뀌어 나와요.',
        watchOut:
          '밑줄에 들어간 단어(예: mirror, bridge, battery)를 글자 그대로 해석한 선지는 99% 오답 함정이에요!',
      },
      {
        title: '긍정(+) / 부정(-) 방향성 먼저 잡기',
        formula: '밑줄 문장이 필자의 주장과 같은 방향(+)인지, 비판 대상(-)인지 판별',
        explanation:
          '밑줄이 바람직한 태도인지, 경계해야 할 습관인지만 잡아도 5개 선지 중 2~3개는 바로 소거할 수 있어요.',
        watchOut:
          '단어 하나에 꽂혀 반대 방향 선지를 고르지 않도록 앞뒤 역접 연결어(However, Yet)를 꼭 확인하세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u02-ex1',
        english:
          'Treating every notification as urgent is like trying to drink from a fire hose; you end up soaked without quenching your thirst.',
        chunked:
          'Treating every notification as urgent / is like [trying to drink from a fire hose]; / you end up overwhelmed without gaining real focus.',
        structureNote:
          '세미콜론(;) 뒤의 설명이 비유(소방 호스로 물 마시기)의 진짜 뜻("너무 많은 정보에 압도되어 정작 필요한 집중을 못 함")을 알려줘요.',
        korean:
          '모든 알림을 긴급하게 취급하는 것은 소방 호스에서 물을 마시려는 것과 같다; 정작 갈증은 풀지 못한 채 흠뻑 젖기만 한다.',
      },
      {
        id: 'oly1-u02-ex2',
        english:
          'Good feedback acts as a compass rather than a scoreboard, guiding learners toward their next step.',
        chunked:
          'Good feedback acts as [a compass] rather than a scoreboard, / [guiding learners toward their next step] (직접 풀이).',
        structureNote:
          '콤마 뒤 분사구문 guiding learners toward their next step이 "나침반(compass)"의 함축 의미를 직접 설명해 줘요.',
        korean:
          '좋은 피드백은 점수판이 아니라 나침반처럼 작용하여, 학습자가 다음 단계로 나아가도록 안내한다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u02-q1',
        prompt: '함축 의미 문제를 풀 때 가장 피해야 할 오답 함정은?',
        choices: [
          '글의 주제와 같은 방향의 선지 찾기',
          '밑줄 앞뒤의 재진술 문장 확인하기',
          '밑줄 속 비유 단어를 문자 그대로 해석한 선지 고르기',
          '역접 연결어를 기준으로 필자의 태도 파악하기',
        ],
        answerIndex: 2,
        explanation:
          '비유 단어(fire hose, compass 등)를 문자 그대로 해석한 선지는 가장 대표적인 오답 패턴이에요.',
      },
      {
        id: 'oly1-u02-q2',
        prompt: '밑줄 친 `building walls instead of windows`가 문맥상 의미하는 바로 가장 적절한 것은?',
        sentence: 'When team members refuse to share mistakes out of fear, they end up building walls instead of windows, blocking everyone from learning together.',
        choices: [
          '사무실 공간을 물리적으로 분리하는 것',
          '실수를 숨겨 서로 배우고 소통할 기회를 막는 것',
          '창문을 줄여 냉난방 에너지를 절약하는 것',
          '팀원들의 개인 업무 시간을 늘려 주는 것',
        ],
        answerIndex: 1,
        explanation:
          '앞의 refuse to share mistakes와 뒤의 blocking everyone from learning together가 비유의 정확한 풀이에요.',
      },
      {
        id: 'oly1-u02-q3',
        prompt: '밑줄 표현의 방향성을 판단할 때 가장 먼저 봐야 할 신호는?',
        choices: [
          '지문에 등장한 고유명사 개수',
          '밑줄이 포함된 문장과 앞뒤 연결어(However/Therefore)의 논리 흐름',
          '지문의 전체 단어 수',
          '선지 중 길이가 가장 긴 보기',
        ],
        answerIndex: 1,
        explanation:
          '연결어와 필자의 태도(+/-)를 먼저 파악하면 정답 방향을 빠르게 좁힐 수 있어요.',
      },
    ],
    practiceMission:
      '아래 지문에서 "polishing the wrong lens"가 뜻하는 바를 비유가 아닌 일반 말로 바꿔보고 AI 튜터에게 확인받아 보세요.',
    practicePassage:
      'Many students spend hours rewriting their notes in neat colors before an exam. Although tidy pages feel productive, copying definitions without testing whether you can explain them yourself is merely polishing the wrong lens. Real clarity comes only when you close the textbook and struggle to recall key concepts in your own words.',
    practiceGuideQuestion: '이 지문에서 polishing the wrong lens가 함축하는 의미를 내가 맞춰볼게, 힌트 질문해줘.',
  },
  {
    id: 'oly1-u03',
    trackId: 'olympus-1',
    order: 3,
    code: 'Unit 03',
    title: '요지 · 주장 파악',
    koreanTitle: '필자의 핵심 주장 시그널 정확히 찾기',
    summary: '통념-반박 구조와 당위 표현(should, must, need to)으로 필자의 주장을 꿰뚫어요.',
    keyTags: ['통념과 반박', '당위 표현', '역접 연결어'],
    estimatedMinutes: 12,
    conceptOverview:
      '고2 독해 지문의 절반 이상은 "많은 사람이 A라고 생각하지만(통념), 실제로는 B다(반박)" 구조를 써요. `However` 뒤와 `should / need to / it is essential to`가 보이면 바로 주제문 신호예요!',
    conceptRules: [
      {
        title: '통념 → 반박(But / However) 구조',
        formula: 'Many people think A... → However / Yet / In reality, B!',
        explanation:
          '첫 문장에 "흔히 ~라고 믿는다(assume, tend to believe)"가 나오면 뒤집힐 가능성이 매우 높아요. 역접 뒤 문장이 곧 요지예요.',
        watchOut:
          '첫 문장만 읽고 성급하게 답을 고르면 딱 "통념(필자가 반대하는 내용)"을 고르게 돼요!',
      },
      {
        title: '필자 주장 시그널 동사·명령문',
        formula: 'must / should / need to / ought to / 명령문 / It is vital to ~',
        explanation:
          '필자가 독자에게 행동을 권유하거나 중요성을 강조하는 문장은 글의 핵심 주장을 직접 드러내요.',
        watchOut:
          '예시(For example) 속 구체적 사례 하나만 확대 해석하지 말고, 예시 앞이나 뒤의 일반화 문장을 잡으세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u03-ex1',
        english:
          'People often assume that multitasking saves time; however, rapid switching actually drains mental energy and lowers accuracy.',
        chunked:
          '[통념] People often assume that multitasking saves time; / [반박] however, rapid switching actually drains mental energy and lowers accuracy.',
        structureNote:
          'assume(통념) → however(반박) 뒤에 필자의 핵심 요지가 등장해요.',
        korean:
          '사람들은 흔히 멀티태스킹이 시간을 아껴 준다고 여기지만, 사실 빠른 작업 전환은 정신 에너지를 소모하고 정확도를 떨어뜨린다.',
      },
      {
        id: 'oly1-u03-ex2',
        english:
          'Rather than waiting for sudden inspiration, writers need to build a consistent daily routine.',
        chunked:
          'Rather than waiting for sudden inspiration (부정), / writers [need to] (주장 시그널) build a consistent daily routine (핵심 주장).',
        structureNote:
          'Rather than A, B + need to 구문은 필자의 주장을 가장 직접적으로 보여줘요.',
        korean:
          '갑작스러운 영감을 기다리기보다, 작가들은 꾸준한 일일 루틴을 만들어야 한다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u03-q1',
        prompt: '다음 문장 전개에서 필자의 진짜 주장이 나올 가능성이 가장 높은 위치는?',
        sentence: 'Most travelers believe that packing every possible item prevents trouble. Yet...',
        choices: [
          '첫 문장의 Most travelers believe 앞부분',
          'Yet 바로 뒤에 이어지는 반박 문장',
          '여행 가방 브랜드를 나열하는 부분',
          '글과 무관한 배경 설명',
        ],
        answerIndex: 1,
        explanation:
          'Most ~ believe(통념) 뒤에 Yet(역접)이 나오면 바로 그 뒤가 필자의 핵심 주장 자리예요.',
      },
      {
        id: 'oly1-u03-q2',
        prompt: '다음 글의 요지로 가장 적절한 것은?',
        sentence: 'Praise for natural talent can make students afraid of hard tasks. Therefore, teachers should highlight effort and strategy instead of fixed ability.',
        choices: [
          '타고난 재능을 자주 칭찬해야 자신감이 커진다.',
          '고정된 능력보다 노력과 전략을 칭찬해야 한다.',
          '어려운 과제는 학생에게 주지 않는 편이 좋다.',
          '시험 점수만으로 학생을 평가해야 공정하다.',
        ],
        answerIndex: 1,
        explanation:
          'Therefore + should highlight effort and strategy가 직접적인 핵심 주장 문장이에요.',
      },
      {
        id: 'oly1-u03-q3',
        prompt: '글의 주장을 고를 때 오답이 되기 쉬운 선지 특징은?',
        choices: [
          '글 전체를 포괄하는 일반화된 진술',
          '예시(For example) 속 한 가지 세부 사례만 좁게 언급한 진술',
          '역접 연결어 뒤의 핵심어와 일치하는 진술',
          '당위 표현의 내용을 우리말로 바꾼 진술',
        ],
        answerIndex: 1,
        explanation:
          '세부 예시 하나에만 국한된 선지는 너무 지엽적(too narrow)이어서 요지/주제 오답의 단골이에요.',
      },
    ],
    practiceMission:
      '지문의 통념과 반박 구조를 찾아 핵심 주장을 한 문장으로 요약해 보세요.',
    practicePassage:
      'Many learners believe that studying for five straight hours in one sitting proves strong dedication. However, memory research shows that the brain consolidates new concepts far better during short breaks and sleep. Instead of cramming everything the night before a test, students should space out shorter study sessions across several days.',
    practiceGuideQuestion: '이 지문의 통념 문장과 반박(주장) 문장을 찾아볼게, 질문해줘.',
  },
  {
    id: 'oly1-u04',
    trackId: 'olympus-1',
    order: 4,
    code: 'Unit 04',
    title: '주제 · 제목 추론',
    koreanTitle: '반복 핵심어(Keyword) + 필자 태도 결합하기',
    summary: '영어 선지로 된 주제·제목 문제에서 너무 넓거나 좁은 함정을 정확히 걸러내요.',
    keyTags: ['핵심어 반복', '범위(Too Broad/Narrow)', '영어 제목 패턴'],
    estimatedMinutes: 15,
    conceptOverview:
      '주제·제목은 "무엇에 대한 글인가(핵심 소재)" + "그 소재가 어떻다는 것인가(필자 관점)" 두 조각을 합치면 완성돼요. 영어 선지에 자주 쓰이는 추상 명사(impact, role, necessity, paradox)에 익숙해져야 해요.',
    conceptRules: [
      {
        title: '주제 = 핵심 소재(Topic) + 필자 관점(Focus)',
        formula: '[반복되는 핵심 명사] + [그것의 원인 / 효과 / 장단점 / 해결책]',
        explanation:
          '글 전체에서 단어 모양을 바꿔가며 반복되는 개념(예: sleep → rest → overnight recovery)이 핵심 소재예요.',
        watchOut:
          '핵심 소재만 있고 관점이 틀린 선지, 또는 소재 범위가 너무 넓은 선지(예: The History of Science)를 조심하세요.',
      },
      {
        title: '제목 선지 단골 패턴 익히기',
        formula: 'Why ~ / How A Shapes B / The Hidden Cost of ~ / A: Boon or Bane?',
        explanation:
          '제목은 주제보다 조금 더 비유적이고 함축적으로 표현돼요. 의문문이나 콜론(:) 앞뒤 구조를 해석하는 연습이 필요해요.',
        watchOut:
          '글에 한 번만 스쳐 지나간 예시 단어(예: coffee, smartphone)가 제목의 중심이면 대부분 지엽적 오답이에요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u04-ex1',
        english:
          'Urban trees do far more than decorate streets: they cool neighborhoods, absorb storm water, and lower residents’ stress.',
        chunked:
          '[핵심 소재] Urban trees / [관점] do far more than decorate streets: / cool, absorb, lower stress (다기능적 이점).',
        structureNote:
          '소재(Urban trees) + 관점(다양한 환경·심리적 이점) → 제목 예: "Beyond Beauty: The Hidden Benefits of Urban Trees".',
        korean:
          '도시 가로수는 단순히 거리를 꾸미는 것 이상을 한다: 동네를 식히고, 빗물을 흡수하며, 주민들의 스트레스를 낮춘다.',
      },
      {
        id: 'oly1-u04-ex2',
        english:
          'Why do consumers often feel less satisfied when offered thirty flavors of jam than when offered only six?',
        chunked:
          '[의문문 도입] Why do consumers feel less satisfied / when offered thirty flavors (지나친 선택지) than only six?',
        structureNote:
          '글 첫머리의 질문(Why ~?)에 대한 답이 곧 글 전체의 주제(The Paradox of Too Many Choices)가 돼요.',
        korean:
          '왜 소비자들은 잼 맛이 6가지일 때보다 30가지가 주어졌을 때 오히려 덜 만족할까?',
      },
    ],
    quiz: [
      {
        id: 'oly1-u04-q1',
        prompt: '주제·제목 영어 선지에 자주 등장하는 단어 뜻이 바르게 연결된 것은?',
        choices: [
          'drawback = 장점, 이점',
          'paradox = 역설, 모순된 현상',
          'obstacle = 해결책',
          'necessity = 불필요함',
        ],
        answerIndex: 1,
        explanation:
          'paradox는 "역설"이에요. drawback(단점), obstacle(장애물), necessity(필요성)도 제목 선지 필수 어휘예요.',
      },
      {
        id: 'oly1-u04-q2',
        prompt: '다음 요약에 가장 알맞은 영어 제목은?',
        sentence: 'Summary: Adding quiet pauses during a speech makes key ideas easier for listeners to remember.',
        choices: [
          'The Complete History of Public Speaking',
          'Speak Faster to Impress Any Audience',
          'The Power of Silence in Effective Communication',
          'How Microphones Changed Modern Lectures',
        ],
        answerIndex: 2,
        explanation:
          '핵심 소재(quiet pauses = Silence) + 관점(easier to remember = Power in Effective Communication)을 정확히 담은 3번이 정답이에요.',
      },
      {
        id: 'oly1-u04-q3',
        prompt: '제목 선지를 소거할 때 "너무 포괄적(Too Broad)"인 오답에 해당하는 예는?',
        sentence: '(글 내용: 수면 부족이 청소년의 감정 조절에 미치는 영향)',
        choices: [
          'How Lack of Sleep Disrupts Teenagers’ Emotional Balance',
          'Everything About Human Health and Biology',
          'Why Sleepless Nights Make Teens More Reactive',
          'Sleep Deficit: A Hidden Trigger of Teen Mood Swings',
        ],
        answerIndex: 1,
        explanation:
          '2번(인간 건강과 생물학의 모든 것)은 글이 다루는 범위보다 지나치게 넓어요.',
      },
    ],
    practiceMission:
      '지문의 반복 핵심어와 필자 관점을 결합해 영어 제목을 직접 만들어 보고 AI 튜터에게 피드백을 받아보세요.',
    practicePassage:
      'At first glance, boredom seems like an unpleasant waste of time that we should immediately cure by scrolling on our phones. Yet psychologists have found that unscheduled quiet moments activate the brain’s default mode network, which connects distant memories and sparks original ideas. When we eliminate every idle minute, we may quietly starve our own creativity.',
    practiceGuideQuestion: '이 지문의 핵심 소재와 관점을 짚어서 가장 어울리는 영어 제목을 함께 찾아줘.',
  },
  {
    id: 'oly1-u05',
    trackId: 'olympus-1',
    order: 5,
    code: 'Unit 05',
    title: '내용 일치 · 불일치 · 실용문',
    koreanTitle: '선지-본문 1:1 대조와 함정 표현 피하기',
    summary: '부정어, 비교급, 수치·날짜, 예외 조건 함정을 실수 없이 걸러내는 습관을 길러요.',
    keyTags: ['1:1 대조', '부정어·예외 함정', '실수 제로'],
    estimatedMinutes: 10,
    conceptOverview:
      '내용 일치·실용문은 무조건 다 맞혀야 하는 점수 확보 유형이에요! 보통 선지 3~5번부터 거꾸로 대조하면 빠르고, 특히 `not / only / except / more than` 같은 조건어를 눈여겨봐야 해요.',
    conceptRules: [
      {
        title: '선지 먼저 읽고 본문과 1:1 매칭',
        formula: '선지 핵심 명사·숫자 확인 → 본문 해당 문장 찾아 O/X 판별',
        explanation:
          '선지는 대부분 본문 문장 순서대로 출제돼요. 선지 1개를 읽고 본문 1문장을 확인하면 다시 읽는 시간을 크게 줄일 수 있어요.',
        watchOut:
          '문제 발문이 "일치하는 것"인지 "일치하지 않는 것"인지 동그라미 치고 시작하세요!',
      },
      {
        title: '4대 빈출 오답 함정',
        formula: '부정어 누락(hardly/rarely) · 주체 뒤바꿈 · 수치/비교 왜곡 · 무료/예외 조건',
        explanation:
          '본문에 `rarely`(거의 ~않다)가 있는데 선지에 "자주 ~했다"로 바꾸거나, "사전 예약 필수"를 "현장 접수만 가능"으로 슬쩍 바꿔요.',
        watchOut:
          '준부정어(seldom, rarely, barely, little)와 `free of charge(무료)` vs `additional fee(추가 요금)`를 꼭 체크하세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u05-ex1',
        english:
          'Admission is free for high school students, except for the special night planetarium show, which requires a 5,000-won ticket.',
        chunked:
          'Admission is free for high school students, / [except for the special night show] (예외 조건) → 5,000-won ticket.',
        structureNote:
          'except for(제외하고)를 놓치면 "고등학생은 모든 프로그램이 무료다"라는 오답 선지에 걸려요!',
        korean:
          '고등학생은 입장이 무료이지만, 5,000원 티켓이 필요한 특별 야간 천체 투영관 쇼는 제외된다.',
      },
      {
        id: 'oly1-u05-ex2',
        english:
          'Although she studied architecture in Paris, she rarely designed private houses and focused mainly on public libraries.',
        chunked:
          'Although she studied architecture in Paris, / she [rarely] (거의 ~않았다) designed private houses / and focused mainly on public libraries.',
        structureNote:
          'rarely는 부정어! "개인 주택을 자주 설계했다"고 나오면 명백한 불일치예요.',
        korean:
          '그녀는 파리에서 건축을 공부했지만, 개인 주택은 거의 설계하지 않았고 주로 공공 도서관에 집중했다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u05-q1',
        prompt: '다음 문장과 내용상 일치하는 것은?',
        sentence: 'Participants must submit their video clips no later than Friday, and late entries will not be accepted under any circumstances.',
        choices: [
          '주말에 제출해도 예외적으로 접수된다.',
          '금요일을 넘기면 어떤 경우에도 접수되지 않는다.',
          '영상 대신 사진만 제출해도 된다.',
          '참가자는 현장에서 영상을 촬영해야 한다.',
        ],
        answerIndex: 1,
        explanation:
          '`no later than Friday`(늦어도 금요일까지)와 `will not be accepted under any circumstances`가 2번과 정확히 일치해요.',
      },
      {
        id: 'oly1-u05-q2',
        prompt: '다음 중 "거의 ~하지 않다"라는 부정 의미를 가진 단어가 아닌 것은?',
        choices: ['rarely', 'seldom', 'barely', 'frequently'],
        answerIndex: 3,
        explanation:
          'frequently는 "자주, 빈번히"라는 긍정 빈도 부사예요. rarely, seldom, barely는 모두 부정 의미예요.',
      },
      {
        id: 'oly1-u05-q3',
        prompt: '다음 안내 문장과 일치하지 않는 것은?',
        sentence: 'Each student may borrow up to three books for two weeks; however, reference books cannot be taken outside the library.',
        choices: [
          '학생 1명당 최대 3권까지 대출할 수 있다.',
          '대출 기간은 2주이다.',
          '참고 도서도 2주간 집으로 빌려 갈 수 있다.',
          '참고 도서는 도서관 밖으로 반출할 수 없다.',
        ],
        answerIndex: 2,
        explanation:
          'however 뒤 `reference books cannot be taken outside the library`와 3번이 정면으로 충돌해요.',
      },
    ],
    practiceMission:
      '지문의 세부 조건·예외·부정어를 체크하고 AI 튜터에게 내용 불일치 함정 퀴즈를 요청해 보세요.',
    practicePassage:
      'Founded in 1928, the Lakeside Botanical Garden originally served as a private research farm before opening to the public in 1962. Today, visitors can explore four themed greenhouses throughout the year without paying an entrance fee. However, guided evening tours are offered only on Saturdays and must be reserved online at least two days in advance.',
    practiceGuideQuestion: '이 지문으로 내용 불일치 함정 문제 1개 내줘.',
  },
  {
    id: 'oly1-u06',
    trackId: 'olympus-1',
    order: 6,
    code: 'Unit 06',
    title: '어법 (1) 동사 · 수일치 · 태',
    koreanTitle: '진짜 본동사 vs 준동사, 능동 vs 수동 판별',
    summary: '내신과 모의고사 어법의 60%를 차지하는 동사 자리·수일치·능수동 3단계 공식을 익혀요.',
    keyTags: ['본동사 vs 준동사', '수일치', '능동/수동'],
    estimatedMinutes: 15,
    conceptOverview:
      '어법 문제에서 동사·분사·to부정사에 밑줄이 그어져 있으면 딱 3가지만 순서대로 점검하면 돼요: ① 이 자리가 본동사 자리인가, 준동사 자리인가? ② 주어가 단수인가 복수인가? ③ 능동인가 수동인가?',
    conceptRules: [
      {
        title: '1단계: 문장의 동사 개수 세기 (접속사 수 + 1)',
        formula: '동사 개수 = 접속사/관계사 개수 + 1',
        explanation:
          '한 문장에 접속사 없이 본동사가 2개 올 수 없어요. 이미 본동사가 있으면 나머지 동사 모양은 반드시 준동사(to V / V-ing / p.p.)여야 해요.',
        watchOut:
          '문장이 길어서 동사가 멀리 떨어져 있을 때, 본동사 자리를 V-ing로 바꿔놓는 함정이 최다 빈출이에요!',
      },
      {
        title: '2·3단계: 수일치와 능동/수동 점검',
        formula: '수식어 제거 후 주어 수 확인 → 목적어 유무 & 의미상 능수동 확인',
        explanation:
          '타동사 뒤에 목적어 명사가 있으면 능동, 목적어 없이 전치사구/부사만 이어지면 수동일 확률이 높아요. (단, 4형식·5형식 수동태는 예외 주의!)',
        watchOut:
          '자동사(happen, occur, appear, consist of, remain)는 목적어가 없어도 절대 수동태(be p.p.)로 쓰지 않아요!',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u06-ex1',
        english:
          'Students who review their mistakes right after a quiz remember key patterns much longer.',
        chunked:
          'Students (핵심S-복수) / [who review their mistakes right after a quiz] (관계절) / remember (본V-복수) / key patterns.',
        structureNote:
          '접속사(who) 1개 → 동사 2개(review, remember). remember 자리에 remembering이 오면 본동사가 사라져 틀려요!',
        korean:
          '퀴즈 직후에 자신의 실수를 복습하는 학생들은 핵심 패턴을 훨씬 더 오래 기억한다.',
      },
      {
        id: 'oly1-u06-ex2',
        english:
          'A sudden power outage occurred during the concert, leaving the audience in complete darkness.',
        chunked:
          'A sudden power outage (S) / occurred (자동사-수동 불가) / during the concert, / leaving (분사구문-목적어 있음) the audience...',
        structureNote:
          'occur는 자동사라서 was occurred가 될 수 없고, 뒤에 접속사가 없으므로 leaving은 분사구문이에요.',
        korean:
          '공연 도중 갑작스러운 정전이 발생하여, 관객들이 완전한 어둠 속에 남겨졌다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u06-q1',
        prompt: '빈칸에 어법상 올바른 형태를 고르세요.',
        sentence: 'The bridge connecting the two islands ________ renovated last winter.',
        choices: ['being', 'was', 'were', 'to be'],
        answerIndex: 1,
        explanation:
          'connecting은 분사(수식어)이고 문장에 아직 본동사가 없어요. 핵심 주어 The bridge(단수)에 맞춰 was가 와야 해요.',
      },
      {
        id: 'oly1-u06-q2',
        prompt: '다음 중 어법상 틀린 문장을 고르세요.',
        choices: [
          'The accident was happened near the crosswalk.',
          'The report written by the team was praised.',
          'Several new cafés have opened along the street.',
          'The parcel delivered this morning belongs to my sister.',
        ],
        answerIndex: 0,
        explanation:
          'happen은 자동사이므로 수동태(was happened)로 쓸 수 없어요. 그냥 happened가 맞아요.',
      },
      {
        id: 'oly1-u06-q3',
        prompt: '빈칸에 들어갈 올바른 형태를 고르세요.',
        sentence: 'Using renewable energy reduces carbon emissions, ________ cities keep their air cleaner.',
        choices: ['helps', 'helped', 'helping', 'help'],
        answerIndex: 2,
        explanation:
          '접속사 없이 이미 본동사 reduces가 있으므로, 뒤에는 분사구문 helping(목적어 cities 있음, 능동)이 와야 해요.',
      },
    ],
    practiceMission:
      '지문 속 모든 동사와 분사에 밑줄을 긋는 마음으로 본동사 자리와 능수동을 확인해 보세요.',
    practicePassage:
      'Research on sleep habits conducted across twenty high schools reveals a clear trend. Teenagers who keep smartphones beside their beds tend to fall asleep later, experiencing shallower rest throughout the night. Interestingly, a significant drop in daytime concentration occurs even when students lose just one hour of sleep.',
    practiceGuideQuestion: '이 지문에서 conducted, reveals, experiencing, occurs가 왜 그 형태인지 힌트 질문으로 점검해줘.',
  },
  {
    id: 'oly1-u07',
    trackId: 'olympus-1',
    order: 7,
    code: 'Unit 07',
    title: '어법 (2) 관계사 · 접속사 · 대명사',
    koreanTitle: 'that vs what vs which 완전/불완전 공식',
    summary: '관계대명사, 관계부사, 접속사 that, 대명사 수일치(it vs them / that vs those)를 완벽 정리해요.',
    keyTags: ['that vs what vs which', '전치사+관계사', '대명사 수일치'],
    estimatedMinutes: 15,
    conceptOverview:
      '관계사·접속사 어법은 감으로 찍으면 계속 헷갈리지만, "앞에 선행사가 있는가? + 뒷문장이 완전한가?" 2×2 표만 머리에 넣으면 100% 정확하게 풀 수 있어요!',
    conceptRules: [
      {
        title: '선행사 × 뒷문장 완전성 4칸 공식',
        formula: '선행사O + 불완전 → which/who/that | 선행사O + 완전 → where/when/동격 that | 선행사X + 불완전 → what | 선행사X + 완전 → 접속사 that',
        explanation:
          '이 4가지 조합만 체크하면 that/what/which/where 문제가 기계처럼 풀려요.',
        watchOut:
          '콤마(,) 뒤나 전치사(in, on, by) 바로 뒤에는 that과 what을 쓸 수 없어요!',
      },
      {
        title: '대명사 수일치 & 재귀대명사(-self)',
        formula: '단수 명사 → it / that | 복수 명사 → they·them / those | 주어=목적어 → -self',
        explanation:
          '대명사에 밑줄이 있으면 반드시 "앞의 어느 명사를 가리키는가?"를 손가락으로 짚어야 해요. 비교 구문에서 앞 명사를 대신할 때 단수는 that, 복수는 those예요.',
        watchOut:
          '주어와 목적어가 같은 대상이면 him/them이 아니라 himself/themselves를 써야 해요!',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u07-ex1',
        english:
          'The atmosphere of a library is quieter than that of a crowded coffee shop.',
        chunked:
          '[The atmosphere](단수) of a library / is quieter than / [that](= the atmosphere) of a crowded coffee shop.',
        structureNote:
          '비교 대상인 The atmosphere가 단수이므로 those가 아니라 that을 써요.',
        korean:
          '도서관의 분위기는 붐비는 커피숍의 분위기보다 더 조용하다.',
      },
      {
        id: 'oly1-u07-ex2',
        english:
          'The strategy by which top athletes manage pressure is surprisingly simple.',
        chunked:
          'The strategy (선행사) / [by which + top athletes(S) manage(V) pressure(O)] (완전한 절) / is surprisingly simple.',
        structureNote:
          '전치사 + 관계대명사(by which) 뒤에는 완전한 문장이 와요. 전치사 뒤이므로 by that은 불가능해요.',
        korean:
          '최정상급 운동선수들이 압박감을 관리하는 전략은 놀라울 정도로 단순하다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u07-q1',
        prompt: '빈칸 (A)와 (B)에 들어갈 알맞은 말은?',
        sentence: 'The moment (A)________ she realized (B)________ she truly wanted changed her career.',
        choices: ['which - that', 'when - what', 'when - that', 'where - what'],
        answerIndex: 1,
        explanation:
          '(A)는 시간 선행사 + 뒷절이 완전하므로 when, (B)는 선행사 없고 wanted의 목적어가 비어 있으므로 what이에요.',
      },
      {
        id: 'oly1-u07-q2',
        prompt: '비교 구문의 빈칸에 알맞은 대명사는?',
        sentence: 'The habits of morning readers often differ from ________ of night owls.',
        choices: ['it', 'that', 'those', 'them'],
        answerIndex: 2,
        explanation:
          '앞의 복수명사 The habits를 대신 받으므로 지시대명사 those가 정답이에요.',
      },
      {
        id: 'oly1-u07-q3',
        prompt: '빈칸에 알맞은 대명사를 고르세요.',
        sentence: 'When learners test ________ with flashcards, memory retention rises sharply.',
        choices: ['them', 'themselves', 'itself', 'their'],
        answerIndex: 1,
        explanation:
          '주어(learners)와 목적어(자기 자신들)가 같은 대상이므로 재귀대명사 themselves를 써야 해요.',
      },
    ],
    practiceMission:
      '지문 속 관계사·접속사·대명사를 하나씩 짚어 보고 AI 튜터와 완전/불완전 판별 연습을 해보세요.',
    practicePassage:
      'The way in which people remember stories is far more vivid than that of memorizing isolated lists. When learners connect new vocabulary to personal experiences, they help themselves recall those words under pressure. What matters most is not how many hours you stare at a book, but whether you actively engage with the ideas inside it.',
    practiceGuideQuestion: '이 지문에서 in which, that, themselves, What의 문법 이유를 질문으로 확인해줘.',
  },
  {
    id: 'oly1-u08',
    trackId: 'olympus-1',
    order: 8,
    code: 'Unit 08',
    title: '문맥상 어휘 추론',
    koreanTitle: '반의어 대조와 논리 방향(+/-)으로 어휘 잡기',
    summary: '글의 흐름과 정반대 방향의 어휘 함정을 논리 단서로 찾아내는 법을 익혀요.',
    keyTags: ['반의어 대조', '논리 방향(+/-)', '연결어 단서'],
    estimatedMinutes: 15,
    conceptOverview:
      '문맥상 어휘 문제는 단어가 문법적으로 틀린 게 아니라 "글의 논리와 정반대 뜻(반의어)"으로 바뀌어 있어요! 매 문장을 읽으며 긍정(+)/부정(-) 흐름 표시를 하면 어색한 단어가 딱 튀어나와요.',
    conceptRules: [
      {
        title: '밑줄 어휘 → 반의어 대입 검증법',
        formula: '의심되는 단어에 정반대 뜻을 넣어 봤을 때 문맥이 매끄러우면 그게 정답!',
        explanation:
          '출제자는 보통 원문의 핵심 단어(예: increase, strengthen, temporary)를 정반대 말(decrease, weaken, permanent)로 살짝 바꿔서 문제를 만들어요.',
        watchOut:
          '문장 하나만 보면 자연스러워 보여도, 앞 문장의 `However`나 `Therefore`와 이어 보면 모순이 드러나요. 반드시 앞뒤 2문장을 함께 보세요!',
      },
      {
        title: '연결어가 알려주는 어휘 방향',
        formula: 'Similarly / Therefore → 같은 방향 유지 | However / Rather → 방향 반전',
        explanation:
          '앞 문장이 "도움이 된다(+)"인데 `Therefore` 뒤에 "방해한다(-)"가 나오면 즉시 모순을 잡을 수 있어요.',
        watchOut:
          '부정 접두사(un-, in-, dis-)나 부정어(fail to, prevent, rarely)가 이중으로 겹칠 때 방향을 거꾸로 읽지 않도록 주의하세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly1-u08-ex1',
        english:
          'Because sunlight regulates our internal clock, stepping outside each morning helps stabilize—not disrupt—our sleep cycle.',
        chunked:
          '[원인] sunlight regulates our clock → [결과] stepping outside helps [stabilize(+)] our sleep cycle.',
        structureNote:
          '원인(regulates 조절한다)과 같은 방향이므로 stabilize(안정시키다)가 맞고, disrupt(방해하다)가 오면 문맥 오류예요.',
        korean:
          '햇빛이 생체 시계를 조절하기 때문에, 매일 아침 밖에 나가는 것은 수면 주기를 방해하는 게 아니라 안정시키는 데 도움이 된다.',
      },
      {
        id: 'oly1-u08-ex2',
        english:
          'Although initial drafts rarely look polished, revising them repeatedly gradually enhances clarity.',
        chunked:
          'Although initial drafts rarely look polished(-) / revising repeatedly gradually [enhances(+)] clarity.',
        structureNote:
          'Although(양보/대조)로 방향이 전환되므로 뒤에는 긍정 동사 enhances(높이다)가 와야 자연스러워요.',
        korean:
          '초안이 처음부터 매끄러워 보이는 경우는 드물지만, 반복해서 고치다 보면 점차 명확성이 높아진다.',
      },
    ],
    quiz: [
      {
        id: 'oly1-u08-q1',
        prompt: '다음 문장에서 문맥상 쓰임이 어색한 단어를 고르세요.',
        sentence: 'Regular feedback helps students recognize their blind spots. Therefore, avoiding honest reviews will accelerate their improvement.',
        choices: ['recognize', 'blind spots', 'accelerate', 'improvement'],
        answerIndex: 2,
        explanation:
          '피드백이 약점 파악에 도움이 되므로(앞문장), 솔직한 검토를 피하는 것(avoiding)은 발전을 가속(accelerate)하는 게 아니라 늦추게(delay/hinder) 돼요!',
      },
      {
        id: 'oly1-u08-q2',
        prompt: '고2 내신·모의고사 빈출 반의어 짝이 올바르지 않은 것은?',
        choices: [
          'temporary (일시적인) ↔ permanent (영구적인)',
          'scarce (부족한) ↔ abundant (풍부한)',
          'preserve (보존하다) ↔ destroy (파괴하다)',
          'flexible (유연한) ↔ adaptable (적응력 있는)',
        ],
        answerIndex: 3,
        explanation:
          'flexible과 adaptable은 반의어가 아니라 유의어예요! flexible의 반의어는 rigid(경직된)예요.',
      },
      {
        id: 'oly1-u08-q3',
        prompt: '빈칸에 문맥상 가장 알맞은 어휘를 고르세요.',
        sentence: 'Excessive noise in open classrooms makes it harder for students to ________ complex instructions.',
        choices: ['ignore', 'absorb', 'abandon', 'cancel'],
        answerIndex: 1,
        explanation:
          '지나친 소음은 복잡한 지시를 이해하고 흡수하기(absorb) 어렵게 만들어요.',
      },
    ],
    practiceMission:
      '지문 속 논리 방향(+/-)을 따라가며 문맥상 어색하게 바뀔 만한 핵심 어휘 3개를 짚어보세요.',
    practicePassage:
      'Trust within a study group grows slowly through small, dependable actions. When members arrive on time and share honest questions, psychological safety deepens, encouraging quieter students to speak up. Conversely, mocking minor mistakes quickly silences curiosity and weakens the entire group’s motivation.',
    practiceGuideQuestion: '이 지문으로 문맥상 낱말의 쓰임이 적절하지 않은 것 고르기 변형 문제 1개 내줘.',
  },

  // =====================================
  // EBS 올림포스 영어독해 기본 2 (심화·변별 유형)
  // =====================================
  {
    id: 'oly2-u09',
    trackId: 'olympus-2',
    order: 9,
    code: 'Unit 09',
    title: '빈칸 추론 (1) 단어 · 구',
    koreanTitle: '빈칸 문장 재진술과 핵심어 대응 찾기',
    summary: '빈칸에 들어갈 핵심 단어·구를 지문 속 동의 표현(Paraphrasing)에서 근거를 찾아 추론해요.',
    keyTags: ['빈칸 단어/구', '재진술 단서', '오답 소거'],
    estimatedMinutes: 15,
    conceptOverview:
      '올림포스 기본 2의 꽃, 빈칸 추론이에요! 빈칸은 절대 내 배경지식으로 찍는 문제가 아니에요. 지문 안 어딘가에 빈칸과 똑같은 뜻의 단서가 반드시 다른 말(재진술)로 숨어 있어요.',
    conceptRules: [
      {
        title: '빈칸 문장 먼저 읽고 "타깃" 고정하기',
        formula: '빈칸 문장 파악 ("무엇의 원인/특징/결과를 묻는가?") → 본문에서 대응 단서 추적',
        explanation:
          '빈칸이 포함된 문장을 먼저 정확히 해석해 "여기엔 어떤 개념이 들어가야 하는지" 한국어 뼈대를 잡고 본문을 읽으면 단서가 눈에 확 띄어요.',
        watchOut:
          '본문에 나온 단어가 그대로 들어간 선지보다, 본문 표현을 동의어로 바꾼 선지가 정답인 경우가 훨씬 많아요!',
      },
      {
        title: '재진술(Paraphrasing) 연결 고리',
        formula: 'A = B (in other words / that is / 콜론 : / 예시의 공통점)',
        explanation:
          '예를 들어 본문에 "share ideas across different fields"가 반복된다면 빈칸 선지는 `interdisciplinary collaboration`처럼 압축된 말로 나와요.',
        watchOut:
          '빈칸 앞에 `not / rarely / without / prevent` 같은 부정어가 있으면 정답 방향이 반대로 뒤집혀요!',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u09-ex1',
        english:
          'Experts rarely rely on luck; instead, their breakthroughs grow out of [sustained curiosity] tested through countless small experiments.',
        chunked:
          'rarely rely on luck (대조) / instead, breakthroughs grow out of [빈칸: 꾸준한 호기심] / tested through countless small experiments (단서).',
        structureNote:
          'luck과 대조되고 countless small experiments로 뒷받침되므로 "지속적인 탐구/호기심"이 빈칸의 근거예요.',
        korean:
          '전문가들은 좀처럼 운에 의존하지 않는다; 대신 그들의 돌파구는 수많은 작은 실험을 거쳐 검증된 지속적인 호기심에서 자라난다.',
      },
      {
        id: 'oly2-u09-ex2',
        english:
          'Because consumers judge value by comparing options, a product’s appeal depends heavily on [context].',
        chunked:
          '[단서] judge value by comparing options → [빈칸] depends heavily on [context (맥락/비교 상황)].',
        structureNote:
          'comparing options(선택지 비교)를 한 단어로 압축하면 context(상황/맥락)가 돼요.',
        korean:
          '소비자들은 선택지를 비교하며 가치를 판단하기 때문에, 제품의 매력은 맥락에 크게 좌우된다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u09-q1',
        prompt: '다음 문장의 빈칸에 가장 알맞은 단어는?',
        sentence: 'When a team listens only to voices that agree with its first plan, it loses the ________ needed to catch costly errors.',
        choices: ['diversity', 'speed', 'comfort', 'uniformity'],
        answerIndex: 0,
        explanation:
          '오직 첫 계획에 동의하는 목소리만 들으면 오류를 잡을 관점의 다양성(diversity)을 잃게 돼요.',
      },
      {
        id: 'oly2-u09-q2',
        prompt: '빈칸 문장 앞에 `far from` 또는 `prevent ~ from`이 있을 때 주의할 점은?',
        choices: [
          '빈칸에 항상 긍정적인 단어만 넣는다.',
          '부정 표현 때문에 빈칸에 들어갈 말의 방향이 반전되는지 확인한다.',
          '빈칸 앞 문장은 읽지 않고 넘어간다.',
          '본문에 없는 단어가 나오면 무조건 소거한다.',
        ],
        answerIndex: 1,
        explanation:
          '부정어가 있으면 전체 문장이 주제와 일치하도록 빈칸 방향을 정확히 맞춰야 해요.',
      },
      {
        id: 'oly2-u09-q3',
        prompt: '빈칸에 들어갈 가장 적절한 구는?',
        sentence: 'Good maps are useful precisely because they leave out irrelevant details; in other words, clarity requires ________.',
        choices: [
          'recording every single tree',
          'selective omission',
          'endless decoration',
          'random guessing',
        ],
        answerIndex: 1,
        explanation:
          '`leave out irrelevant details`(불필요한 세부사항 제외)를 재진술한 표현이 `selective omission`(선택적 생략)이에요.',
      },
    ],
    practiceMission:
      '아래 빈칸 지문에서 단서 문장을 찾아보고, 바로 답을 묻지 말고 AI 튜터와 1단계 힌트부터 추론해 보세요.',
    practicePassage:
      'In music and sports alike, beginners often practice only the parts they already perform smoothly because doing so feels rewarding. However, elite performers spend most of their session isolating the exact passages where they stumble. They understand that genuine skill improves fastest when practice focuses on ____________________ rather than comfortable repetition.',
    practiceGuideQuestion: '이 지문 빈칸에 어떤 개념이 들어가야 할지 1단계 힌트부터 줘.',
  },
  {
    id: 'oly2-u10',
    trackId: 'olympus-2',
    order: 10,
    code: 'Unit 10',
    title: '빈칸 추론 (2) 절 · 문장',
    koreanTitle: '글의 인과·대조 논리로 긴 빈칸 추론하기',
    summary: '고난도 3점 문항인 절·문장 빈칸을 인과/대비 구조와 오답 소거법으로 해결해요.',
    keyTags: ['3점 고난도 빈칸', '인과·대조 논리', '오답 소거법'],
    estimatedMinutes: 18,
    conceptOverview:
      '긴 빈칸(절·문장)은 고2 모의고사와 내신에서 등급을 가르는 핵심 유형이에요. 문장이 길어져도 원리는 같아요: 글의 중심 논리(A → B 인과, 또는 A vs B 대비)를 도식으로 정리하면 정답 문장이 보여요!',
    conceptRules: [
      {
        title: '인과(Cause → Effect) & 대비(A vs B) 도식화',
        formula: 'A(원인/조건) → B(결과) | A(통념/과거) ≠ B(사실/현재)',
        explanation:
          '긴 지문을 읽으면서 두 대립 개념(예: 수동적 암기 vs 능동적 인출)을 머릿속에 양쪽으로 나누면 빈칸이 어느 쪽 설명인지 바로 갈려요.',
        watchOut:
          '선지가 길 때는 주어와 동사만 먼저 끊어 읽으세요. 본문 단어를 교묘히 섞어 인과를 거꾸로 뒤집은 선지가 대표 오답이에요!',
      },
      {
        title: '오답 소거 3원칙',
        formula: '① 반대 방향 소거 ② 본문에 없는 과장(always/only) 소거 ③ 인과 뒤바뀜 소거',
        explanation:
          '정답을 한 번에 못 찾겠을 때는 확실히 틀린 3개를 먼저 지우면 남은 2개 사이에서 결정적 차이가 보여요.',
        watchOut:
          '고난도 빈칸은 `gemini-2.5-pro` 모델로 전환해서 AI 튜터와 논리 구조를 따져보면 훨씬 정교하게 연습할 수 있어요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u10-ex1',
        english:
          'Because habits run on autopilot, changing behavior is far easier when you redesign your environment than when you rely solely on willpower.',
        chunked:
          '[원인] habits run on autopilot → [대비] redesign your environment (효과적) vs rely solely on willpower (비효과적).',
        structureNote:
          '환경 설계 vs 의지력 대비 구조를 잡으면 빈칸이 어느 위치에 뚫려도 논리적으로 채울 수 있어요.',
        korean:
          '습관은 자동 조종처럼 작동하기 때문에, 의지력에만 의존할 때보다 주변 환경을 다시 설계할 때 행동을 바꾸기가 훨씬 쉽다.',
      },
      {
        id: 'oly2-u10-ex2',
        english:
          'Therefore, the very struggle that makes learners doubt themselves is often the strongest proof that deep learning is taking place.',
        chunked:
          '[결론] Therefore, / the very struggle (어려움) / is the strongest proof / [that deep learning is taking place].',
        structureNote:
          '어려움(struggle)을 부정적이 아니라 "깊은 학습의 증거"로 재해석하는 역설 논리예요.',
        korean:
          '따라서 학습자들이 스스로를 의심하게 만드는 바로 그 어려움이 흔히 깊은 학습이 일어나고 있다는 가장 강력한 증거이다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u10-q1',
        prompt: '긴 빈칸 선지에서 가장 주의해야 할 "인과 뒤바뀜" 오답의 특징은?',
        choices: [
          '본문의 핵심 단어가 전혀 안 쓰였다.',
          '본문 단어는 맞지만 원인과 결과가 반대로 적혀 있다.',
          '선지가 한 단어로 짧다.',
          '문법적으로 시제가 과거형이다.',
        ],
        answerIndex: 1,
        explanation:
          '본문은 "A가 B를 유발한다"인데 선지는 "B가 A를 막는다"처럼 단어만 섞고 인과를 뒤집는 경우가 3점 빈칸 최다 함정이에요.',
      },
      {
        id: 'oly2-u10-q2',
        prompt: '다음 논리 흐름의 빈칸에 들어갈 가장 적절한 절은?',
        sentence: 'When people explain a concept aloud to a friend, gaps in their own understanding immediately surface. Thus, teaching others is an effective way to ________.',
        choices: [
          'hide what you do not know',
          'discover and repair weak spots in your own knowledge',
          'avoid studying complex subjects altogether',
          'prove that textbooks are no longer necessary',
        ],
        answerIndex: 1,
        explanation:
          'gaps in understanding immediately surface(이해의 빈틈이 드러남)의 결론이므로 2번이 논리적으로 정확히 연결돼요.',
      },
      {
        id: 'oly2-u10-q3',
        prompt: '고난도 빈칸에서 `only / always / never` 같은 극단적 표현이 선지에 들어 있을 때 점검할 점은?',
        choices: [
          '극단적 표현이 있으면 무조건 정답이다.',
          '본문에서도 그 정도로 단정적으로 말했는지 근거를 확인한다.',
          '무조건 1번 선지를 고른다.',
          '빈칸 뒤 문장은 읽지 않는다.',
        ],
        answerIndex: 1,
        explanation:
          '본문은 "경향이 있다(tend to / often)"인데 선지가 "항상/오직 ~만"으로 과장하면 오답인 경우가 많아요.',
      },
    ],
    practiceMission:
      '지문의 대비 구조(즉각적 편함 vs 장기적 기억)를 도식화하고 빈칸 문장을 추론해 보세요.',
    practicePassage:
      'Digital tools allow students to look up dates, formulas, and translations in less than a second. While this instant access saves time during daily tasks, psychologists warn about a subtle side effect known as cognitive offloading. When we know a device will always remember facts for us, our brains naturally invest less effort in storing the information internally. Consequently, effortless search can quietly lead us to mistake ____________________.',
    practiceGuideQuestion: '이 지문의 논리 흐름을 정리해서 빈칸에 들어갈 내용을 스스로 찾을 수 있게 도와줘.',
  },
  {
    id: 'oly2-u11',
    trackId: 'olympus-2',
    order: 11,
    code: 'Unit 11',
    title: '흐름과 무관한 문장 찾기',
    koreanTitle: '첫 문장 기준선으로 소재·논리 이탈 걸러내기',
    summary: '같은 단어가 들어 있어도 글의 초점에서 벗어난 문장을 정확히 찾아내요.',
    keyTags: ['기준선 설정', '소재 이탈', '논리 방향 이탈'],
    estimatedMinutes: 12,
    conceptOverview:
      '무관한 문장은 ①번 앞의 도입 문장(기준선)을 놓치면 헷갈려요! 오답 문장은 보통 글의 핵심 단어 하나를 그대로 물고 들어가서 "다른 이야기"로 새는 특징이 있어요.',
    conceptRules: [
      {
        title: '①번 앞 문장 = 절대 기준선',
        formula: '①번 앞 문장(주제+초점) 고정 → ①~⑤가 모두 그 초점을 뒷받침하는지 검사',
        explanation:
          '①번 앞 문장은 절대 틀린 문장이 아니에요! 여기서 "핵심 소재 + 관점"을 못 박고 내려가세요.',
        watchOut:
          '무관한 문장을 뺐을 때 그 앞 문장(예: ②)과 뒤 문장(예: ④)이 지시어나 흐름상 매끄럽게 이어지는지 확인하면 100% 확신할 수 있어요!',
      },
      {
        title: '무관한 문장의 2가지 위장술',
        formula: '유형 A: 같은 단어만 따온 엉뚱한 화제 전환 | 유형 B: 글의 평가 방향(+/-) 뒤집기',
        explanation:
          '예를 들어 "도시 양봉의 생태적 이점" 글에 갑자기 "꿀의 보관 방법과 유통기한" 문장이 끼어드는 식이에요.',
        watchOut:
          '단어(꿀, 벌)가 겹친다고 자연스럽다고 넘어가면 안 돼요! "초점(생태적 이점)"과 맞는지 따지세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u11-ex1',
        english:
          '[기준선] Rooftop gardens help cool dense cities during heat waves. [이탈] Fresh vegetables from local markets have become slightly more expensive this summer.',
        chunked:
          '[기준선] 옥상 정원의 도시 냉각 효과 / [이탈] 지역 시장 신선 채소 가격 상승 (관련 단어만 스치고 초점 이탈!).',
        structureNote:
          '옥상 정원·식물이라는 연관 이미지로 위장했지만 "도시 냉각 효과"라는 초점에서 완전히 벗어났어요.',
        korean:
          '옥상 정원은 폭염 동안 밀집된 도시를 식히는 데 도움을 준다. / 지역 시장의 신선 채소는 올여름 약간 더 비싸졌다.',
      },
      {
        id: 'oly2-u11-ex2',
        english:
          '[검산법] Remove the suspected sentence and check if sentence (N-1) connects smoothly to sentence (N+1).',
        chunked:
          '의심 문장을 손으로 가렸을 때 / 앞 문장과 뒤 문장의 지시어(this, they)·흐름이 자연스럽게 이어지면 정답 확정!',
        structureNote:
          '이 검산 습관만 들여도 무관한 문장 실수가 거의 0에 가까워져요.',
        korean:
          '의심되는 문장을 제거한 뒤 앞 문장과 뒤 문장이 매끄럽게 이어지는지 확인하라.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u11-q1',
        prompt: '다음 글에서 전체 흐름과 관계 없는 문장은?',
        sentence: '[기준] Walking for just twenty minutes after lunch boosts afternoon alertness. ① Light movement increases blood flow to the brain without exhausting the body. ② Many office workers report sharper focus after a brief stroll outdoors. ③ Choosing waterproof hiking boots is important when climbing steep rocky mountains. ④ Even a short loop around the school yard can offer similar benefits.',
        choices: ['①', '②', '③', '④'],
        answerIndex: 2,
        explanation:
          '글의 초점은 "점심 후 짧은 산책의 집중력 향상 효과"인데, ③번은 험한 산 등반용 등산화 선택 이야기로 초점이 이탈했어요.',
      },
      {
        id: 'oly2-u11-q2',
        prompt: '무관한 문장을 고른 뒤 가장 확실한 검산 방법은?',
        choices: [
          '가장 짧은 문장인지 확인한다.',
          '고른 문장을 뺐을 때 앞 문장과 뒤 문장이 논리적으로 이어지는지 본다.',
          '어려운 단어가 들어있는지 본다.',
          '①번은 무조건 답이 아니므로 제외한다.',
        ],
        answerIndex: 1,
        explanation:
          '의심 문장을 가리고 앞뒤 문장을 이어 읽어 봤을 때 자연스럽게 연결되면 정답 확신도가 확 올라가요.',
      },
      {
        id: 'oly2-u11-q3',
        prompt: '무관한 문장 출제 시 가장 흔한 위장 방법은?',
        choices: [
          '글의 핵심 소재와 관련된 단어를 넣되 전혀 다른 측면(가격, 역사 등)으로 화제를 돌린다.',
          '문법 오류를 일부러 넣는다.',
          '한글 번역을 섞어 넣는다.',
          '주어 없이 동사만 적는다.',
        ],
        answerIndex: 0,
        explanation:
          '연관 키워드는 유지하면서 "글의 초점/관점"만 슬쩍 비트는 방식이 가장 흔해요.',
      },
    ],
    practiceMission:
      '아래 지문에서 기준선을 먼저 잡고 흐름에서 어긋난 문장을 찾아 AI 튜터와 검산해 보세요.',
    practicePassage:
      'Listening to calm instrumental music can help some students block out distracting background chatter while studying. ① Because there are no lyrics competing with reading comprehension, the brain can stay focused on written sentences. ② Steady, predictable tempos also help lower test anxiety during long review sessions. ③ Modern concert halls use curved wooden ceilings to project orchestra sounds evenly to distant seats. ④ However, when memorizing complex new rules, complete silence often works even better than soft melodies.',
    practiceGuideQuestion: '이 지문에서 흐름과 무관한 문장 번호를 내가 골라볼게, 기준선부터 질문해줘.',
  },
  {
    id: 'oly2-u12',
    trackId: 'olympus-2',
    order: 12,
    code: 'Unit 12',
    title: '글의 순서 배열 (A)-(B)-(C)',
    koreanTitle: '지시어 · 관사 · 연결어 꼬리물기 공식',
    summary: '해석에만 의존하지 않고 지시어(this/such/they), 관사(a→the), 연결어 단서로 순서를 잡아요.',
    keyTags: ['지시어 꼬리물기', '관사 a→the', '연결어 단서'],
    estimatedMinutes: 18,
    conceptOverview:
      '순서 배열은 감으로 읽으면 (B)-(C)-(A)랑 (C)-(B)-(A)가 둘 다 그럴듯해 보여요! 반드시 **① 지시어(this, these, such, they) ② 관사(a → the) ③ 연결어(However, For example, Therefore)** 3대 기능어에 동그라미를 치며 꼬리를 물어야 해요.',
    conceptRules: [
      {
        title: '꼬리물기 3대 신호등',
        formula: 'this/such + 명사 → 바로 앞 문단에 그 명사 내용 존재! | a N → the N',
        explanation:
          '(A), (B), (C)의 첫 문장에 `This problem`, `Such experiments`, `They`가 있다면, 그걸 처음 소개하는 문단이 반드시 바로 앞에 와야 해요.',
        watchOut:
          '주어진 글 마지막 문장의 핵심 키워드와 (B) 또는 (C) 첫 문장이 어떻게 이어지는지 먼저 확인하세요! ((A)가 첫 번째인 경우는 상대적으로 적지만 무조건 배제하지는 마세요.)',
      },
      {
        title: '일반 진술 → 예시(For example) → 결론(Therefore)',
        formula: '개념 소개 → 구체 사례 → 역접/정리',
        explanation:
          '예시 문단은 반드시 자신이 뒷받침하는 일반 원리 문단 뒤에 와요. 또 역접(However)은 앞 내용과 정반대 방향이 시작되는 지점이에요.',
        watchOut:
          '한 덩어리(예: B→A)가 확실히 묶이면 선지에서 B-A가 붙어 있지 않은 보기를 바로 지워 시간을 아끼세요!',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u12-ex1',
        english:
          '[주어진 글] Researchers planted a small garden in the hospital courtyard. → [다음] Patients who could see the garden from their windows recovered faster.',
        chunked:
          '[a small garden] (첫 등장) → [the garden] (재등장: 정관사 the 꼬리물기!).',
        structureNote:
          '부정관사 `a small garden`이 나온 뒤 정관사 `the garden`으로 받는 전형적인 연결 고리예요.',
        korean:
          '연구자들은 병원 안뜰에 작은 정원을 만들었다. → 창문으로 그 정원을 볼 수 있었던 환자들은 더 빨리 회복했다.',
      },
      {
        id: 'oly2-u12-ex2',
        english:
          '[앞] Some apps reward users with instant badges for every tap. → [뒤] However, such external rewards can fade once the novelty wears off.',
        chunked:
          'reward users with instant badges → However, [such external rewards] (지시어 꼬리물기 + 역접).',
        structureNote:
          'such external rewards가 앞 문장의 instant badges를 정확히 받아 이어져요.',
        korean:
          '일부 앱은 탭할 때마다 즉각적인 배지로 보상을 준다. → 그러나 그러한 외적 보상은 신선함이 사라지면 효과가 약해질 수 있다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u12-q1',
        prompt: '다음 (A), (B) 중 주어진 글 바로 뒤에 올 문단으로 알맞은 것은?',
        sentence: '[주어진 글] Bees perform a figure-eight movement inside the hive after finding flowers.\n(A) Through this dance, other bees learn both the direction and distance of the nectar.\n(B) In addition, pesticide exposure weakens the colony’s navigation skills.',
        choices: [
          '(A)가 먼저 온다 — this dance가 figure-eight movement를 받는다.',
          '(B)가 먼저 온다 — In addition이 첫 문장에 자연스럽다.',
          '어느 것이 먼저 와도 상관없다.',
          '둘 다 주어진 글과 연결되지 않는다.',
        ],
        answerIndex: 0,
        explanation:
          '(A)의 `this dance`가 주어진 글의 `a figure-eight movement`를 바로 가리키므로 (A)가 먼저 와야 해요.',
      },
      {
        id: 'oly2-u12-q2',
        prompt: '순서 배열에서 가장 강력한 물리적 연결 단서 3가지에 해당하지 않는 것은?',
        choices: [
          '지시어 (this, that, such, they)',
          '관사 전환 (a/an → the)',
          '연결어 (However, Therefore, For instance)',
          '문장 길이가 짧은 순서대로 배열하기',
        ],
        answerIndex: 3,
        explanation:
          '문장 길이는 순서와 무관해요. 지시어·관사·연결어 3대 신호를 찾는 게 핵심이에요.',
      },
      {
        id: 'oly2-u12-q3',
        prompt: '다음 세 문장의 올바른 순서는?',
        sentence: '(A) As a result, they often overestimate how ready they are.\n(B) Students frequently reread highlighted notes right before an exam.\n(C) This repeated exposure creates a comforting sense of familiarity.',
        choices: ['(A)-(B)-(C)', '(B)-(C)-(A)', '(C)-(B)-(A)', '(B)-(A)-(C)'],
        answerIndex: 1,
        explanation:
          '(B) reread highlighted notes → (C) This repeated exposure → (A) As a result(결론) 순으로 꼬리가 정확히 물려요.',
      },
    ],
    practiceMission:
      '아래 순서 배열 연습 문제에서 각 문단 첫 줄의 기능어 단서를 찾아 순서를 맞춰 보세요.',
    practicePassage:
      '[주어진 글] Many people assume that creative breakthroughs strike like lightning during moments of intense focus.\n\n(A) During such relaxed periods, the brain quietly connects unrelated ideas stored in long-term memory.\n(B) In reality, however, staring harder at a stubborn problem often traps the mind inside the same narrow path.\n(C) That is why stepping away for a short walk or shower frequently unlocks the solution you could not force at your desk.',
    practiceGuideQuestion: '이 (A)-(B)-(C) 순서 문제의 지시어·연결어 단서부터 1단계 힌트로 물어봐줘.',
  },
  {
    id: 'oly2-u13',
    trackId: 'olympus-2',
    order: 13,
    code: 'Unit 13',
    title: '주어진 문장 삽입',
    koreanTitle: '단절 지점(Gap)과 역접·지시어 신호 연결하기',
    summary: '주어진 문장 속 단서를 분석하고, 본문에서 논리가 뚝 끊기는 틈(Gap)을 찾아 넣어요.',
    keyTags: ['문장 삽입', '논리 단절(Gap)', '지시어·역접'],
    estimatedMinutes: 18,
    conceptOverview:
      '문장 삽입은 두 방향에서 공격해야 해요: ① **주어진 문장**에서 앞뒤 내용을 예고하는 단서(`However`, `This shift`, `Instead`) 찾기 ② **본문**을 읽다가 갑자기 앞뒤 말이 안 이어지는 "단절 지점(Gap)" 포착하기!',
    conceptRules: [
      {
        title: '주어진 문장 = 열쇠(Key) 분석',
        formula: 'However / Instead / Yet → 앞과 반대 내용! | This / Such / That → 바로 앞에 선행 내용!',
        explanation:
          '주어진 문장에 `However`가 있다면, 그 문장이 들어갈 자리 바로 앞에는 반대 이야기가, 바로 뒤에는 주어진 문장의 내용을 이어받는 이야기가 나와야 해요.',
        watchOut:
          '주어진 문장에 `also / too / likewise`가 있으면 앞 문장과 같은 성격의 추가 사례가 이어지는 자리예요.',
      },
      {
        title: '본문 속 단절 지점(Gap) 찾기',
        formula: '본문 문장 N의 대명사/내용이 문장 N-1에 없다면 바로 그 사이가 정답!',
        explanation:
          '본문을 읽다가 갑자기 "어? 이 `they`가 앞 문장에 없는데?" 또는 "갑자기 이야기가 확 바뀌었네?" 싶은 곳이 바로 빠진 문장 자리예요.',
        watchOut:
          '넣어본 뒤에는 반드시 [앞 문장 → 삽입 문장 → 뒤 문장] 3문장을 연속으로 읽어 흐름을 검산하세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u13-ex1',
        english:
          '[삽입 문장] Yet this rapid convenience came with an unexpected ecological cost.',
        chunked:
          '[Yet](역접) + [this rapid convenience](앞 문장에 "빠른 편리함" 내용 필수!) + [ecological cost](뒤 문장에 환경 피해 내용 예고!).',
        structureNote:
          '앞에는 편리함(+), 뒤에는 환경 피해(-)가 나오는 정중앙 경계선이 정답 자리예요.',
        korean:
          '하지만 이 빠른 편리함은 예상치 못한 생태적 대가를 동반했다.',
      },
      {
        id: 'oly2-u13-ex2',
        english:
          '[삽입 문장] Instead, they adjust their routes by sensing tiny shifts in Earth’s magnetic field.',
        chunked:
          '[Instead](앞 문장에 부정문 "not ~" 필수!) + [they](앞에 복수 생물 등장!).',
        structureNote:
          '`Instead(대신에)`는 거의 항상 바로 앞 문장의 부정어(do not rely on ~)를 받아 대안을 제시해요!',
        korean:
          '대신, 그것들은 지구 자기장의 미세한 변화를 감지하여 경로를 조정한다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u13-q1',
        prompt: '주어진 문장이 들어가기에 가장 적절한 위치는?',
        sentence: '[주어진 문장] Instead, they rely on scent trails left by earlier scouts.\n\nAnts travel long distances from their nest to gather food. ( ① ) Surprisingly, most species do not navigate primarily by eyesight. ( ② ) Each worker deposits tiny chemical signals along the ground as it returns with food. ( ③ ) Stronger trails attract more ants to the richest source.',
        choices: ['①', '②', '③', '어디에도 들어갈 수 없다'],
        answerIndex: 1,
        explanation:
          '②번 바로 앞에 부정문(`do not navigate primarily by eyesight`)이 있고, ②번 바로 뒤에서 chemical signals(scent trails)를 구체 설명하므로 ②번이 완벽해요!',
      },
      {
        id: 'oly2-u13-q2',
        prompt: '삽입 문장에 `Instead`가 있을 때 바로 앞 문장에서 찾아야 할 가장 강력한 단서는?',
        choices: [
          '감탄문',
          '부정 표현 (not / never / rarely 등)',
          '인용 부호',
          '고유명사',
        ],
        answerIndex: 1,
        explanation:
          '"A가 아니다. 대신에(Instead) B다." 구조가 영어 문장 삽입의 핵심 패턴이에요.',
      },
      {
        id: 'oly2-u13-q3',
        prompt: '삽입 문장에 `This limitation`이 들어있다면 바로 앞 문장에는 어떤 내용이 있어야 할까?',
        choices: [
          '어떤 방법이나 장치의 장점만 나열한 내용',
          '어떤 방법이나 장치의 한계점/단점을 언급한 내용',
          '완전히 새로운 주제의 도입',
          '글의 마지막 감사 인사',
        ],
        answerIndex: 1,
        explanation:
          '지시어 This limitation은 바로 앞 문장에서 제시된 한계점이나 단점을 그대로 가리켜야 해요.',
      },
    ],
    practiceMission:
      '아래 문장 삽입 연습 문제에서 주어진 문장의 열쇠 단서를 분석하고 단절 지점을 찾아보세요.',
    practicePassage:
      '[주어진 문장] However, when the same students worked without phones on their desks, their problem-solving scores rose noticeably.\n\nSmartphones have become indispensable tools for checking schedules and dictionaries during study time. ( ① ) Many learners believe that simply turning the screen face down eliminates distraction. ( ② ) In one classroom experiment, students who kept silent phones within reach still lost focus whenever they wondered about unread messages. ( ③ ) The findings suggest that mere visibility of a device silently drains working memory. ( ④ )',
    practiceGuideQuestion: '이 문장 삽입 문제의 단서를 분석하고 내가 정답 번호를 맞춰볼게, 힌트 질문해줘.',
  },
  {
    id: 'oly2-u14',
    trackId: 'olympus-2',
    order: 14,
    code: 'Unit 14',
    title: '요약문 완성 (A) / (B)',
    koreanTitle: '요약문 먼저 읽고 본문 대응어 매칭하기',
    summary: '요약문을 일종의 "지도"로 삼아 본문에서 (A)와 (B)의 정확한 근거 표현을 찾아내요.',
    keyTags: ['요약문 선독', '대응어 매칭', '압축 어휘'],
    estimatedMinutes: 15,
    conceptOverview:
      '요약문 완성은 **본문보다 아래 박스(요약문)를 먼저 읽는 것**이 시간과 정답률을 동시에 올리는 황금 전략이에요! 요약문만 봐도 이 글이 실험인지, 비교인지, 인과인지 구조가 한눈에 들어와요.',
    conceptRules: [
      {
        title: '요약문 선독 → (A)/(B) 품사와 방향 예측',
        formula: '요약문 먼저 해석 → 본문에서 (A)와 (B)에 대응하는 구체 표현에 밑줄',
        explanation:
          '요약문은 본문 전체를 1문장으로 압축한 것이므로, 본문 속 실험 결과나 결론 문장만 정확히 찾아도 (A)와 (B)가 동시에 풀려요.',
        watchOut:
          '선지 5개 중 (A)에 같은 단어가 2~3번 반복되므로, (A)에서 먼저 2~3개 후보로 좁힌 뒤 (B)로 최종 결정하면 훨씬 빨라요.',
      },
      {
        title: '본문 표현 ↔ 요약문 추상 어휘 치환',
        formula: '본문: "worked longer and harder" → 요약문: "persistence" / "effort"',
        explanation:
          '본문의 구체적 행동이나 실험 결과를 요약문에서는 학술적·추상적 동사/명사로 바꿔 놓아요.',
        watchOut:
          '요약문 앞뒤에 `rather than`, `despite`, `while` 같은 대비 표현이 있으면 (A)와 (B)가 서로 반대 방향일 가능성이 높아요!',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u14-ex1',
        english:
          '[요약문] Contrary to expectations, offering smaller menus actually (A)[boosted] customer satisfaction by (B)[reducing] decision fatigue.',
        chunked:
          'Contrary to expectations → smaller menus → (A) 만족도를 높임(boosted) / (B) 결정 피로를 줄임(reducing).',
        structureNote:
          'by + (B)가 수단, (A)가 결과이므로 인과 관계가 매끄럽게 맞물리는지 확인해요.',
        korean:
          '기대와 달리, 더 적은 메뉴를 제공하는 것이 결정 피로를 줄여 줌으로써 오히려 고객 만족도를 높였다.',
      },
      {
        id: 'oly2-u14-ex2',
        english:
          '[요약문] While short-term rewards can spark initial (A)[interest], lasting motivation relies more on personal (B)[autonomy].',
        chunked:
          'While(대조) short-term rewards → (A) 초기 흥미 / lasting motivation → (B) 개인의 자율성.',
        structureNote:
          'While로 대조되는 두 축(단기 보상 vs 지속 동기)의 대응 단어를 본문에서 찾으면 바로 풀려요.',
        korean:
          '단기 보상은 초기 흥미를 불러일으킬 수 있지만, 지속적인 동기는 개인의 자율성에 더 많이 의존한다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u14-q1',
        prompt: '요약문 완성 문제를 풀 때 가장 효율적인 순서는?',
        choices: [
          '본문 첫 단어부터 마지막까지 2번 정독한 뒤 요약문을 본다.',
          '요약문을 먼저 읽어 글의 뼈대와 (A)/(B)의 역할을 파악한 뒤 본문에서 근거를 찾는다.',
          '선지 5개 단어의 알파벳 순서를 확인한다.',
          '본문은 안 읽고 요약문만 보고 찍는다.',
        ],
        answerIndex: 1,
        explanation:
          '요약문을 먼저 읽고 타깃을 잡으면 본문에서 어디가 핵심 결론인지 바로 눈에 들어와요.',
      },
      {
        id: 'oly2-u14-q2',
        prompt: '다음 요약문의 (A), (B)에 가장 알맞은 짝은?',
        sentence: '[본문 핵심] Participants who wrote down worries before a test scored higher because releasing anxious thoughts freed up working memory.\n[요약문] Expressing pre-exam worries on paper (A)________ test performance by (B)________ mental burden.',
        choices: [
          'improved — easing',
          'lowered — increasing',
          'ignored — measuring',
          'delayed — hiding',
        ],
        answerIndex: 0,
        explanation:
          'scored higher = improved, freed up working memory = easing mental burden으로 정확히 대응해요.',
      },
      {
        id: 'oly2-u14-q3',
        prompt: '요약문 빈출 어휘 뜻이 바르게 연결된 것은?',
        choices: [
          'hinder = 촉진하다',
          'enhance = 약화시키다',
          'diminish = 줄어들다, 감소시키다',
          'foster = 금지하다',
        ],
        answerIndex: 2,
        explanation:
          'diminish는 "줄어들다/감소시키다"예요. hinder(방해하다), enhance(높이다), foster(촉진하다/기르다)도 요약문 단골 어휘예요.',
      },
    ],
    practiceMission:
      '아래 지문을 읽고 스스로 한 문장 요약문의 (A), (B) 빈칸을 채워 보세요.',
    practicePassage:
      'In a recent experiment, two groups of hikers estimated the steepness of the same hill. Those who stood beside a close friend consistently judged the slope to be less steep than those who stood alone. Researchers concluded that social support does not merely comfort us emotionally; it literally alters how demanding physical challenges appear to our eyes.\n\n[요약문] The experiment indicates that having supportive companions (A)________ how difficult an obstacle looks, showing that social bonds influence visual (B)________.',
    practiceGuideQuestion: '이 요약문의 (A)와 (B)에 어떤 영어 단어가 어울릴지 힌트 질문으로 이끌어줘.',
  },
  {
    id: 'oly2-u15',
    trackId: 'olympus-2',
    order: 15,
    code: 'Unit 15',
    title: '긴 문장 구문 독해 (수식 · 삽입 · 병렬)',
    koreanTitle: '3줄 넘는 복문에서 S·V·O 뼈대 한눈에 잡기',
    summary: '관계사절·삽입구·병렬 구조가 겹친 긴 문장을 앞에서부터 끊어 직독직해해요.',
    keyTags: ['긴 문장 뼈대', '삽입구 괄호', '병렬 구조'],
    estimatedMinutes: 15,
    conceptOverview:
      '단어를 다 아는데도 해석이 안 되는 이유는 90%가 **문장 뼈대(S-V-O)와 수식어(괄호)가 섞여서** 그래요. 올림포스 고난도 지문의 3~4줄짜리 문장도 괄호 2개만 치면 중학교 문장처럼 단순해져요!',
    conceptRules: [
      {
        title: '긴 문장 해체 3단계',
        formula: '① 콤마-콤마(삽입구) 괄호 치기 → ② 전치사구/분사구/관계절 묶기 → ③ 남은 S + V + O 먼저 해석',
        explanation:
          '주어와 동사 사이에 콤마 두 개(`, ...,`)나 대시(`— ... —`)가 끼어 있으면 일단 건너뛰어 본동사부터 찾으세요.',
        watchOut:
          '뒤에서부터 한국어 어순으로 거꾸로 끼워 맞추면 시간이 배로 걸려요. 의미 단위(청크)별로 앞에서부터 내려가며 해석하세요.',
      },
      {
        title: '등위접속사(and / but / or) 병렬 짝 찾기',
        formula: 'A, B, and C — and 바로 뒤의 품사/형태와 똑같은 짝을 앞에서 찾기!',
        explanation:
          '`and` 뒤에 `to V`가 나오면 앞에 있는 `to V`와, `that절`이 나오면 앞의 `that절`과 병렬로 이어져요.',
        watchOut:
          '병렬 짝을 잘못 잡으면 문장 전체 뜻이 완전히 뒤틀려요. 해석이 어색하면 and 뒤의 짝을 다시 확인하세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u15-ex1',
        english:
          'The habit of checking grades constantly, though intended to keep students motivated, often shifts attention away from genuine curiosity and toward short-term anxiety.',
        chunked:
          '[S] The habit (of checking grades constantly), / [삽입] (though intended to keep students motivated), / [V] often shifts / [O] attention / away from A and toward B (병렬).',
        structureNote:
          '삽입절(though intended ~)을 괄호로 묶으면 `The habit shifts attention away from A and toward B`라는 깔끔한 뼈대가 보여요!',
        korean:
          '성적을 끊임없이 확인하는 습관은, 학생들의 동기를 유지하려는 의도이지만, 종종 관심을 진정한 호기심에서 멀어지게 하고 단기 불안으로 돌린다.',
      },
      {
        id: 'oly2-u15-ex2',
        english:
          'Scientists argue that climate models must account not only for rising ocean temperatures but also for shifting wind patterns that redistribute rainfall across continents.',
        chunked:
          'Scientists argue / [that climate models must account / not only for A(rising ocean temperatures) / but also for B(shifting wind patterns / (that redistribute rainfall))].',
        structureNote:
          'not only for A but also for B 병렬 구조 + B를 꾸미는 관계사절(that redistribute ~)이 결합된 복문이에요.',
        korean:
          '과학자들은 기후 모델이 상승하는 해양 온도뿐만 아니라 대륙 전역에 강수량을 재분배하는 변화하는 바람 패턴도 고려해야 한다고 주장한다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u15-q1',
        prompt: '다음 문장의 진짜 주어(S)와 본동사(V) 짝은?',
        sentence: 'The paintings discovered inside the sealed cave, which experts dated back thousands of years, reveal surprisingly advanced techniques.',
        choices: [
          'cave — dated',
          'experts — reveal',
          'The paintings — reveal',
          'discovered — dated',
        ],
        answerIndex: 2,
        explanation:
          'discovered ~(분사구)와 , which ~(삽입 관계절)를 모두 괄호로 묶으면 핵심 주어 `The paintings`와 본동사 `reveal`만 남아요.',
      },
      {
        id: 'oly2-u15-q2',
        prompt: '다음 문장에서 `and`가 병렬로 연결하는 두 덩어리는?',
        sentence: 'The mentor encouraged her to question old assumptions and to test bold hypotheses.',
        choices: [
          'encouraged 와 test',
          'to question old assumptions 와 to test bold hypotheses',
          'assumptions 와 hypotheses',
          'The mentor 와 bold hypotheses',
        ],
        answerIndex: 1,
        explanation:
          'encouraged her 뒤의 목적격보어 `to question ~`과 `to test ~`가 나란히 병렬 연결되어 있어요.',
      },
      {
        id: 'oly2-u15-q3',
        prompt: '3줄짜리 긴 영어 문장을 만났을 때 가장 먼저 할 일로 알맞은 것은?',
        choices: [
          '맨 마지막 단어부터 거꾸로 번역한다.',
          '모르는 단어가 나오면 읽기를 멈춘다.',
          '삽입구와 수식어구를 괄호로 묶고 주어·본동사 뼈대를 먼저 찾는다.',
          '모든 전치사를 무시하고 명사만 읽는다.',
        ],
        answerIndex: 2,
        explanation:
          '수식어와 삽입구를 괄호로 걷어내고 주어·본동사 뼈대를 잡는 것이 직독직해의 핵심이에요.',
      },
    ],
    practiceMission:
      '아래 긴 복문 지문에서 가장 까다로운 문장을 골라 S·V 뼈대를 찾고 AI 튜터와 직독직해해 보세요.',
    practicePassage:
      'Curiosity, which drives both scientific inquiry and artistic innovation, flourishes most reliably in environments where learners feel safe to ask imperfect questions. When classrooms reward only flawless answers rather than thoughtful exploration, students who might otherwise discover original solutions quickly learn to stay silent and play it safe.',
    practiceGuideQuestion: '이 지문에서 가장 긴 문장의 주어·동사 뼈대와 수식어 괄호를 함께 나눠보자.',
  },
  {
    id: 'oly2-u16',
    trackId: 'olympus-2',
    order: 16,
    code: 'Unit 16',
    title: '내신 서술형 영작 & 변형 총정리',
    koreanTitle: '광교고 내신 대비 조건 영작 · 지문 변형 전략',
    summary: '교과서 + 올림포스 지문이 내신 서술형·어법·어휘 변형으로 나오는 핵심 패턴을 완성해요.',
    keyTags: ['조건부 서술형', '지문 변형 대비', '핵심 구문 영작'],
    estimatedMinutes: 20,
    conceptOverview:
      '고2 영어 내신에서 1~2등급을 가르는 결정타는 **부교재(올림포스) + 교과서 핵심 문장의 조건부 서술형 영작과 어휘·어법 변형**이에요. 통암기보다 "문장 뼈대 + 핵심 문법 틀"로 영작하는 연습이 훨씬 강해요!',
    conceptRules: [
      {
        title: '조건부 서술형 영작 4단계 체크리스트',
        formula: '① 우리말에서 주어·동사 뼈대 잡기 → ② 필수 문법(도치/분사/가목적어/관계사) 배치 → ③ 어형 변화(시제·수·태) → ④ 단어 수 확인',
        explanation:
          '제시된 단어를 그대로 쓰지 말고 "필요시 어형 변화" 조건이 있는지 꼭 보세요. 대개 동사 1~2개는 시제·수일치·분사로 변형해야 정답이에요.',
        watchOut:
          '단어 배열만 맞고 3인칭 단수 `-s`, 과거시제 `-ed`, 관사 `a/the` 하나 빠져 감점되는 경우가 가장 아까워요! 마지막 10초 검산이 필수예요.',
      },
      {
        title: '교과서·올림포스 내신 변형 3대 포인트',
        formula: '① 주제문 빈칸/요약 변형 ② 핵심 동사·접속사 어법 변형 ③ 어휘 반의어 치환',
        explanation:
          '이미 아는 지문이라도 시험지에서는 원래 없던 빈칸이 뚫리거나, 접속사·분사·어휘가 슬쩍 바뀌어 나와요. "왜 이 문장에 이 구조가 쓰였는지" 이해해 두면 어떤 변형도 흔들리지 않아요.',
        watchOut:
          '지금까지 배운 교과서 10과 + 올림포스 15개 유닛 개념을 합쳐, 실제 내 교재 페이지를 OCR로 올려 실전 변형 문제를 풀어보세요!',
      },
    ],
    guidedExamples: [
      {
        id: 'oly2-u16-ex1',
        english:
          'Not only does active recall strengthen memory, but it also reveals hidden gaps in understanding.',
        chunked:
          '[조건: Not only 도치 사용] Not only + does + active recall(S) + strengthen(V원형), / but it also reveals...',
        structureNote:
          '서술형 최다 빈출: 부정어 도치 + 3인칭 단수 조동사 does + 동사원형 strengthen!',
        korean:
          '능동적 인출은 기억을 강화할 뿐만 아니라, 이해 속 숨은 빈틈도 드러내 준다.',
      },
      {
        id: 'oly2-u16-ex2',
        english:
          'Breaking large goals into weekly milestones makes it easier for students to stay consistent.',
        chunked:
          '[동명사 주어(단수)] Breaking large goals... / makes(단수V) / it(가O) easier(OC) / for students to stay consistent(진O).',
        structureNote:
          '동명사 주어 수일치(makes) + 가목적어 it + 의미상주어 for + 진목적어 to V가 한 문장에 결합된 대표 서술형 패턴이에요.',
        korean:
          '큰 목표를 주간 이정표로 나누는 것은 학생들이 꾸준함을 유지하기 쉽게 만들어 준다.',
      },
    ],
    quiz: [
      {
        id: 'oly2-u16-q1',
        prompt: '[조건 영작] 다음 우리말에 맞게 빈칸을 바르게 채운 것은? (단어 변형 포함)',
        sentence: '규칙적인 수면은 학생들이 수업에 집중하는 것을 가능하게 한다.\n→ Regular sleep ________ ________ possible for students ________ ________ in class.',
        choices: [
          'make - it - to focus',
          'makes - it - to focus',
          'makes - that - focusing',
          'making - it - to focus',
        ],
        answerIndex: 1,
        explanation:
          '단수 주어 Regular sleep → makes, 가목적어 it, 진목적어 to focus가 정확해요.',
      },
      {
        id: 'oly2-u16-q2',
        prompt: '서술형 답안을 제출하기 직전 반드시 검산해야 할 4가지 항목으로 옳은 것은?',
        choices: [
          '주어-동사 수일치 · 시제 · 능수동(어형 변화) · 조건 단어 수',
          '글씨 크기 · 문장 개수 · 필기구 색깔 · 여백',
          '단어 알파벳 순서 · 모음 개수 · 문단 길이 · 제목 유무',
          '한국어 해석 길이 · 쉼표 개수 · 괄호 개수 · 밑줄 길이',
        ],
        answerIndex: 0,
        explanation:
          '수일치, 시제, 능수동 어형 변화, 조건 단어 수 4가지만 검산해도 부분 감점을 크게 줄일 수 있어요.',
      },
      {
        id: 'oly2-u16-q3',
        prompt: '다음 중 내신 서술형 영작에서 감점 요인이 있는 문장은?',
        choices: [
          'It was patience that helped the team overcome the crisis.',
          'The more you practice summarizing, the clearer your thinking becomes.',
          'Not only did the workshop inspired students, but it also connected mentors.',
          'With new evidence emerging, scientists revised their earlier theory.',
        ],
        answerIndex: 2,
        explanation:
          '3번은 도치 조동사 `did` 뒤에 과거형 `inspired`를 썼어요! 반드시 동사원형 `inspire`로 고쳐야 해요.',
      },
    ],
    practiceMission:
      '지금 공부 중인 실제 광교고 교과서 본문이나 EBS 올림포스 지문을 아래에 붙여넣거나 사진(OCR)으로 올려 AI 튜터와 실전 내신 서술형·변형 문제를 풀어보세요!',
    practicePassage:
      'Mastering high school English is rarely about memorizing isolated pages the night before an exam. Instead, students who build clear grammar foundations and practice breaking down complex sentences steadily gain speed and confidence. Not only does this structured approach prepare you for school exams, but it also equips you to read unfamiliar passages calmly on national mock tests.',
    practiceGuideQuestion: '이 지문으로 광교고 내신 스타일 조건부 서술형 영작 문제 1개 출제해줘.',
  },
];
