/**
 * Português do Brasil. "Você" throughout, the way Brazilian apps talk:
 * direct, friendly and short. Topics are written for Brazilians (Pix,
 * parcelamento, churrasco, boteco), not translated from the English deck.
 */

import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack } from "../pack";

const lang = "pt" as const;

function spoken(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} segundo${s === 1 ? "" : "s"}`;
  const m = s / 60;
  return `${m} minuto${m === 1 ? "" : "s"}`;
}

function short(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "nenhum";
  if (s < 60 || s % 60 !== 0) return `${s} s`;
  return `${s / 60} min`;
}

const plural = (n: number, one: string, many: string): string =>
  n === 1 ? one : many;

const strings: Strings = {
  lang,
  modes: {
    random: "Aleatório",
    interview: "Entrevista",
    vocab: "Vocabulário",
    research: "Pesquisa",
    corporate: "Corporativo",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Modo de prática",
    themeTo: (dark) => `Mudar para o tema ${dark ? "claro" : "escuro"}`,
    langLabel: "Idioma",
    lookTo: (toHouse) =>
      toHouse ? "Mudar para o visual casa do gato" : "Mudar para o visual clássico",
    lookShort: (toHouse) => (toHouse ? "casa do gato" : "visual clássico"),
  },
  duration: { spoken, short },
  filters: {
    legend: "Filtros",
    timingLegend: "Tempo",
    topic: "Tema",
    track: "Categoria",
    level: "Nível",
    role: "Cargo",
    words: "Palavras",
    meeting: "Reunião",
    register: "Registro",
    audience: "Público",
    structure: "Estrutura",
    anything: "Qualquer coisa",
    any: "Qualquer",
    auto: "Sugerido",
    difficulty: { easy: "Fácil", medium: "Médio", hard: "Difícil" },
    research: "Pesquisar",
    think: "Pensar",
    speak: "Falar",
    relaxed: {
      difficulty:
        "Ainda não tem nada nesse nível aqui, então todos os níveis entram na roda.",
      role: "Não há perguntas para esse cargo nesta categoria, então todos os cargos entram na roda.",
      register:
        "Ainda não tem nada nesse registro, então todos os registros entram na roda.",
    },
    englishCards: "Por enquanto, estes cartões estão em inglês.",
  },
  options: {
    followUps: "Perguntas extras",
    typeInstead: "Digitar em vez de falar",
    voice: "Voz",
    on: "ligado",
    off: "desligado",
  },
  clock: {
    ready: "Pronto",
    research: "Pesquisar",
    think: "Pensar",
    speak: "Falar",
    followUp: "Responda",
    paused: "Pausado",
    spokeFor: "Você falou por",
    of: (t) => `de ${t}`,
    over: (by) => `+${by} além`,
    stoppedEarly: "parou antes",
    finish: {
      short: "um pouco curto",
      "on-time": "no tempo",
      over: "passou do tempo",
    },
  },
  lights: {
    none: "Continue",
    green: "Verde: você já disse o suficiente",
    amber: "Amarelo: comece a fechar",
    red: "Vermelho: tempo",
    ready: "Pronto",
    prep: "Tempo de pesquisa",
    think: "Tempo para pensar",
    followUp: "Pergunta extra",
    done: "Concluído",
  },
  actions: {
    spin: "Girar",
    start: (ms) => `Começar: pense ${spoken(ms)}`,
    startResearch: (ms) => `Começar: pesquise ${spoken(ms)}`,
    startSpeaking: "Começar a falar",
    spinAgain: "Girar de novo",
    readyToThink: "Já li o suficiente",
    readyToSpeak: "Pronto, vou falar",
    pause: "Pausar",
    resume: "Continuar",
    stop: "Parar",
    done: "Concluir",
    answered: "Respondi",
    sameAgain: "Mesmo tema de novo",
    nextRep: (label) => `Próximo: ${label}`,
    finishWorkout: "Encerrar o treino",
  },
  reel: {
    loading: "Embaralhando os cartões…",
    placeholder: "Puxe a alavanca ou aperte Espaço.",
    placeholderTouch: (spin) => `Puxe a alavanca ou toque em ${spin}.`,
    lever: "Puxe a alavanca para um tema novo",
  },
  custom: {
    plus: "Crie seu próprio modo",
    heading: "Seus modos",
    intro:
      "Monte um baralho com seus próprios temas, como uma prova oral ou uma checagem de conceitos, e compartilhe por link. Fica salvo neste navegador; nada é enviado.",
    empty: "Nenhum modo ainda. Comece do zero ou a partir de um modelo.",
    create: "Criar um modo",
    templates: "Começar a partir de um modelo",
    templateNote:
      "Baralhos de treino no estilo de provas conhecidas, não material oficial.",
    importFile: "Importar um arquivo",
    importFailed: "Esse arquivo não é um modo do Soapbox.",
    close: "Fechar",
    open: "Abrir",
    edit: "Editar",
    share: "Compartilhar",
    remove: "Excluir",
    removeConfirm: (title) => `Excluir “${title}” deste navegador?`,
    topicCount: (n) => `${n} ${plural(n, "tema", "temas")}`,
    newTitle: "Novo modo",
    editTitle: "Editar modo",
    title: "Título",
    titlePlaceholder: "ex.: prova oral do 9º ano",
    topics: "Temas",
    topicsHint:
      "Um tema por linha. Comece uma linha com “-” para adicionar um ponto de apoio ao tema de cima.",
    topicsPlaceholder:
      "Descreva um lugar que você gostaria de visitar.\n- onde fica\n- por que você quer ir\nExplique recursão para quem está começando a programar.",
    followUps: "Perguntas extras",
    followUpsHint: "Opcional. Uma por linha, feitas depois da fala.",
    ask: "Perguntar depois de cada fala",
    framework: "Estrutura sugerida",
    noFramework: "Nenhuma",
    design: "Visual",
    designs: { notebook: "Caderno", stage: "Palco", agenda: "Pauta" },
    designHints: {
      notebook: "Uma folha pautada. Boa para provas orais.",
      stage: "Gire e fale, como no Aleatório.",
      agenda: "Uma pauta de reunião, para apresentações.",
    },
    topicLang: "Os temas estão em",
    save: "Salvar e abrir",
    cancel: "Cancelar",
    needTopic: "Adicione pelo menos um tema.",
    shareHeading: (title) => `Compartilhar “${title}”`,
    shareIntro:
      "Qualquer pessoa com este link pode abrir o modo. Os temas vão dentro do próprio link, então nunca chegam ao nosso servidor.",
    copyLink: "Copiar link",
    copied: "Link copiado.",
    download: "Baixar arquivo",
    qr: "QR code para a sala de aula",
    qrTooLong: "Temas demais para um QR code. Compartilhe o link ou o arquivo.",
    editNote:
      "Editar o modo gera um novo link; os links antigos continuam com os temas antigos.",
    sharedBanner:
      "Um modo que alguém compartilhou com você. Os temas foram escritos por essa pessoa, não pelo joeee.dev.",
    saveShared: "Salvar nos meus modos",
    savedShared: "Salvo nos seus modos.",
    tab: (title) => `Seu modo: ${title}`,
  },
  focus: {
    notes: "Notas",
    notesHint: "Opcional: anote os pontos que você quer abordar.",
    region: "Rodada em andamento",
    voiceStart: "Comece a falar e o relógio passa para a sua fala.",
  },
  setup: {
    settings: "Configurações",
    on: (n) =>
      n === 0 ? "tudo desligado" : `${n} ${plural(n, "ligado", "ligados")}`,
    adjust: "Ajustar",
    done: "Pronto",
    during: "Durante a rodada",
    capture: "Gravação e transcrição",
  },
  steps: {
    label: "Como funciona",
    spin: "Gire um tema",
    think: (ms) => `Pense ${spoken(ms)}`,
    noThink: "Comece direto",
    speak: (ms) => `Fale por ${spoken(ms)}`,
  },
  notes: {
    lever: "puxe a alavanca",
    ribbon: "puxe a fita",
    agenda: "puxe para o próximo item",
  },
  agenda: {
    title: "Pauta",
    length: "Duração",
    attending: "Participantes",
    you: "Você",
    topic: "Tema",
    structure: "Estrutura",
    time: "Tempo",
  },
  detail: {
    jargon: "Jargão",
    move: "Tática de reunião",
    means: "Significa",
    plain: "Em bom português",
    sayWhen: "Diga quando",
    dontWhen: "Evite quando",
    travels: "Costuma vir com",
    firm: "Firme",
    neutral: "Neutro",
    soft: "Suave",
    mistake: "Erro comum",
    useWord: (w, t) =>
      `Use “${w}” com naturalidade em ${t}: uma história, uma opinião, qualquer coisa.`,
    useTerm: (t) => `Use “${t}”.`,
    pitchTask: (t) =>
      `Apresente em ${t}. Diga a recomendação primeiro e termine com o que você precisa.`,
    hotseatTask: (t) =>
      `Defenda esta posição por ${t}. Vão te interromper: responda e volte ao seu ponto.`,
    smalltalkTask: (t) =>
      `Responda, acrescente um detalhe que a pessoa possa puxar e devolva uma pergunta. Mais ou menos ${t}.`,
    speakingTo: (who, lens) => `Falando para ${who}: ${lens}.`,
    pronounce: (w) => `Ouvir a pronúncia de “${w}”`,
  },
  followUp: {
    heading: "Pergunta extra",
    of: (i, n) => `Pergunta extra ${i} de ${n}`,
    interruption: "Interrupção",
    answerIn: (t) => `Responda em ${t}.`,
    backToPoint: "Responda e volte ao seu ponto.",
  },
  pitch: {
    ownToggle: "Apresentar minha própria ideia",
    ownLabel: "Sua ideia, em uma frase",
    ownHint:
      "Fica só nesta página. Nunca é salva nem enviada para lugar nenhum.",
    ownUse: "Apresentar esta",
    ownClear: "Voltar aos cartões",
    ownTag: "Sua ideia",
    outline: "Roteiro",
    outlineHint: "Algumas palavras por caixa, enquanto você pensa. Opcional.",
  },
  research: {
    heading: "Notas de pesquisa",
    hint: "Salvas neste dispositivo enquanto você digita.",
    claim: "Tese",
    support: (n) => `Argumento ${n}`,
    counter: "Melhor contra-argumento",
    close: "Fechamento",
    cues: "Cartão de apoio",
    cuesHint:
      "Até cinco palavras-chave. Só elas ficam na tela enquanto você fala.",
    cueCard: "Seu cartão de apoio",
    cueAdd: "Adicionar",
    cueRemove: (c) => `Remover “${c}”`,
    noCues: "Nenhuma palavra-chave ainda. Adicione algumas antes de falar.",
    saved: "Salvo",
  },
  silent: {
    label: "Sua resposta",
    hint: "Digite como se estivesse falando.",
    wrote: (n) => `Você escreveu ${n} ${plural(n, "palavra", "palavras")}`,
  },
  workouts: {
    open: "Treinos",
    close: "Fechar treinos",
    heading: "Treinos",
    intro:
      "Algumas rodadas seguidas, para os dez minutos antes da hora de verdade.",
    start: "Começar",
    reps: (n) => `${n} ${plural(n, "rodada", "rodadas")}`,
    progress: (title, step, total) => `${title}: rodada ${step} de ${total}`,
    quit: "Sair do treino",
    done: (title) => `${title}: concluído.`,
  },
  voice: {
    record: "Gravar",
    transcript: "Transcrição ao vivo",
    buzzer: "Contador de muletas",
    recordHint: "O áudio fica neste dispositivo. Nada é enviado.",
    transcriptHint:
      "A transcrição ao vivo usa o serviço de voz do seu navegador. No Chrome, o áudio é processado pelo Google.",
    transcriptUnsupported:
      "Este navegador não tem reconhecimento de voz, então ritmo e muletas ficam desligados. As pausas continuam funcionando ao gravar.",
    recordUnsupported: "Este navegador não consegue gravar áudio aqui.",
    micDenied:
      "O microfone está bloqueado. Libere na barra de endereço para gravar.",
    micUnavailable: "Nenhum microfone foi encontrado.",
    transcriptDenied:
      "O reconhecimento de voz foi bloqueado, então não há transcrição desta rodada.",
    network:
      "Não foi possível acessar o serviço de voz; a transcrição pode estar incompleta.",
    level: "Nível de entrada",
    fillersLive: (n) => `${n} ${plural(n, "muleta", "muletas")} até agora`,
  },
  review: {
    heading: "Como foi",
    heuristic:
      "Contado, não julgado. Tudo o que aparece como “parece” é um palpite a partir das palavras.",
    firstWord: "Primeira palavra",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "um começo rápido"
        : ms <= 6_000
          ? "um começo tranquilo"
          : "um começo lento: diga a primeira frase antes de ela ficar perfeita",
    pauses: "Pausas",
    pausesNote: (n, longest) =>
      `${n} com mais de um segundo; a mais longa, ${longest}`,
    noPauses: "nenhuma com mais de um segundo",
    pace: "Ritmo",
    wpm: (n) => `${n} palavras por minuto`,
    paceNote: {
      slow: "um pouco devagar",
      steady: "ritmo de conversa",
      fast: "rápido: tente fazer uma pausa depois do ponto principal",
    },
    fillers: "Muletas",
    fillersNone: "nenhuma ouvida",
    fillersMs:
      "Palavras em que você se apoiou (em malaio não é um erro: só vale a pena reparar)",
    hedges: "Atenuantes",
    point: "Ponto primeiro",
    pointYes: "Parece que você disse seu ponto logo no início.",
    pointNo: "Parece que o ponto veio tarde. Tente começar por ele.",
    ask: "O pedido",
    askYes: "Parece que você fechou com um pedido claro.",
    askNo: "Parece que faltou um pedido claro no final.",
    questionBack: "Devolva a bola",
    questionYes: "Parece que você devolveu a conversa.",
    questionNo: "Parece que você não devolveu a pergunta.",
    term: "Alvo",
    termUsed: (term, where) => `Você usou “${term}” ${where}.`,
    termMissed: (term) => `“${term}” não apareceu.`,
    where: { early: "logo no início", middle: "no meio", late: "perto do fim" },
    jargon: "Jargão",
    jargonNote: (n, perMin) =>
      `${n} ${plural(n, "palavra da moda", "palavras da moda")}, ${perMin} por minuto`,
    jargonWarn:
      "É bastante. Da próxima vez, diga uma delas com palavras simples.",
    transcript: "Transcrição",
    typed: "O que você digitou",
    playback: "Sua gravação",
    download: "Baixar",
    nothing:
      "Ligue Gravar ou a Transcrição ao vivo para ver ritmo, pausas e muletas aqui.",
  },
  progress: {
    open: "Progresso",
    close: "Fechar progresso",
    heading: "Progresso",
    intro: (n) =>
      `${n} ${plural(n, "rodada", "rodadas")} até agora. Este histórico fica neste dispositivo.`,
    empty: "Termine uma rodada e ela aparece aqui.",
    firstWord: "Primeira palavra",
    pace: "Ritmo",
    fillers: "Muletas por minuto",
    onTime: "Terminou no tempo",
    latest: "última",
    usual: "de costume",
    lowerBetter: "Quanto menor, melhor.",
    band: "A faixa sombreada é um ritmo estável.",
    needsRecord: "Ligue Gravar para acompanhar isto.",
    needsTranscript: "Ligue a transcrição ao vivo para acompanhar isto.",
    onTimeNote: (n, total) => `${n} das últimas ${total} no tempo.`,
    finish: { short: "curta", "on-time": "no tempo", over: "longa" },
    trail: (label, values) =>
      `${label}, da mais antiga para a mais recente: ${values}`,
    clear: "Apagar meus dados",
    clearWarn:
      "Isto apaga seu progresso, sua sequência, suas notas de pesquisa e suas configurações neste dispositivo. Não dá para desfazer.",
    clearYes: "Sim, apagar",
    clearNo: "Manter",
    cleared:
      "Apagado. Seu progresso, sua sequência e suas notas saíram deste dispositivo, e as configurações voltaram ao padrão.",
    measure: "Medida",
    lastReps: "Últimas 20 rodadas",
  },
  daily: {
    open: "Soapbox do dia",
    strip: (day) =>
      `Soapbox do dia, ${day}. O mesmo tema para todo mundo hoje.`,
    streak: (n) => `Sequência de ${n} ${plural(n, "dia", "dias")}`,
    best: (n) => `recorde: ${n}`,
    days: (n) =>
      `${n} ${plural(n, "dia", "dias")} ${plural(n, "seguido", "seguidos")}`,
    doneToday: "Feito hoje",
    notYet: "Ainda não feito hoje",
    leave: "Sair do desafio do dia",
  },
  receipt: {
    save: "Salvar cartão",
    making: "Criando o cartão…",
    saved: "Cartão salvo.",
    shared: "Cartão compartilhado.",
    failed: "Não foi possível criar o cartão neste navegador.",
    kicker: (stamp) => `Cartão da rodada · ${stamp}`,
    dailyKicker: (day) => `Soapbox do dia · ${day}`,
    spoke: "Falei",
    of: (spoke, target) => `${spoke} de ${target}`,
    finish: "Final",
    firstWord: "Primeira palavra",
    pace: "Ritmo",
    fillers: "Muletas",
    streak: "Sequência",
    yourTurn: "Mesmo tema, agora é sua vez:",
    tagline: "pense rápido, fale bem",
    fileName: "cartao-soapbox",
  },
  coach: {
    open: "Coach",
    close: "Fechar configurações do coach",
    heading: "Coach",
    lead: "Tenha seu próprio coach de oratória.",
    what: "Depois de uma rodada, o coach lê o que você disse e devolve correções de gramática, quanto suas muletas e atenuantes estão custando, como sua fala se distribuiu da abertura ao fechamento e uma versão mais enxuta para tentar da próxima vez.",
    stepsLabel: "Como funciona",
    steps: [
      "Escolha um provedor e cole uma chave de API dele.",
      "Faça uma rodada com a transcrição ao vivo ligada ou digite sua resposta.",
      "Aperte Perguntar ao coach, abaixo da análise da rodada.",
    ],
    privacy:
      "Funciona com a sua própria chave, direto deste navegador para o provedor. O joeee.dev nunca vê a chave nem suas palavras, e o áudio nunca sai do seu dispositivo.",
    provider: "Provedor",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "Chave de API",
    keyPlaceholder: "Cole sua chave",
    keyHeld: (remembered) =>
      remembered
        ? "Há uma chave lembrada neste dispositivo."
        : "A chave fica guardada só durante esta visita.",
    getKey: "Obter uma chave",
    safeKey: {
      gemini:
        "O ideal: uma chave restrita à Generative Language API e ao joeee.dev.",
      anthropic: "O ideal: uma chave em um workspace com limite de gastos.",
      openai: "O ideal: uma chave de projeto com orçamento definido.",
    },
    remember: "Lembrar neste dispositivo",
    rememberWarn:
      "Qualquer pessoa com acesso a este navegador pode lê-la. Use uma chave com limite de gastos.",
    check: "Verificar chave",
    checking: "Verificando…",
    ready: (n) =>
      `A chave funciona. ${n} ${plural(n, "modelo", "modelos")} para escolher.`,
    forget: "Esquecer chave",
    forgotten: "Chave esquecida.",
    model: "Modelo",
    chooseModel: "Escolha um modelo",
    customModel: "Ou digite o id de um modelo",
    suggested: "sugerido",
    cheap: "mais barato",
    claudeCost:
      "Cerca de US$ 0,02–0,03 por rodada no Opus 5, US$ 0,01 no Sonnet 5 e US$ 0,005 no Haiku 4.5, pagos pela sua chave.",
    pricing: "Preços",
    errors: {
      "bad-key": "Essa chave não foi aceita. Confira e tente de novo.",
      "no-access":
        "A chave funciona, mas não tem acesso a nenhum modelo adequado.",
      model: "Esse modelo não está disponível para esta chave. Escolha outro.",
      "rate-limit":
        "Seu provedor está limitando esta chave. Espere um minuto e tente de novo.",
      credit: "A conta desta chave ficou sem crédito.",
      network:
        "Não foi possível acessar o provedor deste navegador. Confira sua conexão ou algum bloqueador.",
      timeout: "O provedor demorou mais de 30 segundos. Tente de novo.",
      refused: "O modelo preferiu não responder a esta.",
      shape: "O coach respondeu num formato que não conseguimos ler.",
      unknown: "Algo deu errado com o provedor. Tente de novo.",
    },
    ask: "Perguntar ao coach",
    asking: "O coach está lendo…",
    retry: "Tentar de novo",
    settings: "Configurações do coach",
    needsWords:
      "O coach precisa das suas palavras: ligue a transcrição ao vivo ou digite sua resposta.",
    needsKey: "Adicione sua chave nas configurações do coach para perguntar.",
    sends: (provider) => `Envia suas palavras, não o áudio, para ${provider}.`,
    capped: "Só as primeiras 1.500 palavras são enviadas.",
    structure: "Método",
    present: "tem",
    missing: "falta",
    pointFirst: "Ponto primeiro",
    theAsk: "O pedido",
    terms: "A palavra",
    natural: "natural",
    forced: "forçada",
    strengths: "Funcionou",
    fixes: "Próxima rodada",
    tighter: "Uma versão mais enxuta",
    curveball: "Uma pergunta extra que podem fazer",
    from: (model) =>
      `Do ${model}. O coaching de IA pode errar; a decisão é sua.`,
    askHint:
      "Correções de gramática, dicas sobre muletas e confiança, como sua fala se distribuiu e uma versão mais enxuta.",
    grammar: "Gramática",
    grammarNone: "Nenhum deslize de gramática que valha corrigir.",
    before: "Antes",
    after: "Depois",
    fillerRate: "Frequência de muletas",
    flagged: (n) => `${n} ${plural(n, "marcada", "marcadas")}`,
    fillersNone: "Nenhuma muleta marcada.",
    confidence: "Confiança",
    hedgeCount: (n) => `${n} ${plural(n, "atenuante", "atenuantes")}`,
    hedgesNone: "Nenhum atenuante. Seus pontos chegaram com força.",
    speechStructure: "Estrutura da fala",
    parts: { open: "Abertura", body: "Desenvolvimento", close: "Fechamento" },
  },
  footer: {
    copy: "Copiar o link deste tema",
    copied: "Link copiado",
    keys: "Teclas",
    keySpin: "Girar",
    keyEnter: "Começar e depois avançar",
    keyEsc: "Parar a rodada",
    keyHelp: "Mostrar ou esconder esta lista",
    intro: "Ver a introdução",
  },
  say: {
    newPrompt: (t) => `Tema novo: ${t}`,
    research: (t) => `Tempo de pesquisa: ${t}.`,
    think: (t) => `Pense por ${t}.`,
    speak: (t) => `Pode falar. Você tem ${t}.`,
    followUp: (q) => `Pergunta extra: ${q}`,
    time: "Tempo.",
    done: (t) => `Pronto. Você falou por ${t}.`,
    copied: "Link copiado.",
    copyFailed: "Não deu para copiar. O link está na barra de endereço.",
  },
};

const labels: LangPack["labels"] = {
  categories: {
    "random.general": "Geral",
    "random.hot": "Opiniões polêmicas",
    "random.worst": "Defenda a pior opinião",
    "random.eli5": "Explique para uma criança de 5 anos",
    "random.roast": "Detone algo popular",
    "random.pitch": "Pitch de um minuto",
    "random.money": "Dinheiro",
    "random.tech": "Tecnologia",
    "random.wyr": "Você prefere…?",
    "random.hypo": "E se…?",
    "random.makan": "Debates de comida",
    "random.story": "Começos de história",
    "interview.about": "Fale sobre você",
    "interview.behavioural": "Comportamentais",
    "interview.motivation": "Motivação",
    "interview.conflict": "Conflitos",
    "interview.failure": "Fracassos",
    "interview.leadership": "Liderança",
    "interview.product": "Visão de produto",
    "interview.case": "Cases e estimativas",
    "interview.technical": "Explique seu trabalho",
    "interview.closing": "Perguntas finais",
    "research.society": "Sociedade",
    "research.tech": "Tecnologia",
    "research.economy": "Economia",
    "research.environment": "Meio ambiente",
    "research.health": "Saúde",
    "research.education": "Educação",
  },
  vocabLevels: {
    everyday: "Upgrade do dia a dia",
    professional: "Profissional",
    advanced: "Avançado",
    idiom: "Expressões",
  },
  drills: {
    jargon: "Treino de jargão",
    moves: "Táticas de reunião",
    pitch: "Apresente a ideia",
    hotseat: "Na berlinda",
    smalltalk: "Papo leve",
  },
  registers: {
    workhorse: {
      label: "Coringa",
      note: "Neutra e útil. Use à vontade.",
    },
    handy: { label: "Útil", note: "Tudo bem, sem exagero." },
    buzzword: {
      label: "Da moda",
      note: "Reconheça. Use pouco.",
    },
    cringe: {
      label: "Vergonha alheia",
      note: "Saiba o que significa. Nunca diga.",
    },
  },
  roles: {
    general: "Qualquer cargo",
    engineering: "Engenharia",
    data: "Dados e IA",
    product: "Produto",
    ops: "Operações e logística",
    sales: "Vendas e novos negócios",
  },
  audiences: {
    manager: {
      label: "Seu gestor",
      lens: "Por que agora, e quanto custa para o time",
    },
    cfo: {
      label: "O diretor financeiro",
      lens: "Custo, retorno e risco",
    },
    engineers: {
      label: "Engenheiros",
      lens: "Como funciona e quem mantém",
    },
    client: {
      label: "Um cliente",
      lens: "O que muda para ele",
    },
    ceo: {
      label: "O CEO, 30 segundos",
      lens: "Uma frase: por que se importar?",
    },
  },
  frameworks: {
    prep: {
      title: "Ponto, Razão, Exemplo, Ponto",
      bestFor: "Opiniões e respostas rápidas",
      beats: {
        point: { label: "Ponto", cue: "Diga sua resposta em uma frase." },
        reason: { label: "Razão", cue: "Dê o motivo principal." },
        example: {
          label: "Exemplo",
          cue: "Deixe concreto com um exemplo.",
        },
        "point-again": {
          label: "Ponto",
          cue: "Feche: repita o ponto.",
        },
      },
    },
    star: {
      title: "Situação, Tarefa, Ação, Resultado",
      bestFor: "Perguntas comportamentais de entrevista e histórias",
      beats: {
        situation: {
          label: "Situação",
          cue: "Descreva o cenário rapidinho.",
        },
        task: { label: "Tarefa", cue: "O que cabia a você resolver?" },
        action: {
          label: "Ação",
          cue: "O que você fez. Diga “eu”, não “a gente”.",
        },
        result: {
          label: "Resultado",
          cue: "O resultado, com um número se tiver.",
        },
      },
    },
    ppf: {
      title: "Passado, Presente, Futuro",
      bestFor: "“Fale sobre você” e mudanças ao longo do tempo",
      beats: {
        past: {
          label: "Passado",
          cue: "Onde você começou e o que te formou.",
        },
        present: {
          label: "Presente",
          cue: "O que você faz hoje, e no que é bom.",
        },
        future: {
          label: "Futuro",
          cue: "Para onde você está indo, e por que aqui.",
        },
      },
    },
    mece: {
      title: "Mutuamente exclusivos, coletivamente exaustivos",
      bestFor: "Cases, estimativas e problemas bagunçados",
      beats: {
        frame: {
          label: "Enquadramento",
          cue: "Reformule a pergunta e diga sua abordagem.",
        },
        buckets: {
          label: "Blocos",
          cue: "Divida em 2–4 partes que não se sobreponham.",
        },
        walk: {
          label: "Percurso",
          cue: "Passe por cada parte, uma de cada vez.",
        },
        answer: {
          label: "Resposta",
          cue: "Junte tudo em uma única resposta.",
        },
      },
    },
    bluf: {
      title: "A conclusão primeiro",
      bestFor: "Atualizações para a liderança e salas sem tempo",
      beats: {
        "bottom-line": {
          label: "Conclusão",
          cue: "A decisão ou a manchete, primeiro.",
        },
        why: { label: "Por quê", cue: "Dois ou três motivos, no máximo." },
        ask: {
          label: "O pedido",
          cue: "O que você precisa deles, e para quando.",
        },
      },
    },
    scqa: {
      title: "Situação, Complicação, Questão, Resposta",
      bestFor: "Apresentar uma ideia que precisa de contexto",
      beats: {
        situation: {
          label: "Situação",
          cue: "O que todo mundo já concorda.",
        },
        complication: {
          label: "Complicação",
          cue: "O que mudou, ou o que está dando errado.",
        },
        question: {
          label: "Questão",
          cue: "A pergunta que isso levanta.",
        },
        answer: {
          label: "Resposta",
          cue: "Sua ideia, e por que ela responde à pergunta.",
        },
      },
    },
    por: {
      title: "Problema, Opções, Recomendação",
      bestFor: "Propostas e pedidos de decisão",
      beats: {
        problem: {
          label: "Problema",
          cue: "O problema e quanto ele custa.",
        },
        options: {
          label: "Opções",
          cue: "Duas ou três opções, pesadas com honestidade.",
        },
        recommendation: {
          label: "Recomendação",
          cue: "Qual, por quê, e do que você precisa.",
        },
      },
    },
    pyramid: {
      title: "Resposta primeiro, depois os argumentos agrupados",
      bestFor: "Argumentos com evidências",
      beats: {
        answer: {
          label: "Resposta",
          cue: "Sua conclusão em uma frase.",
        },
        supports: {
          label: "Três argumentos",
          cue: "Anuncie os três motivos logo de cara.",
        },
        evidence: {
          label: "Evidências",
          cue: "Sustente cada um com um fato ou exemplo.",
        },
      },
    },
    wsn: {
      title: "O quê, E daí, E agora",
      bestFor: "Notícias, dados e retrospectivas",
      beats: {
        what: { label: "O quê", cue: "O fato, sem rodeios." },
        "so-what": {
          label: "E daí",
          cue: "Por que isso importa para este público.",
        },
        "now-what": { label: "E agora", cue: "O próximo passo." },
      },
    },
    tennis: {
      title: "Responda, acrescente um detalhe, devolva a bola",
      bestFor: "Papo leve",
      beats: {
        answer: { label: "Responda", cue: "Responda à pergunta." },
        detail: {
          label: "Detalhe",
          cue: "Acrescente um detalhe que a pessoa possa puxar.",
        },
        question: {
          label: "Devolva a bola",
          cue: "Termine com uma pergunta para a outra pessoa.",
        },
      },
    },
  },
  workouts: {
    standup: {
      title: "Aquecimento para a daily",
      blurb:
        "Papo leve, uma atualização com o jargão certo e dizer “não sei” do jeito certo.",
      steps: ["Papo leve", "Frase com jargão", "Dizer “não sei”"],
    },
    "pitch-prep": {
      title: "Preparação para o pitch",
      blurb:
        "Comece pelo ponto, apresente ao diretor financeiro e segure a posição na berlinda.",
      steps: [
        "Comece pelo ponto",
        "Apresente ao diretor financeiro",
        "Na berlinda",
      ],
    },
    "tough-room": {
      title: "Sala difícil",
      blurb:
        "Discordar com elegância, barrar aumento de escopo e dar más notícias sem enrolar.",
      steps: [
        "Discordar com elegância",
        "Barrar aumento de escopo",
        "Dar más notícias",
      ],
    },
    "interview-morning": {
      title: "Manhã de entrevista",
      blurb:
        "Fale sobre você, uma história comportamental e as perguntas do final.",
      steps: ["Sobre você", "Uma história comportamental", "Perguntas finais"],
    },
    "table-topics": {
      title: "Temas de improviso",
      blurb:
        "Três temas aleatórios, noventa segundos cada, do jeito que um clube de oratória faz.",
      steps: ["Tema um", "Tema dois", "Tema três"],
    },
    accordion: {
      title: "A sanfona",
      blurb:
        "Um tema três vezes: dois minutos, depois um, depois quinze segundos. É assim que você acha seu ponto de verdade.",
      steps: ["Dois minutos", "Um minuto", "Quinze segundos"],
    },
  },
};

const analysis: LangPack["analysis"] = {
  fillers: [
    "hã",
    "ahn",
    "hum",
    "hmm",
    "éé",
    "tipo assim",
    "quer dizer",
    "na verdade",
    "basicamente",
    "literalmente",
  ],
  hedges: [
    "acho que",
    "talvez",
    "provavelmente",
    "meio que",
    "sei lá",
    "pode ser que",
    "mais ou menos",
    "um pouco",
    "imagino que",
  ],
  pointCues: [
    "minha proposta é",
    "eu proponho",
    "eu recomendo",
    "minha recomendação",
    "eu sugiro",
    "a gente deveria",
    "nós deveríamos",
    "acho que a gente deveria",
    "a resposta é",
    "resumindo",
    "em resumo",
    "em poucas palavras",
    "meu ponto é",
    "na minha opinião",
    "sim porque",
    "não porque",
  ],
  askCues: [
    "eu preciso",
    "precisamos",
    "a gente precisa",
    "o que eu preciso",
    "meu pedido",
    "eu peço",
    "aprovação",
    "aprovar",
    "uma decisão",
    "podemos",
    "vocês podem",
    "você pode",
  ],
  questionBack: [
    "e você",
    "e vocês",
    "e com você",
    "o que você acha",
    "você já",
    "você gosta",
    "qual é o seu",
    "e o seu",
    "como foi o seu",
  ],
};

type Entry = readonly [Difficulty, string];

function deck(category: string, entries: readonly Entry[]): Prompt[] {
  return entries.map(([difficulty, text], i) => ({
    kind: "prompt",
    id: `${lang}.rnd.${category}.${String(i + 1).padStart(3, "0")}`,
    lang,
    mode: "random",
    category,
    difficulty,
    text,
  }));
}

const topics: Prompt[] = [
  ...deck("general", [
    ["easy", "Praia ou serra? Convença a gente."],
    ["easy", "Qual é o programa perfeito para um domingo?"],
    ["easy", "Qual é a melhor época do ano na sua cidade, e por quê?"],
    ["medium", "Que tradição de família você quer manter para sempre?"],
    ["medium", "É falta de educação não dar bom-dia no elevador?"],
    ["hard", "Pontualidade é questão de respeito ou de cultura?"],
    [
      "hard",
      "É melhor passar a vida na cidade onde você nasceu ou morar longe pelo menos uma vez?",
    ],
  ]),
  ...deck("hot", [
    ["easy", "Áudio de WhatsApp com mais de um minuto devia ser proibido."],
    ["easy", "Novela é melhor do que qualquer série."],
    [
      "medium",
      "Grupo de trabalho no WhatsApp devia silenciar sozinho às seis da tarde.",
    ],
    [
      "medium",
      "O Pix acabou com a desculpa do “tô sem dinheiro trocado”, e isso é ótimo.",
    ],
    ["medium", "Chegar no horário marcado numa festa é chegar cedo demais."],
    [
      "hard",
      "Ter programa todo fim de semana cansa; ficar à toa também é necessário.",
    ],
    [
      "hard",
      "Saber explicar o seu trabalho vale mais do que ser o melhor fazendo ele.",
    ],
  ]),
  ...deck("worst", [
    ["easy", "Defenda isto: meia com chinelo é o auge da elegância."],
    ["easy", "Defenda isto: ketchup na pizza devia ser obrigatório."],
    ["medium", "Defenda isto: reunião boa é reunião de três horas."],
    [
      "medium",
      "Defenda isto: deixar alguém no vácuo é a resposta mais educada que existe.",
    ],
    [
      "medium",
      "Defenda isto: a decoração de Natal devia ir para a rua já em setembro.",
    ],
    [
      "hard",
      "Defenda isto: quem chega atrasado mostra mais respeito do que quem chega na hora.",
    ],
    [
      "hard",
      "Defenda isto: toda decisão de uma equipe devia ser tomada no par ou ímpar.",
    ],
  ]),
  ...deck("eli5", [
    [
      "easy",
      "Explique para uma criança de cinco anos por que a gente precisa dormir mesmo sem sono.",
    ],
    [
      "easy",
      "Explique para uma criança de cinco anos por que o mar é salgado.",
    ],
    [
      "medium",
      "Explique para uma criança de cinco anos como o Pix manda dinheiro em um segundo.",
    ],
    [
      "medium",
      "Explique para uma criança de cinco anos o que é um financiamento de casa.",
    ],
    [
      "medium",
      "Explique para uma criança de cinco anos por que as coisas ficam mais caras com o tempo.",
    ],
    [
      "hard",
      "Explique para uma criança de cinco anos o que é inteligência artificial, e o que ela não é.",
    ],
    [
      "hard",
      "Explique para uma criança de cinco anos o que é a bolsa de valores e por que ela sobe e desce.",
    ],
  ]),
  ...deck("roast", [
    ["easy", "Detone sem dó: o grupo de WhatsApp da família."],
    ["easy", "Detone sem dó: a fila do caixa rápido que nunca é rápida."],
    ["medium", "Detone sem dó: a reunião que podia ter sido um e-mail."],
    [
      "medium",
      "Detone sem dó: os serviços de streaming que sobem o preço todo ano.",
    ],
    ["medium", "Detone sem dó: o amigo secreto da firma."],
    ["hard", "Detone sem dó: as frases motivacionais das redes sociais."],
    ["hard", "Detone sem dó: a cultura do “trabalhe enquanto eles dormem”."],
  ]),
  ...deck("pitch", [
    [
      "easy",
      "Venda um aplicativo que avisa quando o ônibus está chegando de verdade.",
    ],
    [
      "easy",
      "Venda um sabor novo de picolé e diga por que ele vai fazer sucesso.",
    ],
    ["easy", "Venda uma invenção para você nunca mais perder a chave de casa."],
    [
      "medium",
      "Venda um serviço que organiza o churrasco da turma do começo ao fim.",
    ],
    ["medium", "Venda um aplicativo que divide a conta do bar sem climão."],
    [
      "hard",
      "Venda um negócio que ajuda a padaria do bairro a competir com os aplicativos de entrega, e diga como ele ganha dinheiro.",
    ],
    ["hard", "Venda uma assinatura mensal que as pessoas pagariam com prazer."],
  ]),
  ...deck("money", [
    ["easy", "Dinheiro, cartão ou Pix: qual ganha?"],
    [
      "easy",
      "Qual foi a melhor compra que você já fez, e por que valeu cada centavo?",
    ],
    [
      "easy",
      "No bar com os amigos: divide a conta igual ou cada um paga o seu?",
    ],
    ["medium", "Parcelar em doze vezes sem juros: ajuda ou armadilha?"],
    ["medium", "Emprestar dinheiro para amigo: sim ou não?"],
    ["hard", "Casal deve ter conta conjunta ou cada um com a sua?"],
    ["hard", "Depois de certo ponto, mais dinheiro para de trazer felicidade?"],
  ]),
  ...deck("tech", [
    [
      "easy",
      "Se você tivesse que apagar um aplicativo para sempre, qual seria?",
    ],
    ["easy", "Livro de papel ou leitor digital? Só um pode ficar."],
    ["medium", "Criança deve ter celular antes dos doze anos?"],
    [
      "medium",
      "É falta de educação ficar no celular durante o almoço com os amigos?",
    ],
    [
      "medium",
      "A inteligência artificial vai deixar o trabalho mais interessante ou mais chato?",
    ],
    [
      "hard",
      "Quem deve responder quando um algoritmo toma uma decisão que prejudica alguém?",
    ],
    ["hard", "A gente deveria ter o direito de ser esquecido pela internet?"],
  ]),
  ...deck("wyr", [
    ["easy", "Você prefere largar o café ou a sobremesa para sempre?"],
    ["easy", "Você prefere um mês de férias por ano ou um feriadão todo mês?"],
    [
      "easy",
      "Você prefere passagem aérea de graça ou comida de graça pelo resto da vida?",
    ],
    [
      "medium",
      "Você prefere falar todas as línguas ou tocar todos os instrumentos?",
    ],
    [
      "medium",
      "Você prefere um chefe incrível num trabalho chato ou um chefe péssimo num trabalho apaixonante?",
    ],
    [
      "hard",
      "Você prefere ser muito rico e anônimo, ou famoso com um salário comum?",
    ],
    [
      "hard",
      "Você prefere que se lembrem de você pela bondade ou pelo talento?",
    ],
  ]),
  ...deck("hypo", [
    ["easy", "Se você pudesse criar um feriado novo, o que ele comemoraria?"],
    [
      "easy",
      "Se você pudesse dominar uma habilidade da noite para o dia, qual seria?",
    ],
    [
      "medium",
      "Se o Carnaval durasse o ano inteiro, o que mudaria na sua vida?",
    ],
    [
      "medium",
      "Se todos os trabalhos pagassem o mesmo salário, o que você faria?",
    ],
    [
      "medium",
      "Se o seu celular só pudesse ter três aplicativos, quais você manteria?",
    ],
    [
      "hard",
      "Se ninguém mais conseguisse mentir, o mundo seria melhor ou pior?",
    ],
    [
      "hard",
      "Se você pudesse apagar uma invenção da história, qual seria, e por quê?",
    ],
  ]),
  ...deck("makan", [
    ["easy", "Biscoito ou bolacha: qual é o nome certo?"],
    [
      "easy",
      "Açaí: puro ou com granola, banana e leite em pó? Defenda o seu jeito.",
    ],
    ["easy", "Qual é o melhor sabor de pastel de feira?"],
    [
      "medium",
      "Feijoada é prato de sábado ou pode ser qualquer dia da semana?",
    ],
    ["medium", "Churrasco: a picanha é mesmo a rainha ou é superestimada?"],
    ["hard", "O delivery está acabando com o boteco de esquina?"],
    [
      "hard",
      "Uma receita tradicional deveria mudar para agradar o gosto de hoje?",
    ],
  ]),
  ...deck("story", [
    [
      "easy",
      "Conte sobre uma vez em que um plano deu errado no último minuto.",
    ],
    ["easy", "Conte sobre o melhor conselho que você ignorou."],
    ["easy", "Conte sobre a melhor comida que você já comeu."],
    ["medium", "Conte sobre uma vez em que um desconhecido te deu uma mão."],
    [
      "medium",
      "Conte sobre o seu primeiro emprego e o que você aprendeu com ele.",
    ],
    ["hard", "Conte sobre uma decisão que você ainda não sabe se foi a certa."],
    [
      "hard",
      "Conte sobre uma vez em que você teve que dar uma notícia que ninguém queria ouvir.",
    ],
  ]),
];

const curveballs: string[] = [
  "Você pode dar um exemplo concreto?",
  "Qual é o argumento mais forte contra o que você disse?",
  "Você diria a mesma coisa cinco anos atrás?",
  "Se tivesse que resumir isso numa frase, qual seria?",
  "O que faria você mudar de ideia?",
  "Quem discordaria de você, e por quê?",
  "Qual é a única coisa que você quer que as pessoas lembrem?",
  "Isso vale em qualquer lugar ou só aqui?",
  "Como você explicaria isso para alguém que pensa o contrário?",
  "Que exemplo não se encaixa no seu argumento?",
  "Se você estiver errado, quem paga o preço?",
  "O que você faria a respeito amanhã de manhã?",
];

export const pack: LangPack = {
  lang,
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
