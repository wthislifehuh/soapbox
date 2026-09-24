/**
 * 한국어 (Korean). UI sentences use polite 해요체; buttons use short noun
 * forms. Topics are written for Korean speakers, not translated from the
 * English deck.
 *
 * Korean is matched word by word (particles attach to the word before them),
 * so every review list entry is a whole space-separated word or phrase as it
 * would appear in a transcript. Strings that insert a variable avoid putting a
 * particle straight after it, since 을/를 and 이/가 depend on the last sound.
 */

import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack } from "../pack";

const lang = "ko" as const;

function spoken(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s}초`;
  return `${s / 60}분`;
}

function short(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "없음";
  if (s < 60 || s % 60 !== 0) return `${s}초`;
  return `${s / 60}분`;
}

const strings: Strings = {
  lang,
  modes: {
    random: "랜덤",
    interview: "면접",
    vocab: "어휘",
    research: "리서치",
    corporate: "직장",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "연습 모드",
    themeTo: (dark) => (dark ? "라이트 테마로 전환" : "다크 테마로 전환"),
    langLabel: "언어",
  },
  duration: { spoken, short },
  filters: {
    legend: "필터",
    timingLegend: "시간",
    topic: "주제",
    track: "분야",
    level: "수준",
    role: "직무",
    words: "단어",
    meeting: "회의",
    register: "어감",
    audience: "청중",
    structure: "구조",
    anything: "아무거나",
    any: "전체",
    auto: "추천",
    difficulty: { easy: "쉬움", medium: "보통", hard: "어려움" },
    research: "리서치",
    think: "생각",
    speak: "말하기",
    relaxed: {
      difficulty: "아직 이 난이도의 카드가 없어서 모든 난이도를 섞었어요.",
      role: "이 분야에는 해당 직무용 질문이 없어서 모든 직무를 섞었어요.",
      register: "아직 이 어감의 용어가 없어서 모든 어감을 섞었어요.",
    },
    englishCards: "이 카드는 아직 영어로만 있어요.",
  },
  options: {
    followUps: "후속 질문",
    typeInstead: "타이핑으로 하기",
    voice: "음성",
    on: "켜짐",
    off: "꺼짐",
  },
  clock: {
    ready: "준비",
    research: "리서치",
    think: "생각",
    speak: "말하기",
    followUp: "답변",
    paused: "일시정지",
    spokeFor: "말한 시간",
    of: (t) => `목표 ${t}`,
    over: (by) => `${by} 초과`,
    stoppedEarly: "일찍 멈춤",
    finish: {
      short: "조금 짧음",
      "on-time": "시간 딱 맞음",
      over: "시간 초과",
    },
  },
  lights: {
    none: "계속하세요",
    green: "초록: 충분히 말했어요",
    amber: "노랑: 마무리할 때예요",
    red: "빨강: 시간 끝",
    ready: "준비",
    prep: "리서치 시간",
    think: "생각 시간",
    followUp: "후속 질문",
    done: "완료",
  },
  actions: {
    spin: "돌리기",
    start: (ms) => `시작: ${spoken(ms)} 생각하기`,
    startResearch: (ms) => `시작: ${spoken(ms)} 리서치`,
    startSpeaking: "말하기 시작",
    spinAgain: "다시 돌리기",
    readyToThink: "다 읽었어요",
    readyToSpeak: "준비됐어요, 말하기",
    pause: "일시정지",
    resume: "계속",
    stop: "멈추기",
    done: "완료",
    answered: "답변 완료",
    sameAgain: "같은 주제로 다시",
    nextRep: (label) => `다음: ${label}`,
    finishWorkout: "워크아웃 끝내기",
  },
  reel: {
    loading: "카드를 불러오는 중…",
    placeholder: "레버를 당기거나 Space를 누르세요.",
    placeholderTouch: (spin) => `레버를 당기거나 “${spin}” 버튼을 탭하세요.`,
    lever: "레버를 당겨 새 주제 받기",
  },
  focus: {
    notes: "메모",
    notesHint: "선택 사항: 말하고 싶은 요점을 적어 두세요.",
    region: "연습 중",
    voiceStart: "말을 시작하면 타이머가 발표 단계로 바뀌어요.",
  },
  setup: {
    settings: "설정",
    on: (n) => (n === 0 ? "모두 꺼짐" : `${n}개 켜짐`),
    adjust: "조정",
    done: "완료",
    during: "연습하는 동안",
    capture: "녹음과 자막",
  },
  steps: {
    label: "진행 방법",
    spin: "주제 돌리기",
    think: (ms) => `${spoken(ms)} 생각하기`,
    noThink: "바로 시작하기",
    speak: (ms) => `${spoken(ms)} 말하기`,
  },
  notes: {
    lever: "레버를 당기세요",
    ribbon: "리본을 당기세요",
    agenda: "당겨서 다음 안건으로",
  },
  agenda: {
    title: "안건",
    length: "길이",
    attending: "참석자",
    you: "나",
    topic: "주제",
    structure: "구조",
    time: "시간",
  },
  detail: {
    jargon: "업무 용어",
    move: "회의 화법",
    means: "뜻",
    plain: "쉬운 말로",
    sayWhen: "이럴 때 쓰세요",
    dontWhen: "이럴 땐 피하세요",
    travels: "함께 쓰는 말",
    firm: "단호하게",
    neutral: "중립적으로",
    soft: "부드럽게",
    mistake: "흔한 실수",
    useWord: (w, t) =>
      `${t} 안에 이 단어를 자연스럽게 써 보세요: “${w}”. 이야기든 의견이든 뭐든 좋아요.`,
    useTerm: (t) => `이 표현을 써 보세요: “${t}”.`,
    pitchTask: (t) =>
      `${t} 안에 피치하세요. 추천안을 먼저 말하고, 필요한 것으로 끝내세요.`,
    hotseatTask: (t) =>
      `${t} 동안 이 입장을 지키세요. 중간에 질문이 끼어들면 답하고, 다시 요점으로 돌아오세요.`,
    smalltalkTask: (t) =>
      `답하고, 상대가 이어받을 만한 이야기를 하나 더하고, 하나 되물으세요. ${t} 정도로요.`,
    speakingTo: (who, lens) => `듣는 사람: ${who}. 관심사: ${lens}.`,
    pronounce: (w) => `“${w}” 발음 듣기`,
  },
  followUp: {
    heading: "후속 질문",
    of: (i, n) => `후속 질문 ${i}/${n}`,
    interruption: "끼어들기",
    answerIn: (t) => `${t} 안에 답하세요.`,
    backToPoint: "답한 다음, 다시 요점으로 돌아오세요.",
  },
  pitch: {
    ownToggle: "내 아이디어로 피치하기",
    ownLabel: "내 아이디어를 한 문장으로",
    ownHint: "이 페이지에만 머물러요. 저장되거나 어디로도 전송되지 않아요.",
    ownUse: "이걸로 피치",
    ownClear: "카드로 돌아가기",
    ownTag: "내 아이디어",
    outline: "개요",
    outlineHint: "생각하는 동안 칸마다 몇 단어씩. 선택 사항이에요.",
  },
  research: {
    heading: "리서치 노트",
    hint: "입력하는 대로 이 기기에 저장돼요.",
    claim: "주장",
    support: (n) => `근거 ${n}`,
    counter: "가장 강한 반론",
    close: "마무리",
    cues: "큐카드",
    cuesHint: "키워드는 최대 다섯 개. 말하는 동안에는 이것만 화면에 남아요.",
    cueCard: "내 큐카드",
    cueAdd: "추가",
    cueRemove: (c) => `“${c}” 삭제`,
    noCues: "아직 키워드가 없어요. 말하기 전에 몇 개 추가해 보세요.",
    saved: "저장됨",
  },
  silent: {
    label: "내 답변",
    hint: "말하듯이 입력하세요.",
    wrote: (n) => `${n}단어를 썼어요`,
  },
  workouts: {
    open: "워크아웃",
    close: "워크아웃 닫기",
    heading: "워크아웃",
    intro: "실전 10분 전, 몇 번 연달아 연습해요.",
    start: "시작",
    reps: (n) => `${n}회`,
    progress: (title, step, total) => `${title}: ${total}회 중 ${step}회차`,
    quit: "워크아웃 나가기",
    done: (title) => `${title} 완료.`,
  },
  voice: {
    record: "녹음",
    transcript: "실시간 자막",
    buzzer: "군말 카운터",
    recordHint: "오디오는 이 기기에만 남아요. 아무것도 업로드되지 않아요.",
    transcriptHint:
      "실시간 자막은 브라우저의 음성 인식 서비스를 사용해요. Chrome에서는 오디오가 Google에서 처리돼요.",
    transcriptUnsupported:
      "이 브라우저는 음성 인식을 지원하지 않아서 속도와 군말 집계가 꺼져 있어요. 녹음하면 멈춤은 계속 측정돼요.",
    recordUnsupported: "이 브라우저에서는 여기서 녹음할 수 없어요.",
    micDenied: "마이크가 차단되어 있어요. 녹음하려면 주소창에서 허용해 주세요.",
    micUnavailable: "마이크를 찾을 수 없어요.",
    transcriptDenied: "음성 인식이 차단되어 이번 회차에는 자막이 없어요.",
    network: "음성 서비스에 연결할 수 없어요. 자막이 불완전할 수 있어요.",
    level: "입력 레벨",
    fillersLive: (n) => `지금까지 군말 ${n}번`,
  },
  review: {
    heading: "이번 연습은",
    heuristic:
      "평가하지 않고 세기만 해요. “~것 같아요”라고 적힌 건 단어로 짐작한 결과예요.",
    firstWord: "첫마디",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "빠른 시작"
        : ms <= 6_000
          ? "안정적인 시작"
          : "느린 시작: 완벽하지 않아도 첫 문장부터 말해 보세요",
    pauses: "멈춤",
    pausesNote: (n, longest) => `1초 넘는 멈춤 ${n}번, 가장 긴 건 ${longest}`,
    noPauses: "1초 넘는 멈춤 없음",
    pace: "속도",
    wpm: (n) => `분당 ${n}단어`,
    paceNote: {
      slow: "느린 편",
      steady: "대화하는 속도",
      fast: "빠른 편: 핵심을 말한 뒤 한 번 쉬어 보세요",
    },
    fillers: "군말",
    fillersNone: "들리지 않음",
    fillersMs:
      "자주 기댄 말 (말레이어에서는 잘못이 아니에요. 알아 두면 좋은 정도예요)",
    hedges: "얼버무림",
    point: "요점 먼저",
    pointYes: "요점을 일찍 말한 것 같아요.",
    pointNo: "요점이 늦게 나온 것 같아요. 요점으로 시작해 보세요.",
    ask: "요청",
    askYes: "분명한 요청으로 마무리한 것 같아요.",
    askNo: "마지막에 분명한 요청이 없었던 것 같아요.",
    questionBack: "되묻기",
    questionYes: "대화를 상대에게 넘긴 것 같아요.",
    questionNo: "되묻지 않은 것 같아요.",
    term: "목표",
    termUsed: (term, where) => `${where} “${term}” 표현을 썼어요.`,
    termMissed: (term) => `“${term}” 표현이 나오지 않았어요.`,
    where: { early: "초반에", middle: "중반에", late: "후반에" },
    jargon: "업무 용어",
    jargonNote: (n, perMin) => `유행어 ${n}개, 분당 ${perMin}개`,
    jargonWarn: "많은 편이에요. 다음엔 하나쯤은 쉬운 말로 바꿔 보세요.",
    transcript: "자막",
    typed: "입력한 내용",
    playback: "내 녹음",
    download: "다운로드",
    nothing:
      "녹음이나 실시간 자막을 켜면 여기서 속도, 멈춤, 군말을 볼 수 있어요.",
  },
  progress: {
    open: "기록",
    close: "기록 닫기",
    heading: "기록",
    intro: (n) => `지금까지 ${n}회 연습했어요. 이 기록은 이 기기에만 남아요.`,
    empty: "한 회를 마치면 여기에 기록돼요.",
    firstWord: "첫마디",
    pace: "속도",
    fillers: "분당 군말",
    onTime: "시간 내 마침",
    latest: "최근",
    usual: "평소",
    lowerBetter: "낮을수록 좋아요.",
    band: "음영 구간이 안정적인 속도예요.",
    needsRecord: "녹음을 켜면 추적할 수 있어요.",
    needsTranscript: "실시간 자막을 켜면 추적할 수 있어요.",
    onTimeNote: (n, total) => `최근 ${total}회 중 ${n}회 시간 내 마침.`,
    finish: { short: "짧음", "on-time": "딱 맞음", over: "초과" },
    trail: (label, values) => `${label}, 오래된 순: ${values}`,
    clear: "내 데이터 지우기",
    clearWarn:
      "이 기기에 저장된 기록, 연속 기록, 리서치 노트, 설정이 모두 지워져요. 되돌릴 수 없어요.",
    clearYes: "네, 지울게요",
    clearNo: "그대로 두기",
    cleared:
      "지웠어요. 기록, 연속 기록, 노트가 이 기기에서 사라졌고 설정은 기본값으로 돌아갔어요.",
    measure: "항목",
    lastReps: "최근 20회",
  },
  daily: {
    open: "데일리 Soapbox",
    strip: (day) => `데일리 Soapbox, ${day}. 오늘은 모두 같은 주제예요.`,
    streak: (n) => `${n}일 연속`,
    best: (n) => `최고 ${n}일`,
    days: (n) => `${n}일 연속`,
    doneToday: "오늘 완료",
    notYet: "오늘은 아직이에요",
    leave: "데일리 나가기",
  },
  receipt: {
    save: "카드 저장",
    making: "카드 만드는 중…",
    saved: "카드를 저장했어요.",
    shared: "카드를 공유했어요.",
    failed: "이 브라우저에서는 카드를 만들 수 없어요.",
    kicker: (stamp) => `연습 카드 · ${stamp}`,
    dailyKicker: (day) => `데일리 Soapbox · ${day}`,
    spoke: "말한 시간",
    of: (spoke, target) => `${spoke} / ${target}`,
    finish: "마무리",
    firstWord: "첫마디",
    pace: "속도",
    fillers: "군말",
    streak: "연속",
    yourTurn: "같은 주제, 이번엔 여러분 차례:",
    tagline: "순발력 있게 말하기",
    fileName: "soapbox-카드",
  },
  coach: {
    open: "코치",
    close: "코치 설정 닫기",
    heading: "코치",
    lead: "나만의 스피치 코치를 만나 보세요.",
    what: "한 회 연습을 마치면 코치가 내가 한 말을 읽고 문법 교정, 군말과 얼버무림 때문에 잃는 점, 시작부터 마무리까지의 균형, 그리고 다음에 시도해 볼 더 간결한 버전을 돌려줘요.",
    stepsLabel: "사용 방법",
    steps: [
      "제공업체를 고르고, 그곳에서 받은 API 키를 붙여 넣으세요.",
      "실시간 자막을 켜고 한 회 연습하거나, 답변을 타이핑하세요.",
      "연습 결과 아래의 “코치에게 묻기” 버튼을 누르세요.",
    ],
    privacy:
      "본인의 키로 작동하고, 이 브라우저에서 제공업체로 바로 연결돼요. joeee.dev는 키도 내가 한 말도 보지 않으며, 오디오는 기기 밖으로 나가지 않아요.",
    provider: "제공업체",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "API 키",
    keyPlaceholder: "키를 붙여 넣으세요",
    keyHeld: (remembered) =>
      remembered
        ? "이 기기에 키가 저장되어 있어요."
        : "이번 방문 동안만 키를 보관해요.",
    getKey: "키 발급받기",
    safeKey: {
      gemini: "추천: Generative Language API와 joeee.dev로만 제한한 키.",
      anthropic: "추천: 지출 한도가 있는 워크스페이스의 키.",
      openai: "추천: 예산을 설정한 프로젝트 키.",
    },
    remember: "이 기기에 기억하기",
    rememberWarn:
      "이 브라우저를 쓸 수 있는 사람은 누구나 키를 볼 수 있어요. 지출 한도가 있는 키를 쓰세요.",
    check: "키 확인",
    checking: "확인 중…",
    ready: (n) => `키가 작동해요. 선택할 수 있는 모델이 ${n}개예요.`,
    forget: "키 지우기",
    forgotten: "키를 지웠어요.",
    model: "모델",
    chooseModel: "모델 선택",
    customModel: "또는 모델 ID 입력",
    suggested: "추천",
    cheap: "저렴함",
    claudeCost:
      "회당 Opus 5는 약 $0.02–0.03, Sonnet 5는 $0.01, Haiku 4.5는 $0.005 정도이고, 본인 키로 결제돼요.",
    pricing: "요금",
    errors: {
      "bad-key": "키가 승인되지 않았어요. 확인하고 다시 시도하세요.",
      "no-access": "키는 작동하지만 쓸 수 있는 적합한 모델이 없어요.",
      model: "이 키로는 그 모델을 쓸 수 없어요. 다른 모델을 고르세요.",
      "rate-limit":
        "제공업체가 이 키의 요청 속도를 제한하고 있어요. 1분 뒤에 다시 시도하세요.",
      credit: "이 키의 계정에 크레딧이 남아 있지 않아요.",
      network:
        "이 브라우저에서 제공업체에 연결할 수 없어요. 인터넷 연결이나 차단 프로그램을 확인하세요.",
      timeout: "제공업체 응답이 30초를 넘었어요. 다시 시도하세요.",
      refused: "모델이 이 요청에 답하지 않았어요.",
      shape: "코치의 답변을 읽을 수 없는 형식이었어요.",
      unknown: "제공업체에서 문제가 생겼어요. 다시 시도하세요.",
    },
    ask: "코치에게 묻기",
    asking: "코치가 읽는 중…",
    retry: "다시 시도",
    settings: "코치 설정",
    needsWords:
      "코치에게는 내가 한 말이 필요해요. 실시간 자막을 켜거나 타이핑으로 해 보세요.",
    needsKey: "코치에게 물으려면 코치 설정에서 키를 추가하세요.",
    sends: (provider) => `오디오가 아닌, 내가 한 말만 ${provider}에 보내요.`,
    capped: "처음 1,500단어만 전송돼요.",
    structure: "프레임워크",
    present: "있음",
    missing: "없음",
    pointFirst: "요점 먼저",
    theAsk: "요청",
    terms: "목표 단어",
    natural: "자연스러움",
    forced: "어색함",
    strengths: "잘한 점",
    fixes: "다음 회차",
    tighter: "더 간결한 버전",
    curveball: "나올 법한 후속 질문",
    from: (model) =>
      `${model}의 코칭이에요. AI 코칭은 틀릴 수 있으니 판단은 직접 하세요.`,
    askHint: "문법 교정, 군말과 자신감 팁, 말의 균형, 더 간결한 버전.",
    grammar: "문법",
    grammarNone: "고칠 만한 문법 실수가 없어요.",
    before: "수정 전",
    after: "수정 후",
    fillerRate: "군말 빈도",
    flagged: (n) => `${n}개 지적`,
    fillersNone: "지적된 군말이 없어요.",
    confidence: "자신감",
    hedgeCount: (n) => `얼버무림 ${n}번`,
    hedgesNone: "얼버무림이 없어요. 요점이 잘 전달됐어요.",
    speechStructure: "스피치 구조",
    parts: { open: "도입", body: "본론", close: "마무리" },
  },
  footer: {
    copy: "이 주제 링크 복사",
    copied: "링크 복사됨",
    keys: "단축키",
    keySpin: "돌리기",
    keyEnter: "시작, 그다음 진행",
    keyEsc: "연습 멈추기",
    keyHelp: "이 목록 보이기/숨기기",
  },
  say: {
    newPrompt: (t) => `새 주제: ${t}`,
    research: (t) => `리서치 시간: ${t}.`,
    think: (t) => `${t} 동안 생각하세요.`,
    speak: (t) => `이제 말하세요. ${t} 있어요.`,
    followUp: (q) => `후속 질문: ${q}`,
    time: "시간 끝.",
    done: (t) => `완료. ${t} 동안 말했어요.`,
    copied: "링크를 복사했어요.",
    copyFailed: "복사하지 못했어요. 링크는 주소창에 있어요.",
  },
};

const labels: LangPack["labels"] = {
  categories: {
    "random.general": "일반",
    "random.hot": "도발적인 주장",
    "random.worst": "최악의 주장 변호하기",
    "random.eli5": "다섯 살에게 설명하기",
    "random.roast": "인기 있는 것 디스하기",
    "random.pitch": "1분 피치",
    "random.money": "돈",
    "random.tech": "테크",
    "random.wyr": "밸런스 게임",
    "random.hypo": "만약에",
    "random.makan": "음식 논쟁",
    "random.story": "이야기 시작",
    "interview.about": "자기소개",
    "interview.behavioural": "행동 질문",
    "interview.motivation": "지원 동기",
    "interview.conflict": "갈등",
    "interview.failure": "실패",
    "interview.leadership": "리더십",
    "interview.product": "제품 감각",
    "interview.case": "케이스와 추정",
    "interview.technical": "내 업무 설명하기",
    "interview.closing": "마지막 질문",
    "research.society": "사회",
    "research.tech": "기술",
    "research.economy": "경제",
    "research.environment": "환경",
    "research.health": "건강",
    "research.education": "교육",
  },
  vocabLevels: {
    everyday: "일상 표현 업그레이드",
    professional: "비즈니스",
    advanced: "고급",
    idiom: "관용구",
  },
  drills: {
    jargon: "업무 용어 드릴",
    moves: "회의 화법",
    pitch: "피치하기",
    hotseat: "압박 질문",
    smalltalk: "스몰토크",
  },
  registers: {
    workhorse: { label: "기본", note: "중립적이고 유용해요. 마음껏 쓰세요." },
    handy: { label: "유용", note: "적당히 쓰면 좋아요." },
    buzzword: { label: "유행어", note: "알아 두되, 가끔만 쓰세요." },
    cringe: { label: "오글", note: "뜻은 알아 두고, 절대 쓰지 마세요." },
  },
  roles: {
    general: "모든 직무",
    engineering: "엔지니어링",
    data: "데이터·AI",
    product: "프로덕트",
    ops: "운영·물류",
    sales: "영업·사업개발",
  },
  audiences: {
    manager: { label: "내 매니저", lens: "왜 지금인지, 팀에 드는 비용은" },
    cfo: { label: "CFO", lens: "비용, 회수 기간, 리스크" },
    engineers: {
      label: "엔지니어",
      lens: "어떻게 작동하고 누가 유지보수하는지",
    },
    client: { label: "고객사", lens: "그들에게 무엇이 달라지는지" },
    ceo: { label: "CEO, 30초", lens: "한 문장: 왜 신경 써야 하나?" },
  },
  frameworks: {
    prep: {
      title: "요점, 이유, 예시, 요점",
      bestFor: "의견과 빠른 답변",
      beats: {
        point: { label: "요점", cue: "답을 한 문장으로 말하세요." },
        reason: { label: "이유", cue: "핵심 이유를 말하세요." },
        example: {
          label: "예시",
          cue: "예시 하나로 구체적으로 보여 주세요.",
        },
        "point-again": {
          label: "요점",
          cue: "요점을 다시 말하며 마무리하세요.",
        },
      },
    },
    star: {
      title: "상황, 과제, 행동, 결과",
      bestFor: "행동 면접 질문과 경험담",
      beats: {
        situation: { label: "상황", cue: "배경을 짧게 설명하세요." },
        task: { label: "과제", cue: "내가 해결해야 했던 건 뭐였나요?" },
        action: {
          label: "행동",
          cue: "내가 한 일. ‘우리’가 아니라 ‘저’로 말하세요.",
        },
        result: { label: "결과", cue: "결과를, 가능하면 숫자와 함께." },
      },
    },
    ppf: {
      title: "과거, 현재, 미래",
      bestFor: "‘자기소개’와 시간에 따른 변화",
      beats: {
        past: {
          label: "과거",
          cue: "어디서 시작했고, 무엇이 나를 만들었는지.",
        },
        present: { label: "현재", cue: "지금 하는 일과 잘하는 것." },
        future: { label: "미래", cue: "앞으로의 방향, 그리고 왜 여기인지." },
      },
    },
    mece: {
      title: "겹치지 않고, 빠짐없이",
      bestFor: "케이스 질문, 추정, 복잡한 문제",
      beats: {
        frame: { label: "틀 잡기", cue: "질문과 접근 방식을 다시 정리하세요." },
        buckets: {
          label: "나누기",
          cue: "겹치지 않는 2–4개 부분으로 나누세요.",
        },
        walk: { label: "하나씩", cue: "각 부분을 차례로 다루세요." },
        answer: { label: "답", cue: "하나의 답으로 모으세요." },
      },
    },
    bluf: {
      title: "결론부터",
      bestFor: "윗사람 보고와 바쁜 회의",
      beats: {
        "bottom-line": { label: "결론", cue: "결정이나 핵심을 먼저." },
        why: { label: "이유", cue: "이유는 두세 개만." },
        ask: { label: "요청", cue: "무엇이 필요한지, 언제까지인지." },
      },
    },
    scqa: {
      title: "상황, 문제, 질문, 답",
      bestFor: "맥락이 필요한 아이디어 제안",
      beats: {
        situation: { label: "상황", cue: "모두가 이미 동의하는 것." },
        complication: {
          label: "문제",
          cue: "무엇이 바뀌었거나 잘못되고 있는지.",
        },
        question: { label: "질문", cue: "그래서 생기는 질문." },
        answer: { label: "답", cue: "내 아이디어와, 그게 왜 답이 되는지." },
      },
    },
    por: {
      title: "문제, 선택지, 추천",
      bestFor: "제안과 결정 요청",
      beats: {
        problem: { label: "문제", cue: "문제와 그로 인한 비용." },
        options: {
          label: "선택지",
          cue: "선택지 두세 개를 솔직하게 비교하세요.",
        },
        recommendation: {
          label: "추천",
          cue: "무엇을, 왜, 그리고 필요한 것.",
        },
      },
    },
    pyramid: {
      title: "답 먼저, 그다음 묶은 근거",
      bestFor: "근거가 있는 주장",
      beats: {
        answer: { label: "답", cue: "결론을 한 문장으로." },
        supports: {
          label: "세 가지 근거",
          cue: "세 가지 이유를 먼저 밝히세요.",
        },
        evidence: {
          label: "증거",
          cue: "각각을 사실이나 예시로 뒷받침하세요.",
        },
      },
    },
    wsn: {
      title: "무엇, 그래서, 이제",
      bestFor: "뉴스, 데이터, 회고",
      beats: {
        what: { label: "무엇", cue: "사실을 있는 그대로." },
        "so-what": { label: "그래서", cue: "이 청중에게 왜 중요한지." },
        "now-what": { label: "이제", cue: "다음 단계." },
      },
    },
    tennis: {
      title: "답하고, 하나 덧붙이고, 되묻기",
      bestFor: "스몰토크",
      beats: {
        answer: { label: "답하기", cue: "질문에 답하세요." },
        detail: {
          label: "덧붙이기",
          cue: "상대가 이어받을 만한 이야기를 하나 더하세요.",
        },
        question: { label: "되묻기", cue: "상대에게 질문하며 끝내세요." },
      },
    },
  },
  workouts: {
    standup: {
      title: "스탠드업 워밍업",
      blurb:
        "스몰토크, 알맞은 업무 용어로 현황 한 줄, 그리고 ‘모르겠습니다’를 잘 말하기.",
      steps: ["스몰토크", "업무 용어 한 줄", "‘모르겠습니다’ 말하기"],
    },
    "pitch-prep": {
      title: "피치 준비",
      blurb: "요점으로 시작하고, CFO에게 피치한 뒤, 압박 질문에서 버티세요.",
      steps: ["요점으로 시작하기", "CFO에게 피치하기", "압박 질문"],
    },
    "tough-room": {
      title: "어려운 회의",
      blurb:
        "잘 반대하고, 범위가 늘어나는 걸 막고, 나쁜 소식을 숨기지 않고 전하기.",
      steps: ["잘 반대하기", "범위 추가 거절하기", "나쁜 소식 전하기"],
    },
    "interview-morning": {
      title: "면접 날 아침",
      blurb: "자기소개, 행동 질문 경험담 하나, 그리고 마지막 질문.",
      steps: ["자기소개", "경험담 하나", "마지막 질문"],
    },
    "table-topics": {
      title: "즉흥 스피치",
      blurb: "랜덤 주제 세 개, 각각 90초. 스피치 클럽에서 하듯이요.",
      steps: ["첫 번째 주제", "두 번째 주제", "세 번째 주제"],
    },
    accordion: {
      title: "아코디언",
      blurb: "한 주제를 세 번: 2분, 1분, 그리고 15초. 진짜 요점이 드러나요.",
      steps: ["2분", "1분", "15초"],
    },
  },
};

const analysis: LangPack["analysis"] = {
  fillers: [
    "음",
    "어",
    "아",
    "저기",
    "뭐",
    "뭐랄까",
    "약간",
    "이제",
    "막",
    "그러니까",
    "그니까",
    "있잖아",
    "있잖아요",
  ],
  hedges: [
    "아마",
    "아마도",
    "어쩌면",
    "글쎄요",
    "같아요",
    "같은데요",
    "같습니다",
    "제 생각에는",
    "제 생각엔",
    "왠지",
  ],
  pointCues: [
    "결론부터 말하면",
    "결론부터 말씀드리면",
    "한마디로",
    "핵심은",
    "요점은",
    "제 의견은",
    "제 답은",
    "간단히 말하면",
    "제안합니다",
    "제안드립니다",
    "추천합니다",
    "추천드립니다",
    "해야 합니다",
  ],
  askCues: [
    "주세요",
    "주십시오",
    "부탁드립니다",
    "부탁드려요",
    "부탁해요",
    "필요합니다",
    "필요해요",
    "주시겠어요",
    "가능할까요",
    "도와주세요",
  ],
  questionBack: [
    "어때요",
    "어때",
    "어떠세요",
    "어떻게 생각해요",
    "어떻게 생각하세요",
    "당신은요",
    "그쪽은요",
    "너는",
    "너는요",
    "넌",
  ],
};

type Row = readonly [Difficulty, string];

/** Numbered rows, so an id never shifts when a prompt is retired. */
function deck(category: string, rows: Readonly<Record<number, Row>>): Prompt[] {
  return Object.entries(rows).map(([n, [difficulty, text]]) => ({
    kind: "prompt",
    id: `${lang}.rnd.${category}.${String(n).padStart(3, "0")}`,
    lang,
    mode: "random",
    category,
    difficulty,
    text,
  }));
}

const topics: Prompt[] = [
  ...deck("general", {
    1: ["easy", "아침형 인간과 저녁형 인간, 어느 쪽이 더 살기 편할까요?"],
    2: ["easy", "요즘 나를 가장 웃게 만드는 작은 행복은 뭔가요?"],
    3: ["easy", "혼밥, 혼영, 혼행 중 가장 즐거운 ‘혼자 하기’는 뭔가요?"],
    4: ["medium", "살기 좋은 동네의 조건은 뭐라고 생각하나요?"],
    5: ["medium", "MBTI로 사람을 판단하는 것, 재미일까요 편견일까요?"],
    6: ["medium", "어른이 된다는 건 언제부터라고 생각하나요?"],
    7: ["hard", "‘빨리빨리’ 문화는 장점일까요, 단점일까요?"],
  }),
  ...deck("hot", {
    1: ["easy", "단톡방 공지는 한 줄로 끝내야 한다."],
    2: ["easy", "여름보다 겨울이 훨씬 낫다."],
    3: ["medium", "회식은 전부 점심으로 바꿔야 한다."],
    4: ["medium", "연봉은 동료끼리 공개하는 게 낫다."],
    5: ["medium", "주 4일제는 생각보다 빨리 온다."],
    6: ["hard", "명문대 간판은 10년 안에 의미가 없어진다."],
    7: [
      "hard",
      "야근이 잦은 사람은 일을 잘하는 게 아니라 계획을 못 하는 것이다.",
    ],
  }),
  ...deck("worst", {
    1: ["easy", "이 주장을 변호해 보세요: 양말에 샌들은 최고의 패션이다."],
    2: ["easy", "이 주장을 변호해 보세요: 알람은 다섯 개는 맞춰야 제맛이다."],
    3: ["medium", "이 주장을 변호해 보세요: 라면은 불어야 맛있다."],
    4: ["medium", "이 주장을 변호해 보세요: 단톡방 알림은 절대 끄면 안 된다."],
    5: ["medium", "이 주장을 변호해 보세요: 회의는 길수록 좋다."],
    6: [
      "hard",
      "이 주장을 변호해 보세요: 모든 메일은 ‘전체 답장’으로 보내야 한다.",
    ],
    7: [
      "hard",
      "이 주장을 변호해 보세요: 연차는 쓰지 말고 아껴 두는 게 이득이다.",
    ],
  }),
  ...deck("eli5", {
    1: ["easy", "다섯 살 아이에게 비가 왜 오는지 설명해 보세요."],
    2: ["easy", "다섯 살 아이에게 택배가 어떻게 집까지 오는지 설명해 보세요."],
    3: [
      "medium",
      "다섯 살 아이에게 은행이 우리 돈으로 뭘 하는지 설명해 보세요.",
    ],
    4: ["medium", "다섯 살 아이에게 물가가 왜 자꾸 오르는지 설명해 보세요."],
    5: ["medium", "다섯 살 아이에게 와이파이가 뭔지 설명해 보세요."],
    6: [
      "hard",
      "다섯 살 아이에게 인공지능이 뭔지, 그리고 뭐가 아닌지 설명해 보세요.",
    ],
    7: ["hard", "다섯 살 아이에게 전세가 뭔지 설명해 보세요."],
  }),
  ...deck("roast", {
    1: ["easy", "가족 단톡방을 디스해 보세요."],
    2: ["easy", "‘언제 밥 한번 먹자’는 말을 디스해 보세요."],
    3: ["medium", "키오스크 주문을 디스해 보세요."],
    4: [
      "medium",
      "‘잠깐 통화 가능하세요?’로 시작해서 한 시간 걸리는 통화를 디스해 보세요.",
    ],
    5: ["medium", "공항 식당 가격을 디스해 보세요."],
    6: ["hard", "SNS의 ‘갓생’ 인증 문화를 디스해 보세요."],
    7: ["hard", "끝없이 넘기게 되는 숏폼 영상을 디스해 보세요."],
  }),
  ...deck("pitch", {
    1: ["easy", "어디서든 가장 짧은 줄을 찾아 주는 앱을 피치해 보세요."],
    2: ["easy", "편의점 컵라면 신메뉴를 피치하고, 왜 잘 팔릴지 말해 보세요."],
    3: ["medium", "날씨에 따라 메뉴가 바뀌는 카페를 피치해 보세요."],
    4: [
      "medium",
      "친구끼리 더치페이를 어색하지 않게 해 주는 서비스를 피치해 보세요.",
    ],
    5: ["medium", "층간소음을 줄여 주는 제품을 피치해 보세요."],
    6: [
      "hard",
      "회의 시간을 절반으로 줄여 주는 서비스와 그 수익 모델을 피치해 보세요.",
    ],
    7: [
      "hard",
      "혼자 사는 어르신을 위한 동네 서비스를 피치하고, 누가 돈을 낼지 말해 보세요.",
    ],
  }),
  ...deck("money", {
    1: ["easy", "여행 자금이 먼저일까요, 비상금이 먼저일까요?"],
    2: ["easy", "현금, 카드, 간편결제 중 무엇이 살아남아야 할까요?"],
    3: ["medium", "친구에게 돈을 빌려줘도 될까요?"],
    4: ["medium", "축의금, 얼마가 적당할까요?"],
    5: ["medium", "‘티끌 모아 태산’은 아직도 맞는 말일까요?"],
    6: ["hard", "내 집 마련은 아직도 젊은 세대에게 좋은 목표일까요?"],
    7: ["hard", "월급의 몇 퍼센트를 저축해야 할까요? 근거와 함께 말해 보세요."],
  }),
  ...deck("tech", {
    1: ["easy", "평생 앱 하나를 지워야 한다면 무엇을 지우겠어요?"],
    2: ["easy", "자율주행차를 탈 용기가 있나요?"],
    3: ["medium", "초등학생에게 스마트폰을 사 줘도 될까요?"],
    4: ["medium", "AI는 일을 더 재미있게 만들까요, 더 지루하게 만들까요?"],
    5: ["medium", "메신저 ‘읽씹’은 기술이 만든 새로운 무례일까요?"],
    6: ["hard", "알고리즘이 잘못된 결정을 내리면 누가 책임져야 할까요?"],
    7: ["hard", "10년 뒤에도 우리는 스마트폰을 들고 다닐까요?"],
  }),
  ...deck("wyr", {
    1: ["easy", "밸런스 게임: 평생 라면 못 먹기 vs 평생 치킨 못 먹기?"],
    2: [
      "easy",
      "밸런스 게임: 여름에 에어컨 없이 살기 vs 겨울에 난방 없이 살기?",
    ],
    3: ["medium", "밸런스 게임: 주 4일 하루 10시간 vs 주 6일 하루 5시간?"],
    4: [
      "medium",
      "밸런스 게임: 착하지만 일 못하는 팀장 vs 까칠하지만 일 잘하는 팀장?",
    ],
    5: [
      "medium",
      "밸런스 게임: 월급 두 배에 출퇴근 왕복 3시간 vs 지금 월급에 걸어서 10분?",
    ],
    6: [
      "hard",
      "밸런스 게임: 아무도 모르는 부자 vs 모두가 아는 평범한 월급쟁이?",
    ],
    7: ["hard", "밸런스 게임: 작은 팀의 에이스 vs 유명한 팀의 평범한 멤버?"],
  }),
  ...deck("hypo", {
    1: ["easy", "공휴일을 하나 새로 만들 수 있다면, 무엇을 기념하겠어요?"],
    2: [
      "easy",
      "하룻밤 사이에 기술 하나를 마스터할 수 있다면 무엇을 고르겠어요?",
    ],
    3: [
      "medium",
      "1년 동안 우리 동네를 맡게 된다면 가장 먼저 무엇을 바꾸겠어요?",
    ],
    4: ["medium", "모든 직업의 월급이 똑같다면 어떤 일을 하겠어요?"],
    5: [
      "medium",
      "10년 전의 나에게 딱 한 문장만 보낼 수 있다면 뭐라고 하겠어요?",
    ],
    6: [
      "hard",
      "아무도 거짓말을 할 수 없게 된다면, 세상은 더 좋아질까요 나빠질까요?",
    ],
    7: ["hard", "수능이 내일 사라진다면 무엇이 그 자리를 대신해야 할까요?"],
  }),
  ...deck("makan", {
    1: ["easy", "탕수육, 부먹 vs 찍먹? 한쪽을 변호해 보세요."],
    2: ["easy", "짜장면 vs 짬뽕, 영원한 고민에 결론을 내려 보세요."],
    3: ["easy", "붕어빵은 머리부터 먹어야 할까요, 꼬리부터 먹어야 할까요?"],
    4: ["medium", "치킨은 후라이드가 진리일까요, 양념이 진리일까요?"],
    5: ["medium", "민트초코는 음식일까요, 치약일까요?"],
    6: ["hard", "맛집 줄서기, 시간 낭비일까요 투자일까요?"],
    7: ["hard", "왜 한국인은 ‘밥은 먹었어?’로 안부를 물을까요?"],
  }),
  ...deck("story", {
    1: ["easy", "계획이 마지막 순간에 틀어졌던 이야기를 해 주세요."],
    2: ["easy", "가장 기억에 남는 명절 귀성길 이야기를 해 주세요."],
    3: ["medium", "처음으로 돈을 받고 일했던 날 이야기를 해 주세요."],
    4: ["medium", "전혀 준비가 안 됐다고 느꼈던 순간 이야기를 해 주세요."],
    5: ["medium", "길을 잃었다가 뜻밖의 발견을 한 이야기를 해 주세요."],
    6: [
      "hard",
      "아무도 듣고 싶어 하지 않는 소식을 전해야 했던 이야기를 해 주세요.",
    ],
    7: ["hard", "생각을 완전히 바꾸게 된 대화 이야기를 해 주세요."],
  }),
];

const curveballs: string[] = [
  "구체적인 예를 하나 들어 줄 수 있나요?",
  "그 의견에 대한 가장 강한 반론은 뭘까요?",
  "5년 전에도 똑같이 말했을까요?",
  "한 문장으로 요약하면 뭐예요?",
  "무엇이 있으면 생각이 바뀔까요?",
  "누가 반대할 것 같고, 왜 그럴까요?",
  "사람들이 꼭 기억했으면 하는 한 가지는 뭔가요?",
  "그건 어디서나 맞는 말일까요, 아니면 여기서만 그럴까요?",
  "반대하는 사람에게는 어떻게 설명하겠어요?",
  "그 주장에 들어맞지 않는 예는 없을까요?",
  "그 생각이 틀렸다면, 대가는 누가 치르나요?",
  "내일 아침 당장 무엇을 하겠어요?",
];

export const pack: LangPack = {
  lang,
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
