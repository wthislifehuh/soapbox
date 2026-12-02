/**
 * Italiano. Written for an Italian speaker, not rendered word for word from
 * the English: the interface says "tu", as Italian apps do, and the Random
 * deck is its own, with Italian table fights and Italian office life.
 */

import type { LanguageData } from "../../analysis";
import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack, PackLabels } from "../pack";

const NB = "\u00a0";

function pl(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}

function spokenIt(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} ${pl(s, "secondo", "secondi")}`;
  const m = s / 60;
  return `${m} ${pl(m, "minuto", "minuti")}`;
}

function shortIt(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "nessuno";
  if (s < 60 || s % 60 !== 0) return `${s}${NB}s`;
  return `${s / 60}${NB}min`;
}

const strings: Strings = {
  lang: "it",
  modes: {
    random: "Casuale",
    interview: "Colloquio",
    vocab: "Lessico",
    research: "Ricerca",
    corporate: "Azienda",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Modalità di allenamento",
    themeTo: (dark) => `Passa al tema ${dark ? "chiaro" : "scuro"}`,
    langLabel: "Lingua",
    lookTo: (toHouse) =>
      toHouse ? "Passa allo stile casa del gatto" : "Passa allo stile classico",
    lookShort: (toHouse) => (toHouse ? "casa del gatto" : "stile classico"),
  },
  duration: { spoken: spokenIt, short: shortIt },
  filters: {
    legend: "Filtri",
    timingLegend: "Tempi",
    topic: "Tema",
    track: "Categoria",
    level: "Livello",
    role: "Ruolo",
    words: "Parole",
    meeting: "Riunione",
    register: "Registro",
    audience: "Pubblico",
    structure: "Struttura",
    anything: "Tutto",
    any: "Qualsiasi",
    auto: "Consigliato",
    difficulty: { easy: "Facile", medium: "Medio", hard: "Difficile" },
    research: "Ricerca",
    think: "Riflessione",
    speak: "Discorso",
    relaxed: {
      difficulty:
        "Ancora niente a questo livello, quindi ci sono tutti i livelli.",
      role: "Nessuna domanda per questo ruolo in questa categoria, quindi ci sono tutti i ruoli.",
      register:
        "Ancora niente in questo registro, quindi ci sono tutti i registri.",
    },
    englishCards: "Per ora queste carte sono in inglese.",
  },
  options: {
    followUps: "Domande a seguire",
    typeInstead: "Scrivi invece",
    voice: "Voce",
    on: "attivo",
    off: "disattivo",
  },
  clock: {
    ready: "Pronto",
    research: "Ricerca",
    think: "Riflessione",
    speak: "Discorso",
    followUp: "Risposta",
    paused: "In pausa",
    spokeFor: "Hai parlato per",
    of: (t) => `su ${t}`,
    over: (by) => `+${by} oltre`,
    stoppedEarly: "fermato prima",
    finish: {
      short: "un po' corto",
      "on-time": "nei tempi",
      over: "fuori tempo",
    },
  },
  lights: {
    none: "Continua",
    green: "Verde: hai detto abbastanza",
    amber: "Giallo: inizia a chiudere",
    red: "Rosso: tempo scaduto",
    ready: "Pronto",
    prep: "Tempo di ricerca",
    think: "Tempo per pensare",
    followUp: "Domanda a seguire",
    done: "Fatto",
  },
  actions: {
    spin: "Gira",
    start: (ms) => `Inizia: ${spokenIt(ms)} per pensare`,
    startResearch: (ms) => `Inizia: ${spokenIt(ms)} di ricerca`,
    startSpeaking: "Inizia a parlare",
    spinAgain: "Gira ancora",
    readyToThink: "Ho letto abbastanza",
    readyToSpeak: "Sono pronto, parlo",
    pause: "Pausa",
    resume: "Riprendi",
    stop: "Ferma",
    done: "Fatto",
    answered: "Ho risposto",
    sameAgain: "Stesso tema, di nuovo",
    nextRep: (label) => `Prossimo: ${label}`,
    finishWorkout: "Termina l'allenamento",
  },
  reel: {
    loading: "Sto mescolando il mazzo…",
    placeholder: "Tira la leva o premi Spazio.",
    placeholderTouch: (spin) => `Tira la leva o tocca ${spin}.`,
    lever: "Tira la leva per un nuovo tema",
  },
  custom: {
    plus: "Crea la tua modalità",
    heading: "Le tue modalità",
    intro:
      "Prepara un mazzo di temi tuoi, come un'interrogazione o una verifica dei concetti, e condividilo con un link. Salvato in questo browser; non viene caricato niente.",
    empty: "Ancora nessuna modalità. Parti da zero o da un modello.",
    create: "Crea una modalità",
    templates: "Parti da un modello",
    templateNote:
      "Mazzi di allenamento nello stile di esami diffusi, non materiale ufficiale.",
    importFile: "Importa un file",
    importFailed: "Questo file non è una modalità di Soapbox.",
    close: "Chiudi",
    open: "Apri",
    edit: "Modifica",
    share: "Condividi",
    remove: "Elimina",
    removeConfirm: (title) => `Eliminare «${title}» da questo browser?`,
    topicCount: (n) => `${n} ${pl(n, "tema", "temi")}`,
    newTitle: "Nuova modalità",
    editTitle: "Modifica modalità",
    title: "Titolo",
    titlePlaceholder: "es. Interrogazione di storia",
    topics: "Temi",
    topicsHint:
      "Un tema per riga. Inizia una riga con «-» per aggiungere un punto sotto il tema precedente.",
    topicsPlaceholder:
      "Descrivi un posto che vorresti visitare.\n- dove si trova\n- perché vuoi andarci\nSpiega la ricorsione a chi ha appena iniziato a programmare.",
    followUps: "Domande a seguire",
    followUpsHint: "Facoltative. Una per riga, poste dopo l'intervento.",
    ask: "Chiedi dopo ogni intervento",
    framework: "Struttura consigliata",
    noFramework: "Nessuna",
    design: "Aspetto",
    designs: {
      notebook: "Quaderno",
      stage: "Palco",
      agenda: "Ordine del giorno",
    },
    designHints: {
      notebook: "Una pagina a righe. Adatta alle interrogazioni.",
      stage: "Gira e parla, come in Casuale.",
      agenda: "Un ordine del giorno da riunione, per le presentazioni.",
    },
    topicLang: "I temi sono scritti in",
    save: "Salva e apri",
    cancel: "Annulla",
    needTopic: "Aggiungi almeno un tema.",
    shareHeading: (title) => `Condividi «${title}»`,
    shareIntro:
      "Chiunque abbia questo link può aprire la modalità. I temi viaggiano dentro il link stesso, quindi non arrivano mai al nostro server.",
    copyLink: "Copia link",
    copied: "Link copiato.",
    download: "Scarica il file",
    qr: "Codice QR per la classe",
    qrTooLong:
      "Troppi temi per un codice QR. Condividi invece il link o il file.",
    editNote:
      "Modificare la modalità crea un nuovo link; i vecchi link mantengono i vecchi temi.",
    sharedBanner:
      "Una modalità che qualcuno ha condiviso con te. I temi li ha scritti chi l'ha condivisa, non joeee.dev.",
    saveShared: "Salva nelle mie modalità",
    savedShared: "Salvata nelle tue modalità.",
    tab: (title) => `La tua modalità: ${title}`,
  },
  focus: {
    notes: "Appunti",
    notesHint: "Facoltativo: annota i punti che vuoi toccare.",
    region: "Giro in corso",
    voiceStart: "Inizia a parlare e il timer passa al tuo intervento.",
  },
  setup: {
    settings: "Impostazioni",
    on: (n) =>
      n === 0 ? "tutto disattivo" : `${n} ${pl(n, "attivo", "attivi")}`,
    adjust: "Modifica",
    done: "Fatto",
    during: "Durante il giro",
    capture: "Registrazione e trascrizione",
  },
  steps: {
    label: "Come funziona",
    spin: "Gira un tema",
    think: (ms) => `Pensa per ${spokenIt(ms)}`,
    noThink: "Parti subito",
    speak: (ms) => `Parla per ${spokenIt(ms)}`,
  },
  notes: {
    lever: "tira la leva",
    ribbon: "tira il nastro",
    agenda: "tira per il punto successivo",
  },
  agenda: {
    title: "Ordine del giorno",
    length: "Durata",
    attending: "Partecipanti",
    you: "Tu",
    topic: "Argomento",
    structure: "Struttura",
    time: "Orario",
  },
  detail: {
    jargon: "Gergo",
    move: "Mossa in riunione",
    means: "Significa",
    plain: "In parole semplici",
    sayWhen: "Usalo quando",
    dontWhen: "Evitalo quando",
    travels: "Va spesso con",
    firm: "Deciso",
    neutral: "Neutro",
    soft: "Morbido",
    mistake: "Errore comune",
    useWord: (w, t) =>
      `Usa «${w}» in modo naturale entro ${t}: una storia, un'opinione, quello che vuoi.`,
    useTerm: (t) => `Usa «${t}».`,
    pitchTask: (t) =>
      `Presentalo in ${t}. Di' subito la proposta e chiudi con quello che ti serve.`,
    hotseatTask: (t) =>
      `Difendi questa posizione per ${t}. Verrai interrotto: rispondi, poi torna al tuo punto.`,
    smalltalkTask: (t) =>
      `Rispondi, aggiungi un dettaglio a cui l'altro possa agganciarsi e fai una domanda a tua volta. Circa ${t}.`,
    speakingTo: (who, lens) => `Pubblico: ${who}. Cosa conta: ${lens}.`,
    pronounce: (w) => `Ascolta la pronuncia di «${w}»`,
  },
  followUp: {
    heading: "Domanda a seguire",
    of: (i, n) => `Domanda ${i} di ${n}`,
    interruption: "Interruzione",
    answerIn: (t) => `Rispondi in ${t}.`,
    backToPoint: "Rispondi, poi torna al tuo punto.",
  },
  pitch: {
    ownToggle: "Presenta invece una mia idea",
    ownLabel: "La tua idea, in una frase",
    ownHint:
      "Resta su questa pagina. Non viene mai salvata né inviata da nessuna parte.",
    ownUse: "Presenta questa",
    ownClear: "Torna al mazzo",
    ownTag: "La tua idea",
    outline: "Scaletta",
    outlineHint: "Poche parole per riquadro, mentre pensi. Facoltativo.",
  },
  research: {
    heading: "Appunti di ricerca",
    hint: "Salvati su questo dispositivo mentre scrivi.",
    claim: "Tesi",
    support: (n) => `Argomento ${n}`,
    counter: "L'obiezione migliore",
    close: "Conclusione",
    cues: "Bigliettino",
    cuesHint:
      "Fino a cinque parole chiave. Solo queste restano sullo schermo mentre parli.",
    cueCard: "Il tuo bigliettino",
    cueAdd: "Aggiungi",
    cueRemove: (c) => `Togli «${c}»`,
    noCues:
      "Ancora nessuna parola chiave. Aggiungine qualcuna prima di parlare.",
    saved: "Salvato",
  },
  silent: {
    label: "La tua risposta",
    hint: "Scrivila come se la stessi dicendo.",
    wrote: (n) => `Hai scritto ${n} ${pl(n, "parola", "parole")}`,
  },
  workouts: {
    open: "Allenamenti",
    close: "Chiudi gli allenamenti",
    heading: "Allenamenti",
    intro: "Qualche giro di fila, per i dieci minuti prima del momento vero.",
    start: "Inizia",
    reps: (n) => `${n} ${pl(n, "giro", "giri")}`,
    progress: (title, step, total) => `${title}: giro ${step} di ${total}`,
    quit: "Esci dall'allenamento",
    done: (title) => `${title}: fatto.`,
  },
  voice: {
    record: "Registra",
    transcript: "Trascrizione dal vivo",
    buzzer: "Contatore di intercalari",
    recordHint:
      "L'audio resta su questo dispositivo. Non viene caricato niente.",
    transcriptHint:
      "La trascrizione dal vivo usa il servizio vocale del tuo browser. In Chrome, l'audio viene elaborato da Google.",
    transcriptUnsupported:
      "Questo browser non ha il riconoscimento vocale, quindi ritmo e intercalari non sono disponibili. Le pause funzionano comunque durante la registrazione.",
    recordUnsupported: "Questo browser non può registrare l'audio qui.",
    micDenied:
      "Il microfono è bloccato. Consentilo dalla barra degli indirizzi per registrare.",
    micUnavailable: "Nessun microfono trovato.",
    transcriptDenied:
      "Il riconoscimento vocale è stato bloccato, quindi non c'è trascrizione per questo giro.",
    network:
      "Impossibile raggiungere il servizio vocale; la trascrizione potrebbe essere incompleta.",
    level: "Livello di ingresso",
    fillersLive: (n) => `${n} ${pl(n, "intercalare", "intercalari")} finora`,
  },
  review: {
    heading: "Com'è andata",
    heuristic:
      "Contato, non giudicato. Tutto ciò che è segnato con «sembra» è una stima basata sulle parole.",
    firstWord: "Prima parola",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "una partenza rapida"
        : ms <= 6_000
          ? "una partenza tranquilla"
          : "una partenza lenta: di' la prima frase prima che sia perfetta",
    pauses: "Pause",
    pausesNote: (n, longest) =>
      `${n} oltre un secondo; la più lunga ${longest}`,
    noPauses: "nessuna oltre un secondo",
    pace: "Ritmo",
    wpm: (n) => `${n} ${pl(n, "parola", "parole")} al minuto`,
    paceNote: {
      slow: "piuttosto lento",
      steady: "da conversazione",
      fast: "veloce: prova a fare una pausa dopo il punto chiave",
    },
    fillers: "Intercalari",
    fillersNone: "nessuno sentito",
    fillersMs:
      "Parole a cui ti appoggi (in malese non è un errore: vale solo la pena notarle)",
    hedges: "Attenuazioni",
    point: "Prima il punto",
    pointYes: "Sembra che tu abbia detto subito il punto.",
    pointNo:
      "Sembra che il punto sia arrivato tardi. Prova ad aprire con quello.",
    ask: "La richiesta",
    askYes: "Sembra che tu abbia chiuso con una richiesta chiara.",
    askNo: "Sembra che alla fine mancasse una richiesta chiara.",
    questionBack: "Ripassa la palla",
    questionYes: "Sembra che tu abbia ripassato la palla.",
    questionNo: "Sembra che tu non abbia fatto una domanda a tua volta.",
    term: "Obiettivo",
    termUsed: (term, where) => `Hai usato «${term}» ${where}.`,
    termMissed: (term) => `«${term}» non è venuto fuori.`,
    where: { early: "all'inizio", middle: "a metà", late: "verso la fine" },
    jargon: "Gergo",
    jargonNote: (n, perMin) =>
      `${n} ${pl(n, "parola di moda", "parole di moda")}, ${perMin} al minuto`,
    jargonWarn: "Sono tante. La prossima volta dinne una in modo semplice.",
    transcript: "Trascrizione",
    typed: "Quello che hai scritto",
    playback: "La tua registrazione",
    download: "Scarica",
    nothing:
      "Attiva Registra o Trascrizione dal vivo per vedere qui ritmo, pause e intercalari.",
  },
  progress: {
    open: "Progressi",
    close: "Chiudi i progressi",
    heading: "Progressi",
    intro: (n) =>
      `${n} ${pl(n, "giro", "giri")} finora. Questo registro resta su questo dispositivo.`,
    empty: "Finisci un giro e comparirà qui.",
    firstWord: "Prima parola",
    pace: "Ritmo",
    fillers: "Intercalari al minuto",
    onTime: "Finito nei tempi",
    latest: "ultimo",
    usual: "solito",
    lowerBetter: "Più basso è, meglio è.",
    band: "La fascia ombreggiata è un ritmo regolare.",
    needsRecord: "Attiva Registra per tenerne traccia.",
    needsTranscript: "Attiva la trascrizione dal vivo per tenerne traccia.",
    onTimeNote: (n, total) => `${n} degli ultimi ${total} nei tempi.`,
    finish: { short: "corto", "on-time": "nei tempi", over: "lungo" },
    trail: (label, values) =>
      `${label}, dal più vecchio al più recente: ${values}`,
    clear: "Cancella i miei dati",
    clearWarn:
      "Questo cancella progressi, serie, appunti di ricerca e impostazioni su questo dispositivo. Non si può annullare.",
    clearYes: "Sì, cancella",
    clearNo: "Tienili",
    cleared:
      "Cancellato. Progressi, serie e appunti non sono più su questo dispositivo, e le impostazioni sono tornate quelle predefinite.",
    measure: "Misura",
    lastReps: "Ultimi 20 giri",
  },
  daily: {
    open: "Soapbox del giorno",
    strip: (day) =>
      `Soapbox del giorno, ${day}. Oggi lo stesso tema per tutti.`,
    streak: (n) => `Serie di ${n} ${pl(n, "giorno", "giorni")}`,
    best: (n) => `record ${n}`,
    days: (n) => `${n} ${pl(n, "giorno", "giorni")} di fila`,
    doneToday: "Fatto oggi",
    notYet: "Non ancora fatto oggi",
    leave: "Esci dal tema del giorno",
  },
  receipt: {
    save: "Salva la scheda",
    making: "Sto creando la scheda…",
    saved: "Scheda salvata.",
    shared: "Scheda condivisa.",
    failed: "Impossibile creare la scheda in questo browser.",
    kicker: (stamp) => `Scheda del giro · ${stamp}`,
    dailyKicker: (day) => `Soapbox del giorno · ${day}`,
    spoke: "Parlato",
    of: (spoke, target) => `${spoke} su ${target}`,
    finish: "Chiusura",
    firstWord: "Prima parola",
    pace: "Ritmo",
    fillers: "Intercalari",
    streak: "Serie",
    yourTurn: "Stesso tema, tocca a te:",
    tagline: "pensa in fretta, parla chiaro",
    fileName: "scheda-soapbox",
  },
  coach: {
    open: "Coach",
    close: "Chiudi le impostazioni del coach",
    heading: "Coach",
    lead: "Un coach tutto tuo per parlare meglio.",
    what: "Dopo un giro, il coach legge quello che hai detto e ti restituisce le correzioni di grammatica, quanto ti costano intercalari e attenuazioni, com'era bilanciato il tuo discorso dall'apertura alla chiusura e una versione più asciutta da provare la prossima volta.",
    stepsLabel: "Come funziona",
    steps: [
      "Scegli un fornitore e incolla una sua chiave API.",
      "Fai un giro con la trascrizione dal vivo attiva, oppure scrivi la risposta.",
      "Premi Chiedi al coach, sotto il riepilogo del giro.",
    ],
    privacy:
      "Funziona con la tua chiave, direttamente da questo browser al fornitore. joeee.dev non vede mai né la chiave né le tue parole, e l'audio non lascia mai il tuo dispositivo.",
    provider: "Fornitore",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "Chiave API",
    keyPlaceholder: "Incolla la tua chiave",
    keyHeld: (remembered) =>
      remembered
        ? "Una chiave è memorizzata su questo dispositivo."
        : "La chiave è conservata solo per questa visita.",
    getKey: "Ottieni una chiave",
    safeKey: {
      gemini:
        "Ideale: una chiave limitata alla Generative Language API e a joeee.dev.",
      anthropic: "Ideale: una chiave in un workspace con un limite di spesa.",
      openai: "Ideale: una chiave di progetto con un budget.",
    },
    remember: "Ricorda su questo dispositivo",
    rememberWarn:
      "Chiunque abbia accesso a questo browser può leggerla. Usa una chiave con un limite di spesa.",
    check: "Verifica la chiave",
    checking: "Verifica in corso…",
    ready: (n) =>
      `La chiave funziona. ${n} ${pl(n, "modello", "modelli")} tra cui scegliere.`,
    forget: "Dimentica la chiave",
    forgotten: "Chiave dimenticata.",
    model: "Modello",
    chooseModel: "Scegli un modello",
    customModel: "Oppure scrivi l'ID di un modello",
    suggested: "consigliato",
    cheap: "più economico",
    claudeCost: `Circa 0,02–0,03${NB}$ a giro con Opus 5, 0,01${NB}$ con Sonnet 5, 0,005${NB}$ con Haiku 4.5, pagati dalla tua chiave.`,
    pricing: "Prezzi",
    errors: {
      "bad-key": "Questa chiave non è stata accettata. Controllala e riprova.",
      "no-access":
        "La chiave funziona, ma non può usare nessun modello adatto.",
      model:
        "Questo modello non è disponibile per questa chiave. Scegline un altro.",
      "rate-limit":
        "Il tuo fornitore sta limitando le richieste di questa chiave. Aspetta un minuto e riprova.",
      credit: "L'account di questa chiave ha esaurito il credito.",
      network:
        "Impossibile raggiungere il fornitore da questo browser. Controlla la connessione o eventuali blocchi.",
      timeout: "Il fornitore ci ha messo più di 30 secondi. Riprova.",
      refused: "Il modello si è rifiutato di rispondere a questa.",
      shape: "Il coach ha risposto in un formato che non riusciamo a leggere.",
      unknown: "Qualcosa è andato storto con il fornitore. Riprova.",
    },
    ask: "Chiedi al coach",
    asking: "Il coach sta leggendo…",
    retry: "Riprova",
    settings: "Impostazioni del coach",
    needsWords:
      "Il coach ha bisogno delle tue parole: attiva la trascrizione dal vivo, oppure scrivi.",
    needsKey:
      "Aggiungi la tua chiave nelle impostazioni del coach per chiedergli un parere.",
    sends: (provider) => `Invia le tue parole, non l'audio, a ${provider}.`,
    capped: "Vengono inviate solo le prime 1.500 parole.",
    structure: "Metodo",
    present: "c'è",
    missing: "manca",
    pointFirst: "Prima il punto",
    theAsk: "La richiesta",
    terms: "La parola",
    natural: "naturale",
    forced: "forzata",
    strengths: "Ha funzionato",
    fixes: "Al prossimo giro",
    tighter: "Una versione più asciutta",
    curveball: "Una domanda che potrebbero farti",
    from: (model) =>
      `Da ${model}. Il coaching dell'IA può sbagliare; decidi tu.`,
    askHint:
      "Correzioni di grammatica, consigli su intercalari e sicurezza, com'era bilanciato il discorso e una versione più asciutta.",
    grammar: "Grammatica",
    grammarNone: "Nessun errore di grammatica da correggere.",
    before: "Prima",
    after: "Dopo",
    fillerRate: "Frequenza degli intercalari",
    flagged: (n) => `${n} ${pl(n, "segnalato", "segnalati")}`,
    fillersNone: "Nessun intercalare segnalato.",
    confidence: "Sicurezza",
    hedgeCount: (n) => `${n} ${pl(n, "attenuazione", "attenuazioni")}`,
    hedgesNone: "Nessuna attenuazione. I tuoi punti sono arrivati.",
    speechStructure: "Struttura del discorso",
    parts: { open: "Apertura", body: "Corpo", close: "Chiusura" },
  },
  footer: {
    copy: "Copia il link a questo tema",
    copied: "Link copiato",
    keys: "Tasti",
    keySpin: "Gira",
    keyEnter: "Inizia, poi vai avanti",
    keyEsc: "Ferma il giro",
    keyHelp: "Mostra o nascondi questo elenco",
    intro: "Guarda l’introduzione",
  },
  say: {
    newPrompt: (t) => `Nuovo tema: ${t}`,
    research: (t) => `Tempo di ricerca: ${t}.`,
    think: (t) => `Pensa per ${t}.`,
    speak: (t) => `Parla ora. Hai ${t}.`,
    followUp: (q) => `Domanda: ${q}`,
    time: "Tempo scaduto.",
    done: (t) => `Fatto. Hai parlato per ${t}.`,
    copied: "Link copiato.",
    copyFailed: "Impossibile copiare. Il link è nella barra degli indirizzi.",
  },
};

