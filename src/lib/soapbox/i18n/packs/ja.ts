/**
 * 日本語 — Japanese. Polite but not stiff: です/ます for sentences, short
 * noun phrases for buttons. Not a word-for-word rendering of the English.
 *
 * The Random deck is written natively: きのこの山 vs たけのこの里, the family
 * group LINE and the five-minute meeting that lasts an hour. "ツッコむ"
 * prompts tease things, habits and trends, never people or groups.
 *
 * Japanese has no spaces between words, so the review lists below are matched
 * by substring (see `tallyUnspaced` and `hasCue` in analysis.ts). No filler or
 * hedge contains another entry of its own list, so nothing is counted twice:
 * "えー" also catches えーと and えーっと, which is why those aren't listed.
 */

import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack } from "../pack";

const lang = "ja" as const;

function spoken(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s}秒`;
  return `${s / 60}分`;
}

function short(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "なし";
  if (s < 60 || s % 60 !== 0) return `${s}秒`;
  return `${s / 60}分`;
}

const strings: Strings = {
  lang,
  modes: {
    random: "ランダム",
    interview: "面接",
    vocab: "語彙",
    research: "リサーチ",
    corporate: "ビジネス",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "練習モード",
    themeTo: (dark) =>
      dark ? "ライトテーマに切り替え" : "ダークテーマに切り替え",
    langLabel: "言語",
    lookTo: (toHouse) =>
      toHouse ? "猫の家スタイルに切り替える" : "クラシックスタイルに切り替える",
    lookShort: (toHouse) => (toHouse ? "猫の家" : "クラシック"),
  },
  duration: { spoken, short },
  filters: {
    legend: "絞り込み",
    timingLegend: "時間",
    topic: "トピック",
    track: "カテゴリ",
    level: "レベル",
    role: "職種",
    words: "単語",
    meeting: "会議",
    register: "ニュアンス",
    audience: "聞き手",
    structure: "構成",
    anything: "何でも",
    any: "すべて",
    auto: "おすすめ",
    difficulty: { easy: "やさしい", medium: "ふつう", hard: "むずかしい" },
    research: "リサーチ",
    think: "考える",
    speak: "話す",
    relaxed: {
      difficulty:
        "このレベルのお題はまだないので、すべてのレベルから出題します。",
      role: "このカテゴリにはその職種向けの質問がないので、すべての職種から出題します。",
      register:
        "このニュアンスの語はまだないので、すべてのニュアンスから出題します。",
    },
    englishCards: "これらのカードは今のところ英語です。",
  },
  options: {
    followUps: "追加質問",
    typeInstead: "入力で答える",
    voice: "音声",
    on: "オン",
    off: "オフ",
  },
  clock: {
    ready: "準備",
    research: "リサーチ",
    think: "考える",
    speak: "話す",
    followUp: "回答",
    paused: "一時停止中",
    spokeFor: "話した時間",
    of: (t) => `目標 ${t}`,
    over: (by) => `+${by} オーバー`,
    stoppedEarly: "途中で終了",
    finish: {
      short: "少し短め",
      "on-time": "時間ぴったり",
      over: "時間オーバー",
    },
  },
  lights: {
    none: "そのまま続けて",
    green: "緑：もう十分です",
    amber: "黄：まとめに入りましょう",
    red: "赤：時間です",
    ready: "準備",
    prep: "リサーチ時間",
    think: "考える時間",
    followUp: "追加質問",
    done: "終了",
  },
  actions: {
    spin: "回す",
    start: (ms) => `スタート：${spoken(ms)}考える`,
    startResearch: (ms) => `スタート：${spoken(ms)}リサーチ`,
    startSpeaking: "話しはじめる",
    spinAgain: "もう一回",
    readyToThink: "読み終わった",
    readyToSpeak: "準備OK、話します",
    pause: "一時停止",
    resume: "再開",
    stop: "停止",
    done: "完了",
    answered: "答えた",
    sameAgain: "同じお題でもう一度",
    nextRep: (label) => `次：${label}`,
    finishWorkout: "トレーニングを終える",
  },
  reel: {
    loading: "お題を読み込み中…",
    placeholder: "レバーを引くか、Space を押してください。",
    placeholderTouch: (spin) =>
      `レバーを引くか、「${spin}」をタップしてください。`,
    lever: "レバーを引いて新しいお題を出す",
  },
  custom: {
    plus: "自分のモードを作る",
    heading: "あなたのモード",
    intro:
      "口頭試験や理解度チェックなど、自分だけのお題セットを作って、リンクで共有できます。このブラウザに保存され、アップロードは一切ありません。",
    empty:
      "まだモードがありません。一から作るか、テンプレートから始めましょう。",
    create: "モードを作る",
    templates: "テンプレートから始める",
    templateNote:
      "よくある試験の形式に倣った練習用セットです。公式の教材ではありません。",
    importFile: "ファイルを読み込む",
    importFailed: "このファイルは Soapbox のモードではありません。",
    close: "閉じる",
    open: "開く",
    edit: "編集",
    share: "共有",
    remove: "削除",
    removeConfirm: (title) => `「${title}」をこのブラウザから削除しますか？`,
    topicCount: (n) => `お題${n}個`,
    newTitle: "新しいモード",
    editTitle: "モードを編集",
    title: "タイトル",
    titlePlaceholder: "例：中学3年 口頭試験",
    topics: "お題",
    topicsHint:
      "1行に1つのお題。行頭に「-」を付けると、上のお題の下にポイントとして追加されます。",
    topicsPlaceholder:
      "行ってみたい場所について話してください。\n- どこにあるか\n- なぜ行きたいか\nプログラミング初心者に再帰を説明してください。",
    followUps: "追加質問",
    followUpsHint: "任意。1行に1つ。スピーチの後に質問します。",
    ask: "スピーチのたびに質問する",
    framework: "提案する構成",
    noFramework: "なし",
    design: "デザイン",
    designs: { notebook: "ノート", stage: "ステージ", agenda: "アジェンダ" },
    designHints: {
      notebook: "罫線入りのページ。口頭試験に向いています。",
      stage: "回して話す、ランダムと同じ形式です。",
      agenda: "会議のアジェンダ。プレゼン向けです。",
    },
    topicLang: "お題の言語",
    save: "保存して開く",
    cancel: "キャンセル",
    needTopic: "お題を1つ以上追加してください。",
    shareHeading: (title) => `「${title}」を共有`,
    shareIntro:
      "このリンクを知っている人なら誰でも、このモードを開けます。お題はリンクそのものに含まれているので、こちらのサーバーに届くことはありません。",
    copyLink: "リンクをコピー",
    copied: "リンクをコピーしました。",
    download: "ファイルをダウンロード",
    qr: "教室用の QR コード",
    qrTooLong:
      "お題が多すぎて QR コードにできません。リンクかファイルで共有してください。",
    editNote:
      "モードを編集すると新しいリンクになります。古いリンクでは以前のお題のままです。",
    sharedBanner:
      "誰かが共有したモードです。お題を書いたのはその人で、joeee.dev ではありません。",
    saveShared: "自分のモードに保存",
    savedShared: "あなたのモードに保存しました。",
    tab: (title) => `あなたのモード：${title}`,
  },
  focus: {
    notes: "メモ",
    notesHint: "任意：話したいポイントを書き留めましょう。",
    region: "練習中",
    voiceStart: "話し始めると、タイマーがスピーチに切り替わります。",
  },
  setup: {
    settings: "設定",
    on: (n) => (n === 0 ? "すべてオフ" : `${n}個オン`),
    adjust: "調整",
    done: "完了",
    during: "練習中",
    capture: "録音と文字起こし",
  },
  steps: {
    label: "遊び方",
    spin: "お題を回す",
    think: (ms) => `${spoken(ms)}考える`,
    noThink: "すぐに話す",
    speak: (ms) => `${spoken(ms)}話す`,
  },
  notes: {
    lever: "レバーを引く",
    ribbon: "リボンを引く",
    agenda: "引いて次の議題へ",
  },
  agenda: {
    title: "アジェンダ",
    length: "所要時間",
    attending: "出席者",
    you: "あなた",
    topic: "議題",
    structure: "構成",
    time: "時間",
  },
  detail: {
    jargon: "ビジネス用語",
    move: "会議の一手",
    means: "意味",
    plain: "かみくだくと",
    sayWhen: "使う場面",
    dontWhen: "避ける場面",
    travels: "よく一緒に使う語",
    firm: "きっぱり",
    neutral: "ふつう",
    soft: "やわらかく",
    mistake: "よくある間違い",
    useWord: (w, t) =>
      `「${w}」を${t}以内で自然に使ってください。エピソードでも意見でも構いません。`,
    useTerm: (t) => `「${t}」を使ってください。`,
    pitchTask: (t) =>
      `${t}で売り込んでください。提案を先に言い、最後に必要なことを伝えましょう。`,
    hotseatTask: (t) =>
      `${t}、この立場を守ってください。途中で割り込まれます。答えたら、自分の主張に戻りましょう。`,
    smalltalkTask: (t) =>
      `答えて、相手が拾える話題を一つ足し、質問を一つ返しましょう。${t}くらいで。`,
    speakingTo: (who, lens) => `相手は${who}：${lens}。`,
    pronounce: (w) => `「${w}」の発音を聞く`,
  },
  followUp: {
    heading: "追加質問",
    of: (i, n) => `追加質問 ${i}/${n}`,
    interruption: "割り込み",
    answerIn: (t) => `${t}で答えてください。`,
    backToPoint: "答えたら、自分の主張に戻りましょう。",
  },
  pitch: {
    ownToggle: "自分のアイデアを売り込む",
    ownLabel: "あなたのアイデアを一文で",
    ownHint: "このページの中だけで使います。保存も送信もされません。",
    ownUse: "これで売り込む",
    ownClear: "お題に戻る",
    ownTag: "あなたのアイデア",
    outline: "骨子",
    outlineHint: "考えながら、各欄に数語ずつ。書かなくても大丈夫です。",
  },
  research: {
    heading: "リサーチメモ",
    hint: "入力した内容はこの端末に自動で保存されます。",
    claim: "主張",
    support: (n) => `根拠${n}`,
    counter: "最も強い反論",
    close: "締め",
    cues: "キーワードカード",
    cuesHint: "キーワードは5つまで。話している間、画面に残るのはこれだけです。",
    cueCard: "あなたのキーワードカード",
    cueAdd: "追加",
    cueRemove: (c) => `「${c}」を削除`,
    noCues: "キーワードがまだありません。話す前にいくつか追加しましょう。",
    saved: "保存済み",
  },
  silent: {
    label: "あなたの答え",
    hint: "話すつもりで入力してください。",
    wrote: (n) => `${n}語書きました`,
  },
  workouts: {
    open: "トレーニング",
    close: "トレーニングを閉じる",
    heading: "トレーニング",
    intro: "本番前の10分間に、数回続けて練習しましょう。",
    start: "スタート",
    reps: (n) => `${n}回`,
    progress: (title, step, total) => `${title}：${step}/${total}回目`,
    quit: "トレーニングをやめる",
    done: (title) => `${title}、完了です。`,
  },
  voice: {
    record: "録音",
    transcript: "リアルタイム文字起こし",
    buzzer: "フィラーカウンター",
    recordHint: "音声はこの端末から出ません。アップロードは一切ありません。",
    transcriptHint:
      "リアルタイム文字起こしは、ブラウザの音声認識サービスを使います。Chrome では音声が Google で処理されます。",
    transcriptUnsupported:
      "このブラウザは音声認識に対応していないため、話す速さとフィラーは表示されません。録音中なら間（ま）は計測できます。",
    recordUnsupported: "このブラウザではここで録音できません。",
    micDenied:
      "マイクがブロックされています。アドレスバーから許可すると録音できます。",
    micUnavailable: "マイクが見つかりません。",
    transcriptDenied:
      "音声認識がブロックされたため、この回の文字起こしはありません。",
    network:
      "音声サービスに接続できませんでした。文字起こしが不完全かもしれません。",
    level: "入力レベル",
    fillersLive: (n) => `ここまでのフィラー：${n}回`,
  },
  review: {
    heading: "ふり返り",
    heuristic:
      "数えるだけで、評価はしません。「〜ようです」とあるものは、言葉からの推測です。",
    firstWord: "第一声まで",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "すばやい出だし"
        : ms <= 6_000
          ? "落ち着いた出だし"
          : "出だしが遅め：完璧でなくていいので、まず一文目を",
    pauses: "間（ま）",
    pausesNote: (n, longest) => `1秒以上が${n}回、最長${longest}`,
    noPauses: "1秒以上の間はなし",
    pace: "話す速さ",
    wpm: (n) => `1分あたり${n}語`,
    paceNote: {
      slow: "ゆっくりめ",
      steady: "会話くらいの速さ",
      fast: "速め：要点のあとで一拍おいてみましょう",
    },
    fillers: "フィラー",
    fillersNone: "なし",
    fillersMs:
      "よく使った言葉（マレー語では欠点ではありません。気づくためのものです）",
    hedges: "ぼかし表現",
    point: "結論から",
    pointYes: "早い段階で要点を言えたようです。",
    pointNo: "要点が後半になったようです。最初に言ってみましょう。",
    ask: "依頼",
    askYes: "最後にはっきりした依頼で締めたようです。",
    askNo: "最後にはっきりした依頼がなかったようです。",
    questionBack: "質問を返す",
    questionYes: "会話を相手に返せたようです。",
    questionNo: "質問を返さなかったようです。",
    term: "目標の語",
    termUsed: (term, where) => `「${term}」を${where}使いました。`,
    termMissed: (term) => `「${term}」は出てきませんでした。`,
    where: { early: "序盤で", middle: "中盤で", late: "終盤で" },
    jargon: "ビジネス用語",
    jargonNote: (n, perMin) => `流行りの言葉が${n}回、1分あたり${perMin}回`,
    jargonWarn: "多めです。次は一つを普通の言葉で言ってみましょう。",
    transcript: "文字起こし",
    typed: "入力した内容",
    playback: "あなたの録音",
    download: "ダウンロード",
    nothing:
      "録音かリアルタイム文字起こしをオンにすると、話す速さ・間・フィラーがここに表示されます。",
  },
  progress: {
    open: "記録",
    close: "記録を閉じる",
    heading: "記録",
    intro: (n) => `これまで${n}回。この記録はこの端末にだけ残ります。`,
    empty: "1回終えると、ここに記録されます。",
    firstWord: "第一声まで",
    pace: "話す速さ",
    fillers: "1分あたりのフィラー",
    onTime: "時間内に終了",
    latest: "最新",
    usual: "いつも",
    lowerBetter: "低いほど良好です。",
    band: "網かけの帯が落ち着いた速さです。",
    needsRecord: "記録するには録音をオンにしてください。",
    needsTranscript: "記録するにはリアルタイム文字起こしをオンにしてください。",
    onTimeNote: (n, total) => `直近${total}回のうち${n}回が時間内。`,
    finish: { short: "短め", "on-time": "時間内", over: "オーバー" },
    trail: (label, values) => `${label}（古い順）：${values}`,
    clear: "データを消去",
    clearWarn:
      "この端末の記録、連続記録、リサーチメモ、設定を消去します。元に戻すことはできません。",
    clearYes: "はい、消去します",
    clearNo: "やめておく",
    cleared:
      "消去しました。この端末から記録・連続記録・メモが消え、設定は初期状態に戻りました。",
    measure: "項目",
    lastReps: "直近20回",
  },
  daily: {
    open: "デイリー Soapbox",
    strip: (day) => `デイリー Soapbox、${day}。今日は全員が同じお題です。`,
    streak: (n) => `${n}日連続`,
    best: (n) => `最高${n}日`,
    days: (n) => `${n}日連続`,
    doneToday: "今日は完了",
    notYet: "今日はまだです",
    leave: "デイリーをやめる",
  },
  receipt: {
    save: "カードを保存",
    making: "カードを作成中…",
    saved: "カードを保存しました。",
    shared: "カードを共有しました。",
    failed: "このブラウザではカードを作成できませんでした。",
    kicker: (stamp) => `練習カード · ${stamp}`,
    dailyKicker: (day) => `デイリー Soapbox · ${day}`,
    spoke: "話した時間",
    of: (spoke, target) => `${spoke} / ${target}`,
    finish: "結果",
    firstWord: "第一声まで",
    pace: "話す速さ",
    fillers: "フィラー",
    streak: "連続",
    yourTurn: "同じお題で、次はあなたの番：",
    tagline: "とっさに話せる力を",
    fileName: "soapbox-カード",
  },
  coach: {
    open: "コーチ",
    close: "コーチ設定を閉じる",
    heading: "コーチ",
    lead: "自分専用のスピーチコーチを持ちましょう。",
    what: "1回話し終えると、コーチが話した内容を読んで、文法の直し、フィラーやぼかし表現で損をしているところ、冒頭から締めまでのバランス、そして次に試せるもっと締まった言い方を返してくれます。",
    stepsLabel: "使い方",
    steps: [
      "プロバイダーを選び、そこで取得した API キーを貼り付けます。",
      "リアルタイム文字起こしをオンにして1回話すか、入力で答えます。",
      "ふり返りの下にある「コーチに聞く」を押します。",
    ],
    privacy:
      "あなた自身のキーで動き、このブラウザからプロバイダーへ直接つながります。joeee.dev がキーや話した内容を見ることはなく、音声が端末から出ることもありません。",
    provider: "プロバイダー",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "API キー",
    keyPlaceholder: "キーを貼り付け",
    keyHeld: (remembered) =>
      remembered
        ? "この端末にキーが保存されています。"
        : "キーはこの訪問中だけ保持されます。",
    getKey: "キーを取得",
    safeKey: {
      gemini: "おすすめ：Generative Language API と joeee.dev に制限したキー。",
      anthropic: "おすすめ：利用上限を設定したワークスペースのキー。",
      openai: "おすすめ：予算を設定したプロジェクトキー。",
    },
    remember: "この端末に保存する",
    rememberWarn:
      "このブラウザを使える人なら誰でも読み取れます。利用上限つきのキーを使ってください。",
    check: "キーを確認",
    checking: "確認中…",
    ready: (n) => `キーは有効です。${n}個のモデルから選べます。`,
    forget: "キーを削除",
    forgotten: "キーを削除しました。",
    model: "モデル",
    chooseModel: "モデルを選ぶ",
    customModel: "またはモデル ID を入力",
    suggested: "おすすめ",
    cheap: "安め",
    claudeCost:
      "1回あたりの目安は Opus 5 で $0.02〜0.03、Sonnet 5 で $0.01、Haiku 4.5 で $0.005。料金はあなたのキーに請求されます。",
    pricing: "料金",
    errors: {
      "bad-key":
        "そのキーは受け付けられませんでした。確認してもう一度お試しください。",
      "no-access": "キーは有効ですが、使える適切なモデルがありません。",
      model: "このキーではそのモデルを使えません。別のモデルを選んでください。",
      "rate-limit":
        "プロバイダーがこのキーの利用を制限しています。1分ほど待ってから再試行してください。",
      credit: "このキーのアカウントはクレジットが不足しています。",
      network:
        "このブラウザからプロバイダーに接続できませんでした。接続状況やブロッカーを確認してください。",
      timeout: "プロバイダーの応答が30秒を超えました。もう一度お試しください。",
      refused: "モデルがこの内容への回答を控えました。",
      shape: "コーチの返答が読み取れない形式でした。",
      unknown: "プロバイダーで問題が発生しました。もう一度お試しください。",
    },
    ask: "コーチに聞く",
    asking: "コーチが読んでいます…",
    retry: "もう一度",
    settings: "コーチ設定",
    needsWords:
      "コーチには話した内容が必要です。リアルタイム文字起こしをオンにするか、入力で答えてください。",
    needsKey: "コーチに聞くには、コーチ設定でキーを追加してください。",
    sends: (provider) =>
      `音声ではなく、話した内容の文字だけを ${provider} に送ります。`,
    capped: "送信されるのは最初の1,500語までです。",
    structure: "フレームワーク",
    present: "あり",
    missing: "なし",
    pointFirst: "結論から",
    theAsk: "依頼",
    terms: "目標の語",
    natural: "自然",
    forced: "不自然",
    strengths: "よかった点",
    fixes: "次の回では",
    tighter: "もっと締まった言い方",
    curveball: "聞かれそうな追加質問",
    from: (model) =>
      `${model} より。AI のコーチングは間違うこともあります。最後はあなたの判断で。`,
    askHint:
      "文法の直し、フィラーと自信についてのヒント、話の配分、もっと締まった言い方。",
    grammar: "文法",
    grammarNone: "直すべき文法の誤りはありません。",
    before: "修正前",
    after: "修正後",
    fillerRate: "フィラーの頻度",
    flagged: (n) => `${n}件を指摘`,
    fillersNone: "指摘されたフィラーはありません。",
    confidence: "自信",
    hedgeCount: (n) => `ぼかし表現${n}回`,
    hedgesNone: "ぼかし表現はありません。要点がしっかり伝わりました。",
    speechStructure: "話の構成",
    parts: { open: "冒頭", body: "本論", close: "締め" },
  },
  footer: {
    copy: "このお題のリンクをコピー",
    copied: "リンクをコピーしました",
    keys: "ショートカット",
    keySpin: "回す",
    keyEnter: "スタート、次へ進む",
    keyEsc: "この回を止める",
    keyHelp: "この一覧を表示／非表示",
    intro: "紹介を見る",
  },
  say: {
    newPrompt: (t) => `新しいお題：${t}`,
    research: (t) => `リサーチ時間：${t}。`,
    think: (t) => `${t}考えてください。`,
    speak: (t) => `話してください。持ち時間は${t}です。`,
    followUp: (q) => `追加質問：${q}`,
    time: "時間です。",
    done: (t) => `終了。${t}話しました。`,
    copied: "リンクをコピーしました。",
    copyFailed: "コピーできませんでした。リンクはアドレスバーにあります。",
  },
};

const labels: LangPack["labels"] = {
  categories: {
    "random.general": "一般",
    "random.hot": "ホットな意見",
    "random.worst": "最悪の意見を擁護",
    "random.eli5": "5歳児にもわかるように",
    "random.roast": "人気のものにツッコむ",
    "random.pitch": "1分ピッチ",
    "random.money": "お金",
    "random.tech": "テクノロジー",
    "random.wyr": "究極の二択",
    "random.hypo": "もしも",
    "random.makan": "食べ物論争",
    "random.story": "エピソードトーク",
    "interview.about": "自己紹介",
    "interview.behavioural": "経験を問う質問",
    "interview.motivation": "志望動機",
    "interview.conflict": "対立",
    "interview.failure": "失敗",
    "interview.leadership": "リーダーシップ",
    "interview.product": "プロダクトセンス",
    "interview.case": "ケース・推定",
    "interview.technical": "仕事を説明する",
    "interview.closing": "逆質問",
    "research.society": "社会",
    "research.tech": "テクノロジー",
    "research.economy": "経済",
    "research.environment": "環境",
    "research.health": "健康",
    "research.education": "教育",
  },
  vocabLevels: {
    everyday: "日常のレベルアップ",
    professional: "ビジネス",
    advanced: "上級",
    idiom: "イディオム",
  },
  drills: {
    jargon: "ビジネス用語ドリル",
    moves: "会議の一手",
    pitch: "売り込み",
    hotseat: "質問攻め",
    smalltalk: "雑談",
  },
  registers: {
    workhorse: { label: "定番", note: "中立で便利。気兼ねなく使えます。" },
    handy: { label: "便利", note: "ほどほどなら問題ありません。" },
    buzzword: { label: "流行語", note: "わかればOK。使うのはたまに。" },
    cringe: { label: "寒い", note: "意味は知っておく。口には出さない。" },
  },
  roles: {
    general: "すべての職種",
    engineering: "エンジニアリング",
    data: "データ・AI",
    product: "プロダクト",
    ops: "オペレーション・物流",
    sales: "営業・事業開発",
  },
  audiences: {
    manager: {
      label: "上司",
      lens: "なぜ今なのか、チームの負担はどれくらいか",
    },
    cfo: { label: "CFO", lens: "コスト、回収期間、リスク" },
    engineers: { label: "エンジニア", lens: "どう動くのか、誰が保守するのか" },
    client: { label: "顧客", lens: "相手にとって何が変わるのか" },
    ceo: { label: "CEO（30秒）", lens: "一文で：なぜ気にかけるべきか" },
  },
  frameworks: {
    prep: {
      title: "要点・理由・具体例・要点",
      bestFor: "意見や手短な回答",
      beats: {
        point: { label: "要点", cue: "答えを一文で言う。" },
        reason: { label: "理由", cue: "主な理由を述べる。" },
        example: { label: "具体例", cue: "例を一つ挙げて具体的に。" },
        "point-again": { label: "要点", cue: "締めに要点をくり返す。" },
      },
    },
    star: {
      title: "状況・課題・行動・結果",
      bestFor: "経験を問う面接の質問やエピソード",
      beats: {
        situation: { label: "状況", cue: "背景を手短に。" },
        task: { label: "課題", cue: "自分が解決すべきことは？" },
        action: {
          label: "行動",
          cue: "自分がしたこと。「私たち」ではなく「私」で。",
        },
        result: { label: "結果", cue: "結果を。数字があれば数字で。" },
      },
    },
    ppf: {
      title: "過去・現在・未来",
      bestFor: "自己紹介や、時間を追った変化",
      beats: {
        past: { label: "過去", cue: "出発点と、自分を形づくったもの。" },
        present: { label: "現在", cue: "今していることと、得意なこと。" },
        future: { label: "未来", cue: "これからの方向と、なぜここなのか。" },
      },
    },
    mece: {
      title: "漏れなく、ダブりなく",
      bestFor: "ケース問題、推定、込み入った問題",
      beats: {
        frame: { label: "前提", cue: "問いと進め方を言い直す。" },
        buckets: { label: "分類", cue: "重ならない2〜4つに分ける。" },
        walk: { label: "順に説明", cue: "一つずつ取り上げる。" },
        answer: { label: "答え", cue: "一つの答えにまとめる。" },
      },
    },
    bluf: {
      title: "結論を先に",
      bestFor: "上層部への報告や忙しい会議",
      beats: {
        "bottom-line": { label: "結論", cue: "決定事項や要点を最初に。" },
        why: { label: "理由", cue: "理由は二つか三つまで。" },
        ask: { label: "依頼", cue: "相手に何を、いつまでにしてほしいか。" },
      },
    },
    scqa: {
      title: "状況・複雑化・問い・答え",
      bestFor: "背景説明が必要なアイデアの提案",
      beats: {
        situation: { label: "状況", cue: "誰もがすでに同意していること。" },
        complication: {
          label: "複雑化",
          cue: "何が変わったか、何がうまくいっていないか。",
        },
        question: { label: "問い", cue: "そこから生まれる問い。" },
        answer: {
          label: "答え",
          cue: "あなたのアイデアと、それが答えになる理由。",
        },
      },
    },
    por: {
      title: "問題・選択肢・提案",
      bestFor: "提案や意思決定のお願い",
      beats: {
        problem: { label: "問題", cue: "問題と、そのコスト。" },
        options: { label: "選択肢", cue: "二つか三つの選択肢を公平に比べる。" },
        recommendation: {
          label: "提案",
          cue: "どれを、なぜ選ぶか、何が必要か。",
        },
      },
    },
    pyramid: {
      title: "答えを先に、根拠をまとめて",
      bestFor: "証拠に基づく主張",
      beats: {
        answer: { label: "答え", cue: "結論を一文で。" },
        supports: { label: "三つの根拠", cue: "最初に三つの理由を挙げる。" },
        evidence: { label: "証拠", cue: "それぞれを事実か例で裏づける。" },
      },
    },
    wsn: {
      title: "何が・だから何・次にどうする",
      bestFor: "ニュース、データ、ふり返り",
      beats: {
        what: { label: "何が", cue: "事実をそのまま。" },
        "so-what": { label: "だから何", cue: "この聞き手にとってなぜ大事か。" },
        "now-what": { label: "次にどうする", cue: "次の一歩。" },
      },
    },
    tennis: {
      title: "答える、ひと言足す、打ち返す",
      bestFor: "雑談",
      beats: {
        answer: { label: "答える", cue: "質問に答える。" },
        detail: { label: "ひと言足す", cue: "相手が拾える話題を一つ足す。" },
        question: { label: "打ち返す", cue: "最後に相手へ質問を。" },
      },
    },
  },
  workouts: {
    standup: {
      title: "朝会前のウォームアップ",
      blurb:
        "雑談、ビジネス用語を使った進捗報告、そして上手な「わかりません」の言い方。",
      steps: ["雑談", "ビジネス用語でひと言", "「わかりません」と言う"],
    },
    "pitch-prep": {
      title: "ピッチ準備",
      blurb: "要点から入り、CFO に売り込み、質問攻めでも立場を守る。",
      steps: ["要点から入る", "CFO に売り込む", "質問攻め"],
    },
    "tough-room": {
      title: "手ごわい会議",
      blurb:
        "上手に反対し、範囲の追加を押し返し、悪い知らせをごまかさずに伝える。",
      steps: ["上手に反対する", "範囲の追加を押し返す", "悪い知らせを伝える"],
    },
    "interview-morning": {
      title: "面接の朝",
      blurb: "自己紹介、経験のエピソードを一つ、そして最後の逆質問。",
      steps: ["自己紹介", "経験のエピソード", "逆質問"],
    },
    "table-topics": {
      title: "テーブルトピックス",
      blurb: "ランダムなお題を三つ、各90秒。スピーチクラブの定番の形式です。",
      steps: ["お題1", "お題2", "お題3"],
    },
    accordion: {
      title: "アコーディオン",
      blurb:
        "同じお題を三回：2分、1分、15秒。本当に言いたいことが見えてきます。",
      steps: ["2分", "1分", "15秒"],
    },
  },
};

const analysis: LangPack["analysis"] = {
  fillers: [
    "えー",
    "えっと",
    "ええと",
    "あのー",
    "そのー",
    "うーん",
    "まあ",
    "なんか",
    "なんていうか",
    "なんだろう",
  ],
  hedges: [
    "と思います",
    "と思う",
    "たぶん",
    "多分",
    "かもしれない",
    "かもしれません",
    "気がする",
    "気がします",
    "おそらく",
    "一応",
  ],
  pointCues: [
    "結論から言うと",
    "結論から言えば",
    "結論としては",
    "私の考えは",
    "私の意見は",
    "提案したいのは",
    "提案します",
    "一言で言うと",
    "要するに",
    "私は賛成",
    "私は反対",
    "すべきです",
    "私なら",
  ],
  askCues: [
    "お願いします",
    "お願いしたい",
    "ご承認",
    "承認",
    "ご検討",
    "ご判断",
    "決めていただき",
    "いただけますか",
    "いただけませんか",
    "必要なのは",
    "ご協力",
    "してほしい",
  ],
  questionBack: [
    "あなたは",
    "そちらは",
    "いかがですか",
    "どうですか",
    "どう思いますか",
    "どうでしたか",
    "ありますか",
    "好きですか",
    "どう思う",
  ],
};

type Row = readonly [Difficulty, string];

function deck(category: string, rows: readonly Row[]): Prompt[] {
  return rows.map(
    ([difficulty, text], i): Prompt => ({
      kind: "prompt",
      id: `${lang}.rnd.${category}.${String(i + 1).padStart(3, "0")}`,
      lang,
      mode: "random",
      category,
      difficulty,
      text,
    }),
  );
}

const topics: readonly Prompt[] = [
  ...deck("general", [
    ["easy", "学校の外で学んだ、一番役に立ったことは何ですか？"],
    ["easy", "朝型と夜型、どちらの生き方がいいと思いますか？"],
    ["medium", "「ここが自分の居場所だ」と感じるのは、どんな場所ですか？"],
    ["medium", "年賀状の文化は、これからも続けるべきですか？"],
    ["medium", "職場でイヤホンをつけて仕事をするのは失礼ですか？"],
    ["hard", "忙しいのは成功の証ですか、それとも段取りが悪いだけですか？"],
    ["hard", "人は意図で評価すべきですか、それとも結果で評価すべきですか？"],
  ]),
  ...deck("hot", [
    ["easy", "会議はすべて25分以内にするべきだ。"],
    ["easy", "1分を超える音声メッセージは禁止にするべきだ。"],
    ["medium", "ネットのレビューの星の数は、ほとんど当てにならない。"],
    ["medium", "「とりあえず飲み会」はもう時代遅れだ。"],
    ["medium", "職場のハンコは、もう完全になくしていい。"],
    ["hard", "仕事ができることより、仕事を説明できることの方が大事だ。"],
    ["hard", "選択肢が多いほど、人は幸せでなくなる。"],
  ]),
  ...deck("worst", [
    [
      "easy",
      "この意見を擁護してください：靴下にサンダルこそ最高のおしゃれだ。",
    ],
    [
      "easy",
      "この意見を擁護してください：スヌーズボタンは今世紀最大の発明だ。",
    ],
    [
      "medium",
      "この意見を擁護してください：メールはすべて「全員に返信」で送るべきだ。",
    ],
    [
      "medium",
      "この意見を擁護してください：有給休暇は一日も取らないほうがいい。",
    ],
    ["medium", "この意見を擁護してください：スライドは文字が多いほどいい。"],
    [
      "hard",
      "この意見を擁護してください：議題のない会議こそ一番クリエイティブだ。",
    ],
    [
      "hard",
      "この意見を擁護してください：会議で一番声が大きい人がすべてを決めるべきだ。",
    ],
  ]),
  ...deck("eli5", [
    [
      "easy",
      "5歳の子に説明してください：インターネットはどうやってスマホに届くの？",
    ],
    ["easy", "5歳の子に説明してください：どうして人は寝なきゃいけないの？"],
    ["medium", "5歳の子に説明してください：どうして物の値段は上がっていくの？"],
    [
      "medium",
      "5歳の子に説明してください：宅配便はどうやってお店から家まで届くの？",
    ],
    [
      "medium",
      "5歳の子に説明してください：電子マネーで払うと、お金はどこへ行くの？",
    ],
    ["hard", "5歳の子に説明してください：AIとは何で、何ではないのか。"],
    [
      "hard",
      "5歳の子に説明してください：「クラウド」とは何で、写真は本当はどこにあるのか。",
    ],
  ]),
  ...deck("roast", [
    ["easy", "家族のグループLINEにツッコんでください。"],
    ["easy", "セルフレジにツッコんでください。"],
    [
      "medium",
      "「5分だけいい？」で始まる1時間の打ち合わせにツッコんでください。",
    ],
    ["medium", "サブスクの解約ページにツッコんでください。"],
    ["medium", "「意識高い系」のSNS投稿にツッコんでください。"],
    ["hard", "毎年の人事評価面談にツッコんでください。"],
    ["hard", "「誰もが副業をするべき」という風潮にツッコんでください。"],
  ]),
  ...deck("pitch", [
    [
      "easy",
      "どこでも一番短い行列を見つけてくれるアプリを売り込んでください。",
    ],
    ["easy", "新しいアイスの味を考えて、なぜ売れるのかを売り込んでください。"],
    ["medium", "置き忘れのビニール傘をなくす商品を売り込んでください。"],
    [
      "medium",
      "満員電車の通勤を少しでも快適にするサービスを売り込んでください。",
    ],
    ["medium", "天気でメニューが変わるカフェを売り込んでください。"],
    [
      "hard",
      "会議を短くするサービスを、料金の取り方も含めて売り込んでください。",
    ],
    [
      "hard",
      "商店街の小さなお店が大手ネット通販と戦えるビジネスを売り込んでください。",
    ],
  ]),
  ...deck("money", [
    ["easy", "旅行資金と緊急用の貯金、先に貯めるならどっち？"],
    ["easy", "今までで「買ってよかった」ナンバーワンは何ですか？"],
    ["medium", "友だちにお金を貸すのはありですか？"],
    ["medium", "現金とキャッシュレス、これから勝つのはどちらですか？"],
    ["medium", "20代で家を買うのは、今でもいい目標ですか？"],
    ["hard", "給料は高いけれど好きになれない仕事、続ける価値はありますか？"],
    ["hard", "夫婦のお金は別々に管理すべき？それとも一緒にすべき？"],
  ]),
  ...deck("tech", [
    ["easy", "スマホのアプリを一つだけ消すなら、どれにしますか？"],
    ["easy", "紙の本と電子書籍、どちらが好きですか？"],
    ["medium", "子どもにスマホを持たせるのは何歳からがいいですか？"],
    ["medium", "AIは仕事を面白くしますか、それとも退屈にしますか？"],
    ["medium", "友だちとの食事中にスマホを見るのは失礼ですか？"],
    ["hard", "アルゴリズムが間違った判断をしたら、責任は誰にありますか？"],
    ["hard", "5秒で検索できることを、まだ覚える必要はありますか？"],
  ]),
  ...deck("wyr", [
    [
      "easy",
      "一生エレベーターに乗れないのと、一生階段を使えないの、どっちがいい？",
    ],
    [
      "easy",
      "一生ラーメンを食べられないのと、一生お寿司を食べられないの、どっちがいい？",
    ],
    ["medium", "小さなチームのエースと、有名企業の平社員、どっちがいい？"],
    [
      "medium",
      "いい上司とつまらない仕事、嫌な上司とワクワクする仕事、どっちを選ぶ？",
    ],
    [
      "medium",
      "知らない人1000人の前と、知り合い10人の前、スピーチするならどっち？",
    ],
    ["hard", "お金持ちだけど無名と、有名だけど収入は普通、どっちがいい？"],
    [
      "hard",
      "最高だった一年をもう一度やり直すのと、最悪だった一年を飛ばすの、どっちがいい？",
    ],
  ]),
  ...deck("hypo", [
    ["easy", "祝日を一つ増やせるなら、何を祝う日にしますか？"],
    ["easy", "一晩で一つだけスキルを身につけられるなら、何を選びますか？"],
    ["medium", "どの仕事も給料が同じだったら、何の仕事をしますか？"],
    ["medium", "明日目が覚めたら自分の上司になっていたら、まず何をしますか？"],
    [
      "medium",
      "スマホにアプリを三つしか入れられないとしたら、どれを残しますか？",
    ],
    [
      "hard",
      "もし誰も嘘をつけなくなったら、世界は良くなりますか、悪くなりますか？",
    ],
    [
      "hard",
      "機械があなたの仕事を完璧にこなせるようになったら、代わりに何をしたいですか？",
    ],
  ]),
  ...deck("makan", [
    [
      "easy",
      "きのこの山とたけのこの里、どっち派？その理由を熱く語ってください。",
    ],
    ["easy", "目玉焼きには醤油？ソース？それとも塩？"],
    ["easy", "唐揚げにレモン、断りなくかけてもいい？"],
    ["medium", "カレーは本当に二日目のほうがおいしいのか？"],
    ["medium", "おでんの最強の具を一つ選んで、推してください。"],
    ["hard", "行列のできるラーメン店に2時間並ぶ価値はある？"],
    ["hard", "すき焼きは関東風か関西風か、決着をつけてください。"],
  ]),
  ...deck("story", [
    ["easy", "計画が直前に全部だめになったときの話をしてください。"],
    ["easy", "完全に道に迷ったときの話をしてください。"],
    ["easy", "今までで一番忘れられない食事の話をしてください。"],
    ["medium", "知らない人に助けてもらったときの話をしてください。"],
    ["medium", "初めて働いてお金をもらったときの話をしてください。"],
    ["hard", "失敗したけれど、後で役に立った経験を話してください。"],
    [
      "hard",
      "誰も聞きたくない知らせを伝えなければならなかったときの話をしてください。",
    ],
  ]),
];

const curveballs: readonly string[] = [
  "具体的な例を一つ挙げてもらえますか？",
  "あなたの意見に対する一番強い反論は何ですか？",
  "5年前のあなたでも、同じことを言いましたか？",
  "一言でまとめると、どうなりますか？",
  "どうなったら考えが変わりますか？",
  "反対しそうなのは誰ですか？それはなぜですか？",
  "聞いた人に一つだけ覚えておいてほしいことは何ですか？",
  "それはどこでも当てはまりますか？それともここだけですか？",
  "反対意見の人には、どう説明しますか？",
  "あなたの主張に当てはまらない例はありますか？",
  "もし間違っていたら、誰が困りますか？",
  "明日の朝、まず何をしますか？",
];

export const pack: LangPack = {
  lang,
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
