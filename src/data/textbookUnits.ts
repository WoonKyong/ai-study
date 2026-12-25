import type { CurriculumUnit } from '@/types/curriculum';

export const TEXTBOOK_UNITS: CurriculumUnit[] = [
  // ========================
  // YBM (박준언) 영어 I (1학기)
  // ========================
  {
    id: 'ybm1-l1',
    trackId: 'textbook-1',
    order: 1,
    code: 'Lesson 1',
    title: 'A Better Life for Everybody',
    koreanTitle: '모두를 위한 유니버설 디자인',
    summary: 'It is ~ that/who 강조구문과 수동태·to부정사 목적어 구문을 익혀요.',
    keyTags: ['It ~ that 강조구문', '수동태(be p.p.)', 'to부정사 용법'],
    estimatedMinutes: 15,
    conceptOverview:
      '유니버설 디자인처럼 대상·원인을 돋보이게 설명할 때 영어는 It is [강조어] that/who ... 구조를 자주 써요. 가주어 it 구문과 구분하는 눈을 기르는 것이 내신 1순위 포인트예요!',
    conceptRules: [
      {
        title: 'It is ~ that / who 강조구문 판별법',
        formula: 'It is/was + [강조 대상] + that/who + [나머지 문장]',
        explanation:
          'It is와 that을 지웠을 때 남은 단어들이 자연스러운 하나의 완전한 문장이 되면 강조구문이에요. 강조 대상이 사람이면 who도 쓸 수 있어요.',
        watchOut:
          'It is 형용사 that절(가주어-진주어)과 헷갈리지 마세요! It is와 that 사이에 형용사만 있으면 강조구문이 아니라 가주어 구문이에요.',
      },
      {
        title: '조동사·to부정사가 결합된 수동태',
        formula: 'be designed to V / can be used by ~',
        explanation:
          '사물 주어(문, 계단, 도구 등)가 동작을 당할 때는 반드시 be + p.p. 형태를 써요. 특히 be designed to V(~하도록 설계되다)는 본문 단골 표현이에요.',
        watchOut:
          '전치사 뒤에 목적어가 남아 있는지 확인하세요. 타동사 뒤에 목적어가 없으면 수동태를 의심해야 해요.',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm1-l1-ex1',
        english:
          'It was an architect in a wheelchair who introduced the idea of designing spaces for everyone.',
        chunked:
          'It was [an architect in a wheelchair] / who introduced / the idea of designing spaces / for everyone.',
        structureNote:
          'It was ~ who 강조구문! It was와 who를 빼면 "An architect in a wheelchair introduced ~"로 완전한 문장이 돼요.',
        korean:
          '모두를 위한 공간 설계라는 아이디어를 소개한 사람은 바로 휠체어를 탄 한 건축가였다.',
      },
      {
        id: 'ybm1-l1-ex2',
        english:
          'Automatic doors are designed to minimize physical effort regardless of a user’s age or ability.',
        chunked:
          'Automatic doors (S) / are designed (V-수동) / to minimize physical effort / regardless of a user’s age or ability.',
        structureNote:
          '사물 주어(Automatic doors) + 수동태(are designed) + 목적을 나타내는 to부정사(to minimize).',
        korean:
          '자동문은 사용자의 나이나 능력과 상관없이 신체적 노력을 최소화하도록 설계되어 있다.',
      },
    ],
    quiz: [
      {
        id: 'ybm1-l1-q1',
        prompt: '다음 문장에서 It ~ that이 강조구문인 것을 고르세요.',
        choices: [
          'It is clear that universal design helps many people.',
          'It was a simple ramp that changed the entrance completely.',
          'It is important that buildings stay safe for children.',
          'It seems that everyone prefers wider sidewalks.',
        ],
        answerIndex: 1,
        explanation:
          '2번에서 It was와 that을 지우면 "A simple ramp changed the entrance completely."로 완전한 문장이 되므로 강조구문이에요. 나머지는 가주어-진주어 또는 It seems that 구문이에요.',
      },
      {
        id: 'ybm1-l1-q2',
        prompt: '빈칸에 어법상 가장 알맞은 형태를 고르세요.',
        sentence: 'Public signs should ________ intuitively by travelers from any country.',
        choices: ['understand', 'understanding', 'be understood', 'have understood'],
        answerIndex: 2,
        explanation:
          '주어 Public signs(공공 표지판)는 스스로 이해하는 주체가 아니라 이해되는 대상이므로 조동사 수동태 should be understood가 맞아요.',
      },
      {
        id: 'ybm1-l1-q3',
        prompt: '다음 문장을 "강조 대상이 사람(the designer)"일 때 자연스럽게 바꾼 것은?',
        sentence: 'The designer solved the accessibility issue first.',
        choices: [
          'It was the designer what solved the accessibility issue first.',
          'It is the designer which solved the accessibility issue first.',
          'It was the designer who solved the accessibility issue first.',
          'It was solved the designer who the accessibility issue first.',
        ],
        answerIndex: 2,
        explanation:
          '과거 시제(solved)이므로 It was를 쓰고, 강조 대상이 사람이므로 who(또는 that)로 연결해야 해요.',
      },
    ],
    practiceMission:
      '아래 연습 지문에서 강조구문과 수동태가 쓰인 문장을 찾아 주어·동사 뼈대를 파악해 보고, AI 튜터에게 내신 어법 변형 포인트를 점검받아 보세요.',
    practicePassage:
      'Everyday objects often reflect hidden assumptions about who will use them. For decades, standard scissors and narrow doorways silently excluded left-handed people and wheelchair users. It was the principle of inclusive design that challenged this narrow mindset. Rather than adding special fixes later, products are now created to be used comfortably and safely by as many people as possible from the very beginning.',
    practiceGuideQuestion: '이 지문에서 강조구문이 쓰인 문장을 찾고, 필자가 강조하려는 핵심 대상을 짚어줘.',
  },
  {
    id: 'ybm1-l2',
    trackId: 'textbook-1',
    order: 2,
    code: 'Lesson 2',
    title: 'Smart Economic Decisions for All',
    koreanTitle: '주식과 합리적인 경제 의사결정',
    summary: '분사구문의 능동·수동 구별과 계속적 용법 관계대명사(, which)를 마스터해요.',
    keyTags: ['분사구문(V-ing/p.p.)', '계속적 관계사(, which)', '경제 핵심 어휘'],
    estimatedMinutes: 15,
    conceptOverview:
      '경제·사회 설명문에서는 두 문장을 간결하게 잇는 분사구문과 앞 문장 전체를 부연 설명하는 `, which`가 매우 자주 등장해요. 내신 어법에서 V-ing vs p.p.와 that vs which가 핵심 출제 포인트예요.',
    conceptRules: [
      {
        title: '분사구문의 능동(V-ing) vs 수동(p.p.)',
        formula: '[V-ing / p.p. ~], 주어(S) + 동사(V)',
        explanation:
          '부사절의 접속사와 주어를 생략하고 동사를 분사로 바꾼 구조예요. 콤마 뒤 주절의 주어(S)가 동작을 직접 하면 V-ing, 당하면 p.p.를 선택해요.',
        watchOut:
          '분사구문 앞에 주어가 안 보인다고 아무거나 고르면 안 돼요! 반드시 콤마 뒤 "주절의 주어"를 데려와서 능동/수동을 따지세요.',
      },
      {
        title: '계속적 용법의 관계대명사 (, which)',
        formula: '선행사(또는 앞 절 전체), which + 불완전한 절',
        explanation:
          '콤마 뒤 which는 앞 명사뿐 아니라 앞 문장 전체를 선행사로 받을 수 있어요. 앞 문장 전체를 받으면 단수 취급(동사에 -s)하는 점에 주의하세요.',
        watchOut:
          '콤마(,) 바로 뒤에는 관계대명사 that과 what을 절대 쓸 수 없어요!',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm1-l2-ex1',
        english:
          'Comparing several companies carefully, wise investors avoid putting all their money into a single stock.',
        chunked:
          '[Comparing several companies carefully], / wise investors (S) / avoid (V) / putting all their money into a single stock.',
        structureNote:
          '주절 주어(wise investors)가 여러 기업을 직접 비교하므로 능동 현재분사 Comparing이 와요.',
        korean:
          '여러 기업을 신중하게 비교하면서, 현명한 투자자들은 모든 돈을 한 종목에 몰아넣는 것을 피한다.',
      },
      {
        id: 'ybm1-l2-ex2',
        english:
          'Interest rates rose sharply last quarter, which slowed down short-term borrowing.',
        chunked:
          'Interest rates rose sharply last quarter, / [which slowed down short-term borrowing].',
        structureNote:
          '콤마 + which가 앞 절 전체("지난 분기 금리가 급등한 사실")를 선행사로 받아 부연 설명해요.',
        korean:
          '지난 분기에 금리가 가파르게 올랐고, 그것은 단기 대출을 둔화시켰다.',
      },
    ],
    quiz: [
      {
        id: 'ybm1-l2-q1',
        prompt: '빈칸에 어법상 가장 알맞은 분사를 고르세요.',
        sentence: '________ by sudden market rumors, many beginners sold their shares too early.',
        choices: ['Frightening', 'Frightened', 'To frighten', 'Frighten'],
        answerIndex: 1,
        explanation:
          '주절 주어 many beginners가 루머에 의해 겁을 먹은(수동) 상태이므로 과거분사 Frightened가 맞아요.',
      },
      {
        id: 'ybm1-l2-q2',
        prompt: '다음 문장의 빈칸에 들어갈 수 있는 올바른 관계사는?',
        sentence: 'The startup reported steady profits, ________ attracted long-term investors.',
        choices: ['that', 'what', 'which', 'where'],
        answerIndex: 2,
        explanation:
          '콤마 뒤 계속적 용법이며 뒤에 동사 attracted가 이어지는 주격 자리이므로 which만 가능해요. that/what은 콤마 뒤에 못 써요.',
      },
      {
        id: 'ybm1-l2-q3',
        prompt: '앞 문장 전체를 선행사로 받는 `, which` 뒤의 동사 형태로 올바른 것은?',
        sentence: 'He tracks every expense in a notebook, which ________ him save money.',
        choices: ['help', 'helps', 'helping', 'are helping'],
        answerIndex: 1,
        explanation:
          '앞 문장 전체(지출을 노트에 기록하는 습관)를 선행사로 받으면 단수 취급하므로 단수동사 helps가 맞아요.',
      },
    ],
    practiceMission:
      '지문 속 분사구문의 생략된 주어와 `, which`가 가리키는 대상을 정확히 찾아보세요.',
    practicePassage:
      'Buying a share of stock means owning a small piece of a real business rather than merely betting on numbers. Facing daily price swings, inexperienced traders often react emotionally and chase quick gains. However, a company’s true value depends on its long-term earnings and competitiveness, which explains why patient research matters far more than rumors.',
    practiceGuideQuestion: '이 지문에서 Facing daily price swings의 의미상 주어와 `, which`가 가리키는 내용을 질문으로 확인해줘.',
  },
  {
    id: 'ybm1-l3',
    trackId: 'textbook-1',
    order: 3,
    code: 'Lesson 3',
    title: 'A Game Changer: Using Data in Sports',
    koreanTitle: '스포츠를 바꾼 데이터 분석',
    summary: '조동사 + have p.p.의 의미 구별과 접속사 vs 전치사 차이를 확실히 잡아요.',
    keyTags: ['조동사 + have p.p.', '접속사 vs 전치사', '현재완료'],
    estimatedMinutes: 15,
    conceptOverview:
      '과거 경기를 분석하고 추측할 때 `must/may/cannot/should have p.p.`가 자주 나와요. 또 `although vs despite`, `while vs during`처럼 뒤에 절이 오느냐 명사가 오느냐를 묻는 문제가 단골이에요.',
    conceptRules: [
      {
        title: '조동사 + have p.p. (과거 추측·유감)',
        formula: 'must / may / cannot / should + have p.p.',
        explanation:
          'must have p.p.(~했음에 틀림없다), cannot have p.p.(~했을 리 없다), should have p.p.(~했어야 했는데 못 했다)처럼 모두 "과거 일"에 대한 판단이에요.',
        watchOut:
          'should have p.p.는 과거에 하지 못해 아쉬운 일! must have p.p.(과거 확신)와 뜻을 혼동하면 어휘·서술형에서 틀려요.',
      },
      {
        title: '접속사(S+V) vs 전치사(명사구)',
        formula: 'Although / While + S + V  vs.  Despite / During + 명사(구)',
        explanation:
          '뜻은 비슷해도 뒤에 "주어+동사"가 있으면 접속사(although, because, while), 명사나 동명사만 있으면 전치사(despite, because of, during)를 써요.',
        watchOut:
          '명사 뒤에 관계사절이나 분사가 길게 붙어 있어도 "본동사"가 없으면 명사구예요! 동사 개수를 세는 습관이 중요해요.',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm1-l3-ex1',
        english:
          'Without video analytics, the coaching staff might have missed the subtle drop in the pitcher’s speed.',
        chunked:
          'Without video analytics, / the coaching staff (S) / might have missed (V) / the subtle drop in the pitcher’s speed.',
        structureNote:
          'might have missed는 과거 사실에 대한 약한 추측("~놓쳤을지도 모른다")을 나타내요.',
        korean:
          '영상 분석이 없었다면, 코칭 스태프는 투수 구속의 미세한 저하를 놓쳤을지도 모른다.',
      },
      {
        id: 'ybm1-l3-ex2',
        english:
          'Despite the team’s limited budget, data-driven scouting helped them build a strong roster.',
        chunked:
          '[Despite + the team’s limited budget(명사구)], / data-driven scouting (S) / helped (V) / them build a strong roster.',
        structureNote:
          'the team’s limited budget은 동사가 없는 명사구이므로 Although가 아니라 전치사 Despite를 써요.',
        korean:
          '팀의 제한된 예산에도 불구하고, 데이터 기반 스카우팅은 그들이 탄탄한 선수단을 꾸리도록 도왔다.',
      },
    ],
    quiz: [
      {
        id: 'ybm1-l3-q1',
        prompt: '문맥상 "그 선수는 어젯밤에 충분히 쉬었어야 했는데 그러지 못했다"에 가장 알맞은 것은?',
        choices: [
          'The player must have rested enough last night.',
          'The player should have rested enough last night.',
          'The player cannot have rested enough last night.',
          'The player may rest enough last night.',
        ],
        answerIndex: 1,
        explanation:
          '과거에 했어야 했는데 하지 못한 후회·유감은 should have p.p.로 표현해요.',
      },
      {
        id: 'ybm1-l3-q2',
        prompt: '빈칸에 알맞은 연결어를 고르세요.',
        sentence: '________ the heavy rain delayed the match, the analysts kept collecting movement data.',
        choices: ['Despite', 'In spite of', 'During', 'Although'],
        answerIndex: 3,
        explanation:
          '뒤에 주어(the heavy rain) + 동사(delayed)가 있는 완전한 절이 이어지므로 접속사 Although가 맞아요.',
      },
      {
        id: 'ybm1-l3-q3',
        prompt: '다음 중 어법상 어색한 문장을 고르세요.',
        sentence: 'During / Because of / Despite 뒤에 오는 형태를 확인하세요.',
        choices: [
          'The runners wore GPS sensors during the training session.',
          'Despite the player injured his ankle, he finished the race.',
          'Because of the detailed records, coaches adjusted the strategy.',
          'While the fans were cheering, analysts tracked every pass.',
        ],
        answerIndex: 1,
        explanation:
          '2번은 뒤에 the player(S) + injured(V) 절이 있으므로 전치사 Despite 대신 접속사 Although를 써야 해요.',
      },
    ],
    practiceMission:
      '지문 속 접속사/전치사 구조와 데이터 분석의 장점을 정리하고 AI 튜터와 문장 구조 퀴즈를 진행해 보세요.',
    practicePassage:
      'For a long time, sports coaches relied mainly on intuition when choosing starting players. Although experience remains valuable, human memory can easily overestimate dramatic plays while overlooking quiet consistency. Today, sensors track heart rates and sprint distances during every match. Without these measurements, smaller clubs could never have competed fairly against wealthy rivals.',
    practiceGuideQuestion: '이 지문에서 Although와 during이 각각 왜 그 자리에 쓰였는지 물어봐줘.',
  },
  {
    id: 'ybm1-l4',
    trackId: 'textbook-1',
    order: 4,
    code: 'Lesson 4',
    title: 'Cultural Treasures',
    koreanTitle: '정조대왕 능행차와 우리의 문화유산',
    summary: '부정어·장소 도치구문과 가정법 과거/과거완료의 핵심 공식을 익혀요.',
    keyTags: ['부정어/장소 도치', '가정법 과거·과거완료', '과거분사 수식'],
    estimatedMinutes: 15,
    conceptOverview:
      '역사·문화 지문에서는 강조를 위한 도치구문과 "만약 기록이 남지 않았더라면~" 같은 가정법 과거완료가 내신 서술형 영작 1순위로 출제돼요.',
    conceptRules: [
      {
        title: '부정어구 문두 도치 공식',
        formula: 'Not only / Never / Rarely + [조동사/be/do] + 주어(S) + 본동사',
        explanation:
          '부정어구가 문장 맨 앞으로 나가면 의문문 어순처럼 조동사(do/does/did/can/had)가 주어 앞으로 튀어나와요.',
        watchOut:
          '일반동사 과거형일 때 본동사를 그대로 과거로 두지 말고 `did + 주어 + 동사원형`으로 바꿔야 해요!',
      },
      {
        title: '가정법 과거완료 (과거 사실의 반대)',
        formula: 'If + S + had p.p., S + would/could + have p.p.',
        explanation:
          '과거에 실제로 일어나지 않은 일을 가정할 때 써요. `Without / But for + 명사`(= If it had not been for ~)로 바꿔 쓰는 변형도 꼭 기억하세요.',
        watchOut:
          'if절이 had p.p.일 때 주절도 would have p.p.로 시제 짝을 맞춰야 해요.',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm1-l4-ex1',
        english:
          'Not only did the royal painters draw the procession, but they also recorded every uniform in detail.',
        chunked:
          '[Not only + did + the royal painters(S) + draw(V원형)] the procession, / but they also recorded every uniform in detail.',
        structureNote:
          '부정어 Not only가 문두에 와서 일반동사 과거 drew가 did + S + draw로 도치되었어요.',
        korean:
          '궁중 화가들은 행렬을 그렸을 뿐만 아니라, 모든 복식을 세밀하게 기록하기도 했다.',
      },
      {
        id: 'ybm1-l4-ex2',
        english:
          'If those illustrated records had not survived, modern historians could not have restored the bridge accurately.',
        chunked:
          '[If those illustrated records had not survived], / modern historians (S) / could not have restored (V) / the bridge accurately.',
        structureNote:
          '과거 사실(기록이 살아남아 복원할 수 있었다)의 반대를 나타내는 가정법 과거완료예요.',
        korean:
          '만약 그 그림 기록들이 살아남지 않았더라면, 현대 역사가들은 그 다리를 정확히 복원할 수 없었을 것이다.',
      },
    ],
    quiz: [
      {
        id: 'ybm1-l4-q1',
        prompt: '부정어 도치가 어법상 올바르게 적용된 문장을 고르세요.',
        choices: [
          'Never I have seen such detailed historical paintings.',
          'Not only the king listened to citizens, but he also helped them.',
          'Rarely did ancient records preserve so many daily scenes.',
          'Little did the artists knew how valuable their work would become.',
        ],
        answerIndex: 2,
        explanation:
          '3번만 `부정어(Rarely) + did + 주어(ancient records) + 동사원형(preserve)` 공식을 정확히 지켰어요. 4번은 did 뒤에 동사원형 know가 와야 해요.',
      },
      {
        id: 'ybm1-l4-q2',
        prompt: '가정법 과거완료 문장의 빈칸에 알맞은 것은?',
        sentence: 'If the documents ________ lost in the fire, we would have lost a vital clue.',
        choices: ['were', 'had been', 'have been', 'would be'],
        answerIndex: 1,
        explanation:
          '주절이 would have lost(과거완료 가정)이므로 if절에도 had + p.p. 형태인 had been이 와야 해요.',
      },
      {
        id: 'ybm1-l4-q3',
        prompt: '다음 문장의 Without ~ 을 if절로 바르게 바꾼 것은?',
        sentence: 'Without the royal diary, scholars could not have reconstructed the ceremony.',
        choices: [
          'If it were not for the royal diary',
          'If it had not been for the royal diary',
          'If there is not the royal diary',
          'If it has not been for the royal diary',
        ],
        answerIndex: 1,
        explanation:
          '주절이 could not have reconstructed(가정법 과거완료)이므로 `If it had not been for ~`로 전환해요.',
      },
    ],
    practiceMission:
      '지문 속 도치구문과 가정법 문장을 찾고, 조건부 서술형 영작에 대비해 보세요.',
    practicePassage:
      'Preserving historical records requires extraordinary care and foresight. During the Joseon Dynasty, royal archivists compiled detailed volumes combining text with vivid illustrations. Not only did these books document official ceremonies, but they also captured the faces of ordinary citizens watching along the streets. Had these records vanished during times of war, we could never have understood the spirit of that era so vividly.',
    practiceGuideQuestion: '이 지문 마지막 문장 Had these records vanished... 가 어떤 문법인지 소크라테스식으로 힌트 줘.',
  },
  {
    id: 'ybm1-l5',
    trackId: 'textbook-1',
    order: 5,
    code: 'Lesson 5',
    title: 'Into the Universe',
    koreanTitle: '우주 탐사 일지와 과학의 도전',
    summary: '관계부사(where/when) vs 관계대명사(which)와 지각·사역동사 목적보어를 정리해요.',
    keyTags: ['관계부사 vs 전치사+which', '지각·사역동사 보어', '간접의문문'],
    estimatedMinutes: 15,
    conceptOverview:
      '과학·우주 지문에서는 장소/환경을 설명하는 `where / in which`와 우주인의 경험을 묘사하는 지각동사(`watch/feel + O + -ing/p.p.`)가 핵심이에요.',
    conceptRules: [
      {
        title: '관계부사(where/when) vs 관계대명사(which)',
        formula: 'where / in which + 완전한 절  vs.  which + 불완전한 절',
        explanation:
          '선행사가 장소(space, station)라고 무조건 where를 쓰지 마세요! 뒷문장에 주어·목적어가 다 있으면 where(또는 in which), 빠져 있으면 which를 써요.',
        watchOut:
          '선행사만 보고 고르는 실수가 가장 많아요. 항상 "뒷문장이 완전한가?"를 먼저 체크하세요.',
      },
      {
        title: '지각·사역동사의 목적격보어 능동/수동',
        formula: 'watch / feel / make / let + O + [원형 / -ing (능동) | p.p. (수동)]',
        explanation:
          '목적어(O)가 보어 동작을 직접 하면 동사원형(또는 지각동사는 -ing), 목적어가 동작을 당하면 과거분사(p.p.)를 써요.',
        watchOut:
          '목적어가 사물일 때(예: have the solar panel repaired) 수동 관계인지 꼭 확인하세요!',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm1-l5-ex1',
        english:
          'The space station is a unique laboratory where astronauts conduct experiments in microgravity.',
        chunked:
          'The space station is a unique laboratory / [where + astronauts(S) conduct(V) experiments(O) in microgravity].',
        structureNote:
          '뒷절이 주어(astronauts)·동사(conduct)·목적어(experiments)를 모두 갖춘 완전한 문장이므로 관계부사 where(= in which)가 맞아요.',
        korean:
          '우주 정거장은 우주비행사들이 미세 중력 상태에서 실험을 수행하는 독특한 실험실이다.',
      },
      {
        id: 'ybm1-l5-ex2',
        english:
          'Floating outside the module, she watched the blue horizon glowing against the dark sky.',
        chunked:
          '[Floating outside the module], / she watched (지각동사) / the blue horizon (O) / glowing (OC-능동) against the dark sky.',
        structureNote:
          '지각동사 watched 뒤에서 목적어(the blue horizon)가 스스로 빛나고 있으므로 현재분사 glowing(또는 원형 glow)이 와요.',
        korean:
          '모듈 밖에 떠서, 그녀는 푸른 지평선이 어두운 하늘을 배경으로 빛나는 것을 바라보았다.',
      },
    ],
    quiz: [
      {
        id: 'ybm1-l5-q1',
        prompt: '빈칸에 어법상 가장 알맞은 관계사를 고르세요.',
        sentence: 'This is the orbital station ________ engineers built over ten years.',
        choices: ['where', 'when', 'which', 'in which'],
        answerIndex: 2,
        explanation:
          '뒷절 engineers built 뒤에 목적어가 빠져 있는 불완전한 절이므로 장소 선행사라도 관계대명사 which가 정답이에요!',
      },
      {
        id: 'ybm1-l5-q2',
        prompt: '빈칸에 알맞은 보어 형태를 고르세요.',
        sentence: 'The commander had the damaged antenna ________ before the next orbit.',
        choices: ['replace', 'replacing', 'replaced', 'to replace'],
        answerIndex: 2,
        explanation:
          '사역동사 have 뒤에서 목적어(the damaged antenna)는 교체되는 대상(수동)이므로 과거분사 replaced가 맞아요.',
      },
      {
        id: 'ybm1-l5-q3',
        prompt: '간접의문문 어순이 올바른 문장을 고르세요.',
        choices: [
          'Scientists study how does microgravity affect human bones.',
          'Scientists study how microgravity affects human bones.',
          'Scientists study how affects microgravity human bones.',
          'Scientists study that how microgravity affects human bones.',
        ],
        answerIndex: 1,
        explanation:
          '문장 속 간접의문문은 반드시 `의문사 + 주어 + 동사` 평서문 어순을 지켜야 해요.',
      },
    ],
    practiceMission:
      '지문에서 where/which의 차이와 지각·사역 구문을 찾고 AI 튜터에게 구문 분석을 질문해 보세요.',
    practicePassage:
      'Living in orbit changes almost every routine that people take for granted on Earth. Inside a cabin where objects float freely without gravity, even drinking water requires special sealed pouches. Astronauts regularly exercise for two hours a day to keep their muscles from weakening. Watching Earth slowly turn beneath the window makes every crew member realize how fragile our shared home truly is.',
    practiceGuideQuestion: '이 지문에서 where가 쓰인 절이 왜 완전한 문장인지 짚어주고 구문 퀴즈 1개 내줘.',
  },

  // ========================
  // YBM (박준언) 영어 II (2학기)
  // ========================
  {
    id: 'ybm2-l1',
    trackId: 'textbook-2',
    order: 6,
    code: 'Lesson 1',
    title: 'Connecting Through Pop Culture',
    koreanTitle: '힙합 음악과 대중문화의 힘',
    summary: '접속사가 남아있는 분사구문(while + V-ing)과 명사절 what vs that을 구분해요.',
    keyTags: ['while + 분사구문', '관계사 what vs 접속사 that', '문화 어휘'],
    estimatedMinutes: 15,
    conceptOverview:
      '영어 II 1과에서는 대중문화의 진화를 설명하면서 `while maintaining ~`처럼 접속사를 살린 분사구문과 선행사를 포함한 `what`절이 핵심 어법으로 나와요.',
    conceptRules: [
      {
        title: '접속사가 남아 있는 분사구문',
        formula: 'while / when / although + [V-ing (능동) / p.p. (수동)]',
        explanation:
          '의미를 분명히 하려고 접속사를 남기고 `주어 + be동사`만 생략한 형태예요. 주절 주어를 기준으로 능동이면 V-ing, 수동이면 p.p.를 선택해요.',
        watchOut:
          '접속사 뒤에 바로 동사원형이나 3인칭 단수동사가 오면 틀려요! 분사(V-ing/p.p.) 형태인지 확인하세요.',
      },
      {
        title: '명사절 what vs 접속사 that',
        formula: 'what + 불완전한 절(~하는 것)  vs.  that + 완전한 절(~라는 것)',
        explanation:
          '둘 다 주어·목적어·보어 자리에 올 수 있지만, what은 뒤에 주어나 목적어가 하나 비어 있고, that은 뒷문장이 빠짐없이 완전해요.',
        watchOut:
          '앞에 선행사 명사가 있으면 what은 절대 못 써요! (명사 + what은 무조건 오답)',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm2-l1-ex1',
        english:
          'Hip-hop evolved into a voice for social change while maintaining its energetic rhythm.',
        chunked:
          'Hip-hop (S) / evolved into a voice for social change / [while maintaining its energetic rhythm].',
        structureNote:
          '주절 주어 Hip-hop이 리듬을 유지하는(목적어 its energetic rhythm 있음) 능동 관계이므로 while maintaining이 맞아요.',
        korean:
          '힙합은 역동적인 리듬을 유지하면서도 사회 변화를 위한 목소리로 발전했다.',
      },
      {
        id: 'ybm2-l1-ex2',
        english:
          'What makes street culture inspiring is that young artists turn daily struggles into poetry.',
        chunked:
          '[What makes street culture inspiring] (S) / is (V) / [that young artists turn daily struggles into poetry] (C).',
        structureNote:
          '주어절은 주어가 빠져 있어 What, 보어절은 주어·동사·목적어가 모두 있어 that을 썼어요.',
        korean:
          '거리 문화를 영감 넘치게 만드는 것은 젊은 예술가들이 일상의 고난을 시로 바꾼다는 점이다.',
      },
    ],
    quiz: [
      {
        id: 'ybm2-l1-q1',
        prompt: '빈칸에 어법상 가장 알맞은 것은?',
        sentence: 'When ________ to global audiences, local music often blends with new styles.',
        choices: ['introduce', 'introducing', 'introduced', 'to introduce'],
        answerIndex: 2,
        explanation:
          '주절 주어 local music이 세계 청중에게 소개되는(수동) 관계이므로 과거분사 introduced가 맞아요.',
      },
      {
        id: 'ybm2-l1-q2',
        prompt: '빈칸 (A)와 (B)에 들어갈 말이 바르게 짝지어진 것은?',
        sentence: 'Listeners admired (A)________ the songwriter expressed, knowing (B)________ honesty connects people.',
        choices: ['what - that', 'that - what', 'which - what', 'what - what'],
        answerIndex: 0,
        explanation:
          '(A)는 expressed의 목적어가 비어 있고 선행사가 없어 what, (B)는 honesty connects people이 완전한 절이므로 that이에요.',
      },
      {
        id: 'ybm2-l1-q3',
        prompt: '다음 중 어법상 틀린 문장을 고르세요.',
        choices: [
          'What mattered most to the dancers was mutual respect.',
          'The rhythm what they created spread across cities.',
          'While performing on stage, the crew encouraged the crowd.',
          'Many fans believe that music can bridge cultural gaps.',
        ],
        answerIndex: 1,
        explanation:
          '2번은 앞에 선행사 명사(The rhythm)가 있으므로 what 대신 which 또는 that을 써야 해요.',
      },
    ],
    practiceMission:
      '지문 속 while + 분사구문과 what/that 명사절을 구분해 보고 AI 튜터와 내신 어법 점검을 해보세요.',
    practicePassage:
      'Popular music rarely stays locked inside a single neighborhood. Born at lively block parties, early hip-hop allowed young people to share honest stories while creating original beats with turntables. What surprised older critics was that this grassroots movement soon became a global language of self-expression.',
    practiceGuideQuestion: '이 지문에서 Born at lively block parties와 What surprised... 구문을 짚어줘.',
  },
  {
    id: 'ybm2-l2',
    trackId: 'textbook-2',
    order: 7,
    code: 'Lesson 2',
    title: 'The Subscription Economy',
    koreanTitle: '구독 경제: 소유에서 접근으로',
    summary: '가목적어 it ~ 진목적어 to V 구문과 상관접속사 수일치를 정복해요.',
    keyTags: ['가목적어 it ~ to V', 'not only A but also B', '5형식 구조'],
    estimatedMinutes: 15,
    conceptOverview:
      '디지털 플랫폼과 소비 트렌드를 설명할 때 `make it possible for users to V` 같은 5형식 가목적어 구문이 내신 서술형 배열 문제로 아주 자주 출제돼요!',
    conceptRules: [
      {
        title: '5형식 가목적어 it ~ 진목적어 to V',
        formula: 'make / find / consider + it + 형용사/명사 + (for 의미상주어) + to V',
        explanation:
          '목적어 자리에 긴 to부정사나 that절이 오면 그 자리에 가짜 목적어 it을 두고 진짜 목적어를 뒤로 보내요.',
        watchOut:
          '가목적어 자리에는 반드시 it만 써요! that이나 this, them으로 바꾸면 무조건 오답이고, 보어 자리에는 부사가 아니라 형용사가 와요.',
      },
      {
        title: '상관접속사의 주어-동사 수일치',
        formula: 'not only A but also B / either A or B / neither A nor B → B에 수일치!',
        explanation:
          '상관접속사가 주어 자리에 오면 동사는 가까이 있는 B에 수를 맞춰요. 단, `B as well as A`로 바꿀 때는 앞의 B에 맞춰야 해요.',
        watchOut:
          'not only A but also B가 문장 안에서 동사·명사·전치사구를 연결할 때 앞뒤 형태(병렬 구조)도 꼭 맞추세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm2-l2-ex1',
        english:
          'Online platforms make it convenient for consumers to access music and software without buying them outright.',
        chunked:
          'Online platforms (S) / make (V) / it (가O) / convenient (OC) / [for consumers to access music and software] (진O).',
        structureNote:
          'make + it + 형용사(convenient) + for 의미상주어 + to부정사(진목적어)의 정석 5형식 구조예요.',
        korean:
          '온라인 플랫폼은 소비자들이 음악과 소프트웨어를 완전히 구매하지 않고도 편리하게 이용하도록 해준다.',
      },
      {
        id: 'ybm2-l2-ex2',
        english:
          'Not only streaming services but also car-sharing apps rely on predictable monthly fees.',
        chunked:
          '[Not only streaming services(A) but also car-sharing apps(B)] (S) / rely on (V-복수) / predictable monthly fees.',
        structureNote:
          'B(car-sharing apps)가 복수이므로 동사도 복수형 rely를 썼어요.',
        korean:
          '스트리밍 서비스뿐만 아니라 차량 공유 앱도 예측 가능한 월 구독료에 의존한다.',
      },
    ],
    quiz: [
      {
        id: 'ybm2-l2-q1',
        prompt: '다음 문장의 빈칸에 어법상 올바른 것은?',
        sentence: 'Subscription models make ________ easier for startups to forecast steady revenue.',
        choices: ['that', 'them', 'it', 'this'],
        answerIndex: 2,
        explanation:
          '뒤에 진목적어 to forecast ~가 있으므로 가목적어 자리는 반드시 it만 가능해요.',
      },
      {
        id: 'ybm2-l2-q2',
        prompt: '빈칸에 들어갈 올바른 동사 형태를 고르세요.',
        sentence: 'Not only the monthly fees but also the automatic renewal ________ careful attention.',
        choices: ['require', 'requires', 'requiring', 'are requiring'],
        answerIndex: 1,
        explanation:
          'not only A but also B에서는 B(the automatic renewal, 단수)에 동사 수를 맞추므로 requires가 정답이에요.',
      },
      {
        id: 'ybm2-l2-q3',
        prompt: '다음 어순 중 올바른 5형식 가목적어 문장은?',
        choices: [
          'Users find it conveniently to switch plans anytime.',
          'Users find convenient it to switch plans anytime.',
          'Users find it convenient to switch plans anytime.',
          'Users find to switch plans anytime it convenient.',
        ],
        answerIndex: 2,
        explanation:
          '`find + it(가목적어) + convenient(형용사 보어) + to V(진목적어)` 어순이 정확해요.',
      },
    ],
    practiceMission:
      '지문 속 가목적어 구문을 찾고, AI 튜터와 서술형 영작 연습을 해보세요.',
    practicePassage:
      'In the past, enjoying movies or using office software meant paying a high upfront cost to own a physical copy. Today, digital platforms make it effortless for people to rent almost anything on demand. However, convenience has a hidden side: small monthly charges quietly accumulate, so consumers should regularly review which subscriptions they actually use.',
    practiceGuideQuestion: '이 지문에서 가목적어 it 구문을 찾아서 서술형 변형 포인트를 질문해줘.',
  },
  {
    id: 'ybm2-l3',
    trackId: 'textbook-2',
    order: 8,
    code: 'Lesson 3',
    title: 'Living With Viruses',
    koreanTitle: '바이러스와 함께 살아가는 지구',
    summary: '긴 수식어가 끼어든 주어-동사 수일치와 과학 지문 수동태를 완벽히 정리해요.',
    keyTags: ['긴 주어 수일치', '과학 지문 수동태', '분사 후치수식'],
    estimatedMinutes: 15,
    conceptOverview:
      '생명과학 지문은 주어 뒤에 전치사구·분사구·관계사절이 길게 붙어서 동사가 한참 뒤에 나와요. 수식어를 괄호로 묶고 진짜 핵심 주어(Head Noun)를 찾는 훈련이 필수예요!',
    conceptRules: [
      {
        title: '수식어 괄호 묶기 → 진짜 주어 수일치',
        formula: '핵심 주어 (전치사구 / 관계사절 / 분사구) + 본동사(V)',
        explanation:
          '동사 바로 앞 명사에 속지 말고, 전치사(of, in, with)부터 동사 앞까지 괄호로 묶어 버리면 진짜 주어가 단수인지 복수인지 바로 보여요.',
        watchOut:
          '`A number of + 복수명사`는 복수 취급(많은 ~), `The number of + 복수명사`는 단수 취급(~의 수)이에요!',
      },
      {
        title: '분사 후치수식 (명사 + V-ing / p.p.)',
        formula: '명사 + [V-ing (능동: ~하는) / p.p. (수동: ~되는)] + 본동사',
        explanation:
          '명사 뒤에 분사가 붙어 꾸며줄 때, 이 분사를 문장의 본동사로 착각하면 해석과 어법이 동시에 무너져요.',
        watchOut:
          '문장 전체에 접속사가 없는데 동사가 2개처럼 보이면, 그중 하나는 반드시 분사(수식어)여야 해요.',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm2-l3-ex1',
        english:
          'The number of harmless viruses living in the human body exceeds trillions.',
        chunked:
          'The number (핵심S-단수) / (of harmless viruses living in the human body) / exceeds (V-단수) / trillions.',
        structureNote:
          'viruses가 아니라 The number가 핵심 주어이므로 단수동사 exceeds가 와요. living은 viruses를 꾸미는 현재분사예요.',
        korean:
          '인체에 살고 있는 무해한 바이러스의 수는 수조 개를 넘는다.',
      },
      {
        id: 'ybm2-l3-ex2',
        english:
          'Genes transferred by ancient viruses still play essential roles in human immunity.',
        chunked:
          'Genes (핵심S-복수) / (transferred by ancient viruses) / still play (V-복수) / essential roles in human immunity.',
        structureNote:
          'transferred는 동사가 아니라 Genes를 수식하는 과거분사(전달된 유전자)이고, 진짜 본동사는 play예요.',
        korean:
          '고대 바이러스에 의해 전달된 유전자들은 여전히 인간 면역에서 필수적인 역할을 한다.',
      },
    ],
    quiz: [
      {
        id: 'ybm2-l3-q1',
        prompt: '빈칸에 들어갈 올바른 동사를 고르세요.',
        sentence: 'The total number of marine viruses found in a single drop of seawater ________ astonishing.',
        choices: ['is', 'are', 'be', 'have been'],
        answerIndex: 0,
        explanation:
          'found in a single drop of seawater(과거분사 수식어)를 괄호로 묶으면 핵심 주어가 The total number(단수)이므로 단수동사 is가 정답이에요.',
      },
      {
        id: 'ybm2-l3-q2',
        prompt: '빈칸에 어법상 알맞은 형태를 고르세요.',
        sentence: 'The tiny particles ________ in soil samples helped researchers discover a new treatment.',
        choices: ['collect', 'collecting', 'collected', 'were collected'],
        answerIndex: 2,
        explanation:
          '문장에 이미 본동사 helped가 있으므로 빈칸은 주어 The tiny particles를 수식하는 과거분사 collected(채집된)가 와야 해요.',
      },
      {
        id: 'ybm2-l3-q3',
        prompt: '다음 문장의 핵심 주어와 동사 짝이 올바른 것은?',
        sentence: 'The number of scientists studying beneficial viruses ________ rapidly.',
        choices: ['are growing', 'is growing', 'grow', 'have grown'],
        answerIndex: 1,
        explanation:
          '`The number of + 복수명사`는 "~의 수"를 뜻하므로 반드시 단수동사 is growing과 짝을 이뤄요.',
      },
    ],
    practiceMission:
      '과학 지문에서 수식어 괄호를 쳐서 진짜 주어와 본동사를 분리해 보고, AI 튜터와 구문 분석을 진행해 보세요.',
    practicePassage:
      'Most people associate viruses solely with infectious diseases, yet the vast majority of viruses on Earth never harm humans. In the oceans, microscopic viruses targeting overgrown bacteria release vital nutrients back into the water. Without this invisible recycling cycle, the delicate balance of marine ecosystems would collapse within weeks.',
    practiceGuideQuestion: '이 지문 두 번째 문장에서 진짜 주어와 본동사를 내가 먼저 찾아볼 테니 질문해줘.',
  },
  {
    id: 'ybm2-l4',
    trackId: 'textbook-2',
    order: 9,
    code: 'Lesson 4',
    title: 'Act Now for Our Oceans!',
    koreanTitle: '푸른 바다를 지키는 실천',
    summary: '복합관계사(whatever/however)와 with + 목적어 + 분사(부대상황) 구문을 익혀요.',
    keyTags: ['with + O + 분사', '복합관계사(whatever/however)', '환경 지문'],
    estimatedMinutes: 15,
    conceptOverview:
      '환경·생태 글에서는 동시 상황을 생생히 그리는 `with + 목적어 + 분사`와 양보/명사절을 만드는 `whatever / however`가 내신 핵심 문법이에요.',
    conceptRules: [
      {
        title: 'with + 목적어 + 분사 (부대상황)',
        formula: 'with + 명사(O) + [V-ing (능동: ~한 채로) / p.p. (수동: ~된 채로)]',
        explanation:
          '"~가 …한 채로 / ~하면서"라는 동시 상황이나 원인을 간결하게 나타내요. 명사(O)가 직접 하면 V-ing, 당하면 p.p.예요.',
        watchOut:
          'with 뒤에 동사원형이나 정동사(are/were)가 오면 틀려요! 반드시 분사·형용사·전치사구가 와야 해요.',
      },
      {
        title: '복합관계사 whatever vs however',
        formula: 'whatever + (명사) + 불완전절  vs.  however + 형용사/부사 + S + V',
        explanation:
          'whatever는 "무엇이든지(명사절/양보)", however는 "아무리 ~하더라도(양보 부사절)"로 쓰이며 바로 뒤에 형용사나 부사가 붙어요.',
        watchOut:
          'however 뒤에 형용사/부사가 바로 따라오면 "그러나"가 아니라 "아무리 ~하더라도"(= no matter how)로 해석해야 해요!',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm2-l4-ex1',
        english:
          'With plastic waste drifting across currents, coastal wildlife faces serious threats every day.',
        chunked:
          '[With plastic waste(O) + drifting(능동) across currents], / coastal wildlife (S) / faces (V) / serious threats.',
        structureNote:
          '플라스틱 쓰레기가 해류를 따라 스스로 떠다니므로(자동사 drift) 현재분사 drifting을 썼어요.',
        korean:
          '플라스틱 쓰레기가 해류를 따라 떠다니면서, 연안 야생동물들은 매일 심각한 위협에 직면한다.',
      },
      {
        id: 'ybm2-l4-ex2',
        english:
          'However small an individual habit may seem, collective action can restore damaged coral reefs.',
        chunked:
          '[However small(형) + an individual habit(S) + may seem(V)], / collective action can restore damaged coral reefs.',
        structureNote:
          'However + 형용사(small) + S + V = No matter how small an individual habit may seem (~아무리 작아 보일지라도).',
        korean:
          '개인의 습관이 아무리 작아 보일지라도, 집단적인 실천은 손상된 산호초를 복원할 수 있다.',
      },
    ],
    quiz: [
      {
        id: 'ybm2-l4-q1',
        prompt: '빈칸에 어법상 알맞은 분사를 고르세요.',
        sentence: 'With millions of tons of carbon ________ by the sea, ocean acidity keeps rising.',
        choices: ['absorb', 'absorbing', 'absorbed', 'to absorb'],
        answerIndex: 2,
        explanation:
          '탄소(carbon)는 바다에 의해 흡수되는 대상(수동)이므로 과거분사 absorbed가 정답이에요.',
      },
      {
        id: 'ybm2-l4-q2',
        prompt: '"그 과제가 아무리 어렵더라도"를 영어로 바르게 표현한 것은?',
        choices: [
          'Whatever difficult the task may be',
          'However difficult the task may be',
          'However the task may be difficult',
          'No matter what difficult the task is',
        ],
        answerIndex: 1,
        explanation:
          '형용사(difficult)를 수식하는 양보 표현은 `However + 형용사 + 주어 + 동사` 어순을 써야 해요.',
      },
      {
        id: 'ybm2-l4-q3',
        prompt: '빈칸에 가장 알맞은 복합관계사를 고르세요.',
        sentence: '________ we throw away carelessly eventually finds its way back into the food chain.',
        choices: ['However', 'Whenever', 'Whatever', 'Wherever'],
        answerIndex: 2,
        explanation:
          '주어 역할을 하면서 throw away의 목적어가 비어 있으므로 명사절 복합관계대명사 Whatever가 맞아요.',
      },
    ],
    practiceMission:
      '지문 속 `with + O + 분사`와 `however` 구문을 찾고 직독직해해 보세요.',
    practicePassage:
      'Healthy oceans regulate global temperatures and produce more than half of the oxygen we breathe. Yet with coral habitats bleached by warming waters, entire marine food webs are losing stability. However distant the sea may feel from city life, every reusable bottle we choose helps reduce the burden placed on marine ecosystems.',
    practiceGuideQuestion: '이 지문에서 with coral habitats bleached... 와 However distant... 를 구문 분석해볼게, 힌트 줘.',
  },
  {
    id: 'ybm2-l5',
    trackId: 'textbook-2',
    order: 10,
    code: 'Lesson 5',
    title: 'Shaping a Brighter Future',
    koreanTitle: '기술과 인간이 만드는 미래',
    summary: 'the 비교급, the 비교급 구문과 동격의 that절 vs 관계대명사 that을 정리해요.',
    keyTags: ['the 비교급, the 비교급', '동격의 that절', '서술형 핵심'],
    estimatedMinutes: 15,
    conceptOverview:
      '영어 II 마지막 단원에서는 미래 사회·AI·선택을 다루며 `the 비교급, the 비교급`과 추상명사(`fact, idea, belief`) 뒤 `동격의 that`이 단골로 출제돼요.',
    conceptRules: [
      {
        title: 'the 비교급, the 비교급 (~할수록 더 …하다)',
        formula: 'The + 비교급 + (S + V), the + 비교급 + (S + V)',
        explanation:
          '앞뒤 두 절 모두 `the + 비교급`으로 시작하며 비례 관계를 강조해요. 비교급이 꾸미는 명사가 있으면 함께 앞으로 이동해요.',
        watchOut:
          '원급이나 최상급이 섞여 있거나, 뒤 절에 `the`가 빠지면 어법 오답이에요!',
      },
      {
        title: '동격의 that vs 관계대명사 which/that',
        formula: '추상명사(fact/idea/belief/doubt) + that + 완전한 절',
        explanation:
          '명사 뒤에 나오지만 뒷문장이 빠진 성분 없이 "완전"하면 동격 접속사 that이에요. 이때 that은 which로 절대 바꿀 수 없어요.',
        watchOut:
          '앞에 명사가 있다고 무조건 which로 고치면 함정에 빠져요! 뒷문장 완전성을 꼭 확인하세요.',
      },
    ],
    guidedExamples: [
      {
        id: 'ybm2-l5-ex1',
        english:
          'The more deeply we rely on automated recommendations, the more carefully we must guard our own judgment.',
        chunked:
          '[The more deeply we rely on automated recommendations], / [the more carefully we must guard our own judgment].',
        structureNote:
          '부사 비교급 more deeply / more carefully가 각각 the와 함께 문두로 이동한 비례 구문이에요.',
        korean:
          '우리가 자동화된 추천에 더 깊이 의존할수록, 우리 자신의 판단력을 더 신중하게 지켜야 한다.',
      },
      {
        id: 'ybm2-l5-ex2',
        english:
          'Many people share the belief that technology should expand human freedom rather than replace it.',
        chunked:
          'Many people share the belief (추상명사) / [that technology(S) should expand(V) human freedom(O) rather than replace it] (완전한 동격절).',
        structureNote:
          'the belief의 내용을 설명하는 완전한 절이므로 which가 아닌 동격 접속사 that이 와야 해요.',
        korean:
          '많은 사람들은 기술이 인간의 자유를 대체하기보다 확장해야 한다는 믿음을 공유한다.',
      },
    ],
    quiz: [
      {
        id: 'ybm2-l5-q1',
        prompt: '빈칸에 어법상 가장 알맞은 것은?',
        sentence: 'The belief ________ algorithms are always neutral has been questioned by ethicists.',
        choices: ['which', 'what', 'that', 'where'],
        answerIndex: 2,
        explanation:
          '뒷절 algorithms are always neutral이 완전한 문장이므로 추상명사 The belief의 내용을 풀어주는 동격 접속사 that이 맞아요.',
      },
      {
        id: 'ybm2-l5-q2',
        prompt: '"우리가 더 빨리 적응할수록 더 많은 기회를 얻는다"의 올바른 영작은?',
        choices: [
          'The faster we adapt, more opportunities we gain.',
          'The faster we adapt, the more opportunities we gain.',
          'Faster we adapt, the more opportunities we gain.',
          'The fastest we adapt, the most opportunities we gain.',
        ],
        answerIndex: 1,
        explanation:
          '앞뒤 모두 `The + 비교급` 형태를 갖추어야 하므로 2번이 정확해요.',
      },
      {
        id: 'ybm2-l5-q3',
        prompt: '다음 두 문장의 that 쓰임이 올바르게 짝지어진 것은?',
        sentence: '(A) The fact that she solved the puzzle amazed us.  /  (B) The app that she designed became popular.',
        choices: [
          '(A) 관계대명사 — (B) 동격 접속사',
          '(A) 동격 접속사 — (B) 관계대명사',
          '(A) 동격 접속사 — (B) 동격 접속사',
          '(A) 관계대명사 — (B) 관계대명사',
        ],
        answerIndex: 1,
        explanation:
          '(A)는 뒷절이 완전해 동격 접속사(which 불가), (B)는 designed의 목적어가 비어 있어 목적격 관계대명사(which 가능)예요.',
      },
    ],
    practiceMission:
      '지문 속 동격의 that절과 `the 비교급` 구문을 찾고 AI 튜터와 서술형 영작을 연습해 보세요.',
    practicePassage:
      'Smart assistants can predict our favorite songs, schedules, and even social matches with remarkable accuracy. Yet the belief that convenience always equals happiness deserves a closer look. The more effortlessly algorithms choose for us, the easier it becomes to forget the joy of unexpected discovery.',
    practiceGuideQuestion: '이 지문 마지막 문장을 직독직해하고, 내신 서술형 영작 문제 1개 내줘.',
  },
];