const labels: PackLabels = {
  categories: {
    "random.general": "Generale",
    "random.hot": "Opinioni scottanti",
    "random.worst": "Difendi la tesi peggiore",
    "random.eli5": "Spiegalo a un bambino di 5 anni",
    "random.roast": "Stronca una cosa popolare",
    "random.pitch": "Pitch di un minuto",
    "random.money": "Soldi",
    "random.tech": "Tecnologia",
    "random.wyr": "Preferiresti…",
    "random.hypo": "E se…",
    "random.makan": "Dibattiti a tavola",
    "random.story": "Racconta…",
    "interview.about": "Parlami di te",
    "interview.behavioural": "Domande comportamentali",
    "interview.motivation": "Motivazione",
    "interview.conflict": "Conflitti",
    "interview.failure": "Fallimenti",
    "interview.leadership": "Leadership",
    "interview.product": "Senso del prodotto",
    "interview.case": "Casi e stime",
    "interview.technical": "Spiega il tuo lavoro",
    "interview.closing": "Domande finali",
    "research.society": "Società",
    "research.tech": "Tecnologia",
    "research.economy": "Economia",
    "research.environment": "Ambiente",
    "research.health": "Salute",
    "research.education": "Istruzione",
  },
  vocabLevels: {
    everyday: "Quotidiano migliorato",
    professional: "Professionale",
    advanced: "Avanzato",
    idiom: "Modi di dire",
  },
  drills: {
    jargon: "Gergo aziendale",
    moves: "Mosse in riunione",
    pitch: "Presentalo",
    hotseat: "Sulla graticola",
    smalltalk: "Due chiacchiere",
  },
  registers: {
    workhorse: {
      label: "Tuttofare",
      note: "Neutra e utile. Usala liberamente.",
    },
    handy: { label: "Utile", note: "Va bene, con moderazione." },
    buzzword: {
      label: "Parola di moda",
      note: "Riconoscila. Usala di rado.",
    },
    cringe: {
      label: "Imbarazzante",
      note: "Sappi cosa vuol dire. Non dirla mai.",
    },
  },
  roles: {
    general: "Qualsiasi ruolo",
    engineering: "Ingegneria",
    data: "Dati e IA",
    product: "Prodotto",
    ops: "Operazioni e logistica",
    sales: "Vendite e business development",
  },
  audiences: {
    manager: {
      label: "Il tuo responsabile",
      lens: "Perché adesso, e quanto costa al team",
    },
    cfo: { label: "Il CFO", lens: "Costi, ritorno e rischi" },
    engineers: {
      label: "Gli ingegneri",
      lens: "Come funziona e chi lo manterrà",
    },
    client: { label: "Un cliente", lens: "Che cosa cambia per lui" },
    ceo: {
      label: "Il CEO, 30 secondi",
      lens: "Una frase: perché dovrebbe importargli?",
    },
  },
  frameworks: {
    prep: {
      title: "Punto, Ragione, Esempio, Punto",
      bestFor: "Opinioni e risposte rapide",
      beats: {
        point: { label: "Punto", cue: "Di' la tua risposta in una frase." },
        reason: { label: "Ragione", cue: "Dai il motivo principale." },
        example: { label: "Esempio", cue: "Rendilo concreto con un esempio." },
        "point-again": { label: "Punto", cue: "Chiudi: ripeti il punto." },
      },
    },
    star: {
      title: "Situazione, Compito, Azione, Risultato",
      bestFor: "Domande comportamentali nei colloqui e racconti",
      beats: {
        situation: {
          label: "Situazione",
          cue: "Descrivi il contesto in breve.",
        },
        task: { label: "Compito", cue: "Che cosa toccava risolvere a te?" },
        action: {
          label: "Azione",
          cue: "Che cosa hai fatto tu. Di' «io», non «noi».",
        },
        result: {
          label: "Risultato",
          cue: "Il risultato, con un numero se ce l'hai.",
        },
      },
    },
    ppf: {
      title: "Passato, Presente, Futuro",
      bestFor: "«Parlami di te» e i cambiamenti nel tempo",
      beats: {
        past: {
          label: "Passato",
          cue: "Da dove sei partito e che cosa ti ha formato.",
        },
        present: {
          label: "Presente",
          cue: "Che cosa fai ora, e in che cosa sei bravo.",
        },
        future: { label: "Futuro", cue: "Dove stai andando, e perché qui." },
      },
    },
    mece: {
      title: "Mutuamente esclusivi, collettivamente esaustivi",
      bestFor: "Casi, stime e problemi intricati",
      beats: {
        frame: {
          label: "Impostazione",
          cue: "Riformula la domanda e il tuo approccio.",
        },
        buckets: {
          label: "Blocchi",
          cue: "Dividi il problema in 2–4 parti che non si sovrappongono.",
        },
        walk: { label: "Analisi", cue: "Affronta una parte alla volta." },
        answer: {
          label: "Risposta",
          cue: "Metti tutto insieme in un'unica risposta.",
        },
      },
    },
    bluf: {
      title: "Prima la conclusione",
      bestFor: "Aggiornamenti ai vertici e riunioni affollate",
      beats: {
        "bottom-line": {
          label: "Conclusione",
          cue: "La decisione o il messaggio chiave, per primo.",
        },
        why: { label: "Perché", cue: "Due o tre motivi, non di più." },
        ask: {
          label: "La richiesta",
          cue: "Che cosa ti serve da loro, ed entro quando.",
        },
      },
    },
    scqa: {
      title: "Situazione, Complicazione, Domanda, Risposta",
      bestFor: "Proporre un'idea che ha bisogno di contesto",
      beats: {
        situation: {
          label: "Situazione",
          cue: "Ciò su cui tutti sono già d'accordo.",
        },
        complication: {
          label: "Complicazione",
          cue: "Che cosa è cambiato, o che cosa non va.",
        },
        question: { label: "Domanda", cue: "La domanda che ne nasce." },
        answer: {
          label: "Risposta",
          cue: "La tua idea, e perché risponde alla domanda.",
        },
      },
    },
    por: {
      title: "Problema, Opzioni, Raccomandazione",
      bestFor: "Proposte e richieste di decisione",
      beats: {
        problem: { label: "Problema", cue: "Il problema e quanto costa." },
        options: {
          label: "Opzioni",
          cue: "Due o tre opzioni, valutate con onestà.",
        },
        recommendation: {
          label: "Raccomandazione",
          cue: "Quale, perché, e che cosa ti serve.",
        },
      },
    },
    pyramid: {
      title: "Prima la risposta, poi gli argomenti raggruppati",
      bestFor: "Argomentazioni basate su prove",
      beats: {
        answer: { label: "Risposta", cue: "La tua conclusione in una frase." },
        supports: {
          label: "Tre argomenti",
          cue: "Annuncia subito i tre motivi.",
        },
        evidence: {
          label: "Prove",
          cue: "Sostieni ognuno con un fatto o un esempio.",
        },
      },
    },
    wsn: {
      title: "Cosa, E quindi, E adesso",
      bestFor: "Notizie, dati e retrospettive",
      beats: {
        what: { label: "Cosa", cue: "Il fatto, detto in modo semplice." },
        "so-what": {
          label: "E quindi",
          cue: "Perché conta per questo pubblico.",
        },
        "now-what": { label: "E adesso", cue: "Il prossimo passo." },
      },
    },
    tennis: {
      title: "Rispondi, aggiungi un dettaglio, ripassa la palla",
      bestFor: "Due chiacchiere",
      beats: {
        answer: { label: "Risposta", cue: "Rispondi alla domanda." },
        detail: {
          label: "Dettaglio",
          cue: "Aggiungi un dettaglio a cui l'altro possa agganciarsi.",
        },
        question: {
          label: "Ripassa la palla",
          cue: "Chiudi con una domanda per l'altro.",
        },
      },
    },
  },
  workouts: {
    standup: {
      title: "Riscaldamento prima dello stand-up",
      blurb:
        "Due chiacchiere, un aggiornamento con il gergo giusto, e dire bene «non lo so».",
      steps: ["Due chiacchiere", "Una frase in gergo", "Dire «non lo so»"],
    },
    "pitch-prep": {
      title: "Preparare un pitch",
      blurb: "Apri con il punto, presenta al CFO, poi resisti sulla graticola.",
      steps: ["Apri con il punto", "Presenta al CFO", "Sulla graticola"],
    },
    "tough-room": {
      title: "Pubblico difficile",
      blurb:
        "Dissentire con garbo, difendere il perimetro del progetto e dare una brutta notizia senza nasconderla.",
      steps: [
        "Dissentire con garbo",
        "Difendere il perimetro",
        "Dare una brutta notizia",
      ],
    },
    "interview-morning": {
      title: "Mattina del colloquio",
      blurb: "Parlami di te, una storia comportamentale e le domande finali.",
      steps: ["Parlare di te", "Una storia comportamentale", "Domande finali"],
    },
    "table-topics": {
      title: "Temi improvvisati",
      blurb:
        "Tre temi a caso, novanta secondi ciascuno, come in un club di public speaking.",
      steps: ["Primo tema", "Secondo tema", "Terzo tema"],
    },
    accordion: {
      title: "La fisarmonica",
      blurb:
        "Un tema tre volte: due minuti, poi uno, poi quindici secondi. Così trovi il tuo vero punto.",
      steps: ["Due minuti", "Un minuto", "Quindici secondi"],
    },
  },
};

const analysis: LanguageData = {
  fillers: [
    "ehm",
    "eh",
    "mmh",
    "cioè",
    "tipo",
    "praticamente",
    "insomma",
    "diciamo",
    "boh",
    "come dire",
  ],
  hedges: [
    "penso che",
    "credo che",
    "forse",
    "magari",
    "probabilmente",
    "mi sembra",
    "direi",
    "in un certo senso",
    "più o meno",
    "un po'",
  ],
  pointCues: [
    "propongo",
    "la mia proposta",
    "consiglio di",
    "suggerisco",
    "dovremmo",
    "secondo me",
    "la risposta è",
    "in breve",
    "in sintesi",
    "il punto è",
    "sono convinto che",
    "sì perché",
    "no perché",
  ],
  askCues: [
    "ho bisogno",
    "abbiamo bisogno",
    "mi serve",
    "ci serve",
    "vi chiedo",
    "la mia richiesta",
    "approvare",
    "approvazione",
    "una decisione",
    "via libera",
    "possiamo",
    "potreste",
  ],
  questionBack: [
    "e tu",
    "e lei",
    "e voi",
    "anche tu",
    "tu hai mai",
    "lei ha mai",
    "che ne pensi",
    "tu che dici",
    "a te piace",
    "e da te",
  ],
};

type Row = readonly [Difficulty, string];

/** Numbered rows, so an id never shifts when a prompt is retired. */
function deck(category: string, rows: Readonly<Record<number, Row>>): Prompt[] {
  return Object.entries(rows).map(([n, [difficulty, text]]) => ({
    kind: "prompt",
    id: `it.rnd.${category}.${n.padStart(3, "0")}`,
    lang: "it",
    mode: "random",
    category,
    difficulty,
    text,
  }));
}

const topics: Prompt[] = [
  ...deck("general", {
    1: ["easy", "Qual è il posto, oltre a casa tua, dove ti senti a casa?"],
    2: ["easy", "Che cosa rende perfetta una domenica?"],
    3: ["medium", "È giusto vivere con i genitori fino a trent'anni?"],
    4: ["medium", "Il dialetto andrebbe insegnato a scuola?"],
    5: [
      "medium",
      "Quale abitudine italiana dovrebbe copiare il resto del mondo?",
    ],
    6: ["hard", "La puntualità è una forma di rispetto o una fissazione?"],
    7: ["hard", "Si può essere felici senza ambizione?"],
  }),
  ...deck("hot", {
    1: ["easy", "Le riunioni prima delle dieci dovrebbero essere vietate."],
    2: [
      "easy",
      "Un messaggio vocale di tre minuti è una forma di maleducazione.",
    ],
    3: ["medium", "Andare in ferie ad agosto è una pessima idea."],
    4: ["medium", "Lo smart working funziona meglio dell'ufficio."],
    5: ["medium", "Dare del tu al capo dovrebbe essere normale."],
    6: ["hard", "In Italia si dà troppo peso al titolo di studio."],
    7: ["hard", "Il posto fisso non è più un sogno, ma una trappola."],
  }),
  ...deck("worst", {
    1: [
      "easy",
      "Difendi questa tesi: il lunedì è il giorno più bello della settimana.",
    ],
    2: [
      "easy",
      "Difendi questa tesi: la sveglia alle cinque dovrebbe essere obbligatoria.",
    ],
    3: [
      "medium",
      "Difendi questa tesi: il gruppo WhatsApp del condominio è il miglior social network.",
    ],
    4: [
      "medium",
      "Difendi questa tesi: le vacanze dovrebbero durare al massimo tre giorni.",
    ],
    5: [
      "medium",
      "Difendi questa tesi: il traffico dell'ora di punta è un momento di relax.",
    ],
    6: [
      "hard",
      "Difendi questa tesi: chi arriva ultimo in ufficio dovrebbe guadagnare di più.",
    ],
    7: [
      "hard",
      "Difendi questa tesi: bisognerebbe rispondere a ogni messaggio entro un minuto.",
    ],
  }),
  ...deck("eli5", {
    1: ["easy", "Spiega a un bambino di 5 anni perché la Luna cambia forma."],
    2: ["easy", "Spiega a un bambino di 5 anni come nasce l'arcobaleno."],
    3: [
      "medium",
      "Spiega a un bambino di 5 anni perché la pasta diventa morbida quando cuoce.",
    ],
    4: ["medium", "Spiega a un bambino di 5 anni che cos'è un mutuo."],
    5: [
      "medium",
      "Spiega a un bambino di 5 anni come funziona un vulcano come l'Etna.",
    ],
    6: [
      "hard",
      "Spiega a un bambino di 5 anni perché il caffè al bar costa più di una volta.",
    ],
    7: ["hard", "Spiega a un bambino di 5 anni che cos'è la Borsa."],
  }),
  ...deck("roast", {
    1: ["easy", "Stronca il gruppo WhatsApp dei genitori della classe."],
    2: ["easy", "Stronca i monopattini elettrici."],
    3: ["medium", "Stronca la riunione che poteva essere una mail."],
    4: ["medium", "Stronca l'aperitivo da quindici euro con tre patatine."],
    5: ["medium", "Stronca i banner dei cookie su ogni sito."],
    6: ["hard", "Stronca la moda dei corsi di crescita personale."],
    7: ["hard", "Stronca il mito del «lavoro dei sogni»."],
  }),
  ...deck("pitch", {
    1: [
      "easy",
      "Presenta un'app che ti dice quale bar ha ancora il cornetto caldo.",
    ],
    2: ["easy", "Presenta un gadget che impedisce alla moka di traboccare."],
    3: [
      "medium",
      "Presenta un servizio che rende i traslochi meno stressanti.",
    ],
    4: [
      "medium",
      "Presenta un'idea per riportare i giovani a vivere nei borghi.",
    ],
    5: [
      "medium",
      "Presenta un'app per organizzare la cena di classe senza cento messaggi.",
    ],
    6: [
      "hard",
      "Presenta un'attività che aiuta le botteghe artigiane a vendere online, e spiega come guadagna.",
    ],
    7: [
      "hard",
      "Presenta un modo nuovo per ridurre lo spreco nelle mense, e spiega chi paga.",
    ],
  }),
  ...deck("money", {
    1: ["easy", "Qual è l'acquisto di cui non ti pentirai mai?"],
    2: ["easy", "Il salvadanaio serve ancora a qualcosa?"],
    3: ["medium", "È giusto parlare del proprio stipendio con i colleghi?"],
    4: ["medium", "Meglio comprare casa o restare in affitto tutta la vita?"],
    5: ["medium", "La tredicesima va spesa o messa da parte?"],
    6: ["hard", "La paghetta ai figli va guadagnata con le faccende di casa?"],
    7: ["hard", "I soldi fanno la felicità, o solo la comodità?"],
  }),
  ...deck("tech", {
    1: ["easy", "Quale app non riusciresti proprio a cancellare?"],
    2: ["easy", "Il telefono a tavola: sì o no?"],
    3: [
      "medium",
      "I bambini dovrebbero avere uno smartphone prima delle medie?",
    ],
    4: ["medium", "Gli assistenti vocali ci rendono più pigri?"],
    5: [
      "medium",
      "Il navigatore ci ha fatto perdere il senso dell'orientamento?",
    ],
    6: ["hard", "Un'intelligenza artificiale può essere davvero creativa?"],
    7: [
      "hard",
      "Dovremmo avere il diritto di ignorare le mail di lavoro dopo cena?",
    ],
  }),
  ...deck("wyr", {
    1: ["easy", "Preferiresti rinunciare per sempre alla pizza o alla pasta?"],
    2: ["easy", "Preferiresti le vacanze al mare o in montagna?"],
    3: [
      "easy",
      "Preferiresti parlare con gli animali o capire tutte le lingue?",
    ],
    4: [
      "medium",
      "Preferiresti un lavoro appassionante e pagato poco o un lavoro noioso e pagato benissimo?",
    ],
    5: [
      "medium",
      "Preferiresti vivere in una grande città senza auto o in un borgo senza internet?",
    ],
    6: [
      "medium",
      "Preferiresti essere sempre dieci minuti in anticipo o sempre cinque minuti in ritardo?",
    ],
    7: [
      "hard",
      "Preferiresti rivivere per sempre lo stesso giorno perfetto o non sapere mai che cosa succederà domani?",
    ],
  }),
  ...deck("hypo", {
    1: [
      "easy",
      "Se potessi aprire un negozio sotto casa, che cosa venderesti?",
    ],
    2: [
      "easy",
      "Se il tuo animale domestico potesse parlare per un giorno, che cosa direbbe?",
    ],
    3: [
      "medium",
      "Se la settimana lavorativa fosse di quattro giorni, come useresti il quinto?",
    ],
    4: [
      "medium",
      "Se dovessi vivere un anno in un'altra regione d'Italia, quale sceglieresti?",
    ],
    5: [
      "medium",
      "Se internet sparisse per un mese, che cosa ti mancherebbe davvero?",
    ],
    6: [
      "hard",
      "Se per un anno non si potesse comprare niente di nuovo, come cambierebbe la tua vita?",
    ],
    7: ["hard", "Se potessi cancellare un solo ricordo, lo faresti?"],
  }),
  ...deck("makan", {
    1: ["easy", "Pizza napoletana o pizza romana: quale merita la corona?"],
    2: ["easy", "Arancino o arancina: chi ha ragione?"],
    3: [
      "medium",
      "Il cappuccino dopo pranzo: crimine culinario o libertà personale?",
    ],
    4: ["medium", "La carbonara con la panna: va perdonata o condannata?"],
    5: ["medium", "Spezzare gli spaghetti prima di buttarli: mai o a volte?"],
    6: [
      "hard",
      "Le ricette della nonna vanno difese così come sono o possono cambiare?",
    ],
    7: [
      "hard",
      "È giusto che una margherita in pizzeria costi più di dieci euro?",
    ],
  }),
  ...deck("story", {
    1: ["easy", "Racconta il regalo più strano che hai mai ricevuto."],
    2: ["easy", "Racconta un pranzo di famiglia che non dimenticherai."],
    3: [
      "medium",
      "Racconta una volta in cui ti sei perso, e che cosa hai scoperto.",
    ],
    4: [
      "medium",
      "Racconta il tuo primo giorno in un nuovo lavoro o in una nuova scuola.",
    ],
    5: ["medium", "Racconta una volta in cui uno sconosciuto ti ha sorpreso."],
    6: [
      "hard",
      "Racconta una scelta che ha cambiato la direzione della tua vita.",
    ],
    7: ["hard", "Racconta un errore di cui oggi sei contento."],
  }),
];

const curveballs: string[] = [
  "Puoi fare un esempio concreto?",
  "Qual è l'argomento più forte contro la tua tesi?",
  "Che cosa ti farebbe cambiare idea?",
  "Se dovessi riassumerlo in una frase, che cosa diresti?",
  "Chi non sarebbe d'accordo con te, e perché?",
  "Avresti detto la stessa cosa cinque anni fa?",
  "Vale ovunque o solo qui da noi?",
  "Qual è l'unica cosa che vuoi che ci ricordiamo?",
  "C'è un esempio che smentisce il tuo ragionamento?",
  "In pratica, che cosa faresti domani mattina?",
  "Se ti sbagli, chi ne paga le conseguenze?",
  "Come lo spiegheresti a qualcuno di scettico?",
];

export const pack: LangPack = {
  lang: "it",
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
