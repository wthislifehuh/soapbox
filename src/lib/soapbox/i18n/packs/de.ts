/**
 * Deutsch. Written for German speakers across Germany, Austria and
 * Switzerland: informal "du", the way a coach talks to one person, and a
 * Random deck of its own rather than a translation of the English one.
 *
 * "Beliebtes auseinandernehmen" prompts roast things, habits and trends,
 * never people or groups.
 */

import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack } from "../pack";

const lang = "de" as const;

function spoken(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} ${s === 1 ? "Sekunde" : "Sekunden"}`;
  const m = s / 60;
  return `${m} ${m === 1 ? "Minute" : "Minuten"}`;
}

function short(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "keine";
  if (s < 60 || s % 60 !== 0) return `${s} s`;
  return `${s / 60} min`;
}

/** "1 Runde", "3 Runden": singular only for exactly one. */
const n1 = (n: number, one: string, many: string): string =>
  `${n} ${n === 1 ? one : many}`;

const strings: Strings = {
  lang,
  modes: {
    random: "Zufall",
    interview: "Interview",
    vocab: "Vokabeln",
    research: "Recherche",
    corporate: "Büro",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Übungsmodus",
    themeTo: (dark) => `Zum ${dark ? "hellen" : "dunklen"} Design wechseln`,
    langLabel: "Sprache",
    lookTo: (toHouse) =>
      toHouse ? "Zum Katzenhaus-Look wechseln" : "Zum klassischen Look wechseln",
    lookShort: (toHouse) => (toHouse ? "Katzenhaus" : "klassischer Look"),
  },
  duration: { spoken, short },
  filters: {
    legend: "Filter",
    timingLegend: "Zeit",
    topic: "Thema",
    track: "Bereich",
    level: "Niveau",
    role: "Rolle",
    words: "Wörter",
    meeting: "Meeting",
    register: "Register",
    audience: "Publikum",
    structure: "Struktur",
    anything: "Alles",
    any: "Egal",
    auto: "Empfohlen",
    difficulty: { easy: "Leicht", medium: "Mittel", hard: "Schwer" },
    research: "Recherche",
    think: "Denken",
    speak: "Sprechen",
    relaxed: {
      difficulty:
        "Auf diesem Niveau gibt es hier noch nichts, also sind alle Niveaus dabei.",
      role: "In diesem Bereich gibt es keine Fragen für diese Rolle, also sind alle Rollen dabei.",
      register:
        "In diesem Register gibt es noch nichts, also sind alle Register dabei.",
    },
    englishCards: "Diese Karten gibt es vorerst nur auf Englisch.",
  },
  options: {
    followUps: "Nachfragen",
    typeInstead: "Lieber tippen",
    voice: "Stimme",
    on: "an",
    off: "aus",
  },
  clock: {
    ready: "Bereit",
    research: "Recherche",
    think: "Denken",
    speak: "Sprechen",
    followUp: "Antwort",
    paused: "Pausiert",
    spokeFor: "Gesprochen",
    of: (t) => `von ${t}`,
    over: (by) => `+${by} drüber`,
    stoppedEarly: "früher gestoppt",
    finish: {
      short: "etwas kurz",
      "on-time": "genau in der Zeit",
      over: "überzogen",
    },
  },
  lights: {
    none: "Weiter so",
    green: "Grün: Du hast genug gesagt",
    amber: "Gelb: Komm langsam zum Schluss",
    red: "Rot: Zeit ist um",
    ready: "Bereit",
    prep: "Recherchezeit",
    think: "Denkzeit",
    followUp: "Nachfrage",
    done: "Fertig",
  },
  actions: {
    spin: "Drehen",
    start: (ms) => `Los: ${spoken(ms)} nachdenken`,
    startResearch: (ms) => `Los: ${spoken(ms)} recherchieren`,
    startSpeaking: "Jetzt sprechen",
    spinAgain: "Nochmal drehen",
    readyToThink: "Genug gelesen",
    readyToSpeak: "Bereit, ich lege los",
    pause: "Pause",
    resume: "Weiter",
    stop: "Stopp",
    done: "Fertig",
    answered: "Beantwortet",
    sameAgain: "Gleiches Thema nochmal",
    nextRep: (label) => `Weiter: ${label}`,
    finishWorkout: "Workout beenden",
  },
  reel: {
    loading: "Stapel wird geladen…",
    placeholder: "Zieh am Hebel oder drück die Leertaste.",
    placeholderTouch: (spin) => `Zieh am Hebel oder tipp auf „${spin}“.`,
    lever: "Am Hebel ziehen für ein neues Thema",
  },
  custom: {
    plus: "Eigenen Modus erstellen",
    heading: "Deine Modi",
    intro:
      "Stell einen Stapel mit deinen eigenen Themen zusammen, etwa für eine mündliche Prüfung oder eine Verständnisabfrage, und teil ihn per Link. Wird in diesem Browser gespeichert; nichts wird hochgeladen.",
    empty: "Noch keine Modi. Fang bei null an oder mit einer Vorlage.",
    create: "Modus erstellen",
    templates: "Mit einer Vorlage starten",
    templateNote:
      "Übungsstapel im Stil gängiger Prüfungen, kein offizielles Material.",
    importFile: "Datei importieren",
    importFailed: "Diese Datei ist kein Soapbox-Modus.",
    close: "Schließen",
    open: "Öffnen",
    edit: "Bearbeiten",
    share: "Teilen",
    remove: "Löschen",
    removeConfirm: (title) => `„${title}“ aus diesem Browser löschen?`,
    topicCount: (n) => n1(n, "Thema", "Themen"),
    newTitle: "Neuer Modus",
    editTitle: "Modus bearbeiten",
    title: "Titel",
    titlePlaceholder: "z. B. Mündliche Prüfung, 10. Klasse",
    topics: "Themen",
    topicsHint:
      "Ein Thema pro Zeile. Beginn eine Zeile mit „-“, um unter dem Thema darüber einen Stichpunkt hinzuzufügen.",
    topicsPlaceholder:
      "Beschreib einen Ort, den du gern besuchen würdest.\n- wo er liegt\n- warum du hinwillst\nErklär Rekursion jemandem, der gerade programmieren lernt.",
    followUps: "Nachfragen",
    followUpsHint: "Optional. Eine pro Zeile, gestellt nach dem Vortrag.",
    ask: "Nach jedem Vortrag nachfragen",
    framework: "Vorgeschlagene Struktur",
    noFramework: "Keine",
    design: "Design",
    designs: { notebook: "Heft", stage: "Bühne", agenda: "Agenda" },
    designHints: {
      notebook: "Eine linierte Seite. Gut für mündliche Prüfungen.",
      stage: "Drehen und sprechen, wie bei Zufall.",
      agenda: "Eine Meeting-Agenda, für Präsentationen.",
    },
    topicLang: "Sprache der Themen",
    save: "Speichern und öffnen",
    cancel: "Abbrechen",
    needTopic: "Füg mindestens ein Thema hinzu.",
    shareHeading: (title) => `„${title}“ teilen`,
    shareIntro:
      "Jeder mit diesem Link kann den Modus öffnen. Die Themen stecken im Link selbst, deshalb landen sie nie auf unserem Server.",
    copyLink: "Link kopieren",
    copied: "Link kopiert.",
    download: "Datei herunterladen",
    qr: "QR-Code fürs Klassenzimmer",
    qrTooLong:
      "Zu viele Themen für einen QR-Code. Teil lieber den Link oder die Datei.",
    editNote:
      "Wenn du den Modus bearbeitest, entsteht ein neuer Link; alte Links behalten die alten Themen.",
    sharedBanner:
      "Ein Modus, den jemand mit dir geteilt hat. Die Themen stammen von dieser Person, nicht von joeee.dev.",
    saveShared: "Zu meinen Modi hinzufügen",
    savedShared: "Zu deinen Modi hinzugefügt.",
    tab: (title) => `Dein Modus: ${title}`,
  },
  focus: {
    notes: "Notizen",
    notesHint: "Optional: Notier dir die Punkte, die du ansprechen willst.",
    region: "Runde läuft",
    voiceStart: "Fang an zu sprechen, dann wechselt die Uhr zu deinem Vortrag.",
  },
  setup: {
    settings: "Einstellungen",
    on: (n) => (n === 0 ? "alle aus" : `${n} an`),
    adjust: "Anpassen",
    done: "Fertig",
    during: "Während der Runde",
    capture: "Aufnahme und Transkript",
  },
  steps: {
    label: "So geht's",
    spin: "Thema auslosen",
    think: (ms) => `${spoken(ms)} nachdenken`,
    noThink: "Direkt loslegen",
    speak: (ms) => `${spoken(ms)} sprechen`,
  },
  notes: {
    lever: "am Hebel ziehen",
    ribbon: "am Band ziehen",
    agenda: "ziehen für den nächsten Punkt",
  },
  agenda: {
    title: "Agenda",
    length: "Dauer",
    attending: "Dabei",
    you: "Du",
    topic: "Thema",
    structure: "Struktur",
    time: "Zeit",
  },
  detail: {
    jargon: "Jargon",
    move: "Meeting-Kniff",
    means: "Bedeutet",
    plain: "Auf gut Deutsch",
    sayWhen: "Sag es, wenn",
    dontWhen: "Lieber nicht, wenn",
    travels: "Passt zu",
    firm: "Bestimmt",
    neutral: "Neutral",
    soft: "Sanft",
    mistake: "Häufiger Fehler",
    useWord: (w, t) =>
      `Bau „${w}“ innerhalb von ${t} ganz natürlich ein: in eine Geschichte, eine Meinung, egal was.`,
    useTerm: (t) => `Verwende „${t}“.`,
    pitchTask: (t) =>
      `Pitch es in ${t}. Sag zuerst deine Empfehlung und schließ mit dem, was du brauchst.`,
    hotseatTask: (t) =>
      `Vertritt diese Position ${t} lang. Du wirst unterbrochen: Antworte und komm dann auf deinen Punkt zurück.`,
    smalltalkTask: (t) =>
      `Antworte, bring ein Detail ein, auf das man eingehen kann, und stell eine Gegenfrage. Etwa ${t}.`,
    // The page lowercases the lens, so the audience lenses below avoid nouns.
    speakingTo: (who, lens) => `Publikum: ${who} – ${lens}.`,
    pronounce: (w) => `„${w}“ anhören`,
  },
  followUp: {
    heading: "Nachfrage",
    of: (i, n) => `Nachfrage ${i} von ${n}`,
    interruption: "Unterbrechung",
    answerIn: (t) => `Antworte in ${t}.`,
    backToPoint: "Antworte, dann komm auf deinen Punkt zurück.",
  },
  pitch: {
    ownToggle: "Lieber meine eigene Idee pitchen",
    ownLabel: "Deine Idee in einem Satz",
    ownHint: "Bleibt auf dieser Seite. Wird nie gespeichert oder verschickt.",
    ownUse: "Das pitchen",
    ownClear: "Zurück zum Stapel",
    ownTag: "Deine Idee",
    outline: "Gliederung",
    outlineHint:
      "Ein paar Stichworte pro Kasten, während du nachdenkst. Optional.",
  },
  research: {
    heading: "Recherchenotizen",
    hint: "Wird beim Tippen auf diesem Gerät gespeichert.",
    claim: "These",
    support: (n) => `Argument ${n}`,
    counter: "Stärkstes Gegenargument",
    close: "Schluss",
    cues: "Spickzettel",
    cuesHint:
      "Bis zu fünf Stichworte. Nur die bleiben beim Sprechen auf dem Bildschirm.",
    cueCard: "Dein Spickzettel",
    cueAdd: "Hinzufügen",
    cueRemove: (c) => `„${c}“ entfernen`,
    noCues: "Noch keine Stichworte. Schreib vor dem Sprechen ein paar auf.",
    saved: "Gespeichert",
  },
  silent: {
    label: "Deine Antwort",
    hint: "Schreib so, wie du es sagen würdest.",
    wrote: (n) => `Du hast ${n1(n, "Wort", "Wörter")} geschrieben`,
  },
  workouts: {
    open: "Workouts",
    close: "Workouts schließen",
    heading: "Workouts",
    intro: "Ein paar Runden am Stück, für die zehn Minuten vor dem Ernstfall.",
    start: "Los",
    reps: (n) => n1(n, "Runde", "Runden"),
    progress: (title, step, total) => `${title}: Runde ${step} von ${total}`,
    quit: "Workout abbrechen",
    done: (title) => `${title} geschafft.`,
  },
  voice: {
    record: "Aufnehmen",
    transcript: "Live-Transkript",
    buzzer: "Füllwortzähler",
    recordHint: "Der Ton bleibt auf diesem Gerät. Nichts wird hochgeladen.",
    transcriptHint:
      "Das Live-Transkript nutzt die Spracherkennung deines Browsers. In Chrome verarbeitet Google den Ton.",
    transcriptUnsupported:
      "Dieser Browser hat keine Spracherkennung, deshalb fehlen Tempo und Füllwörter. Pausen funktionieren beim Aufnehmen trotzdem.",
    recordUnsupported: "Dieser Browser kann hier keinen Ton aufnehmen.",
    micDenied:
      "Das Mikrofon ist blockiert. Erlaube es in der Adressleiste, um aufzunehmen.",
    micUnavailable: "Kein Mikrofon gefunden.",
    transcriptDenied:
      "Die Spracherkennung wurde blockiert, deshalb gibt es für diese Runde kein Transkript.",
    network:
      "Die Spracherkennung war nicht erreichbar; das Transkript ist vielleicht unvollständig.",
    level: "Eingangspegel",
    fillersLive: (n) => `${n1(n, "Füllwort", "Füllwörter")} bisher`,
  },
  review: {
    heading: "Wie es lief",
    heuristic:
      "Gezählt, nicht bewertet. Alles mit „sieht so aus“ ist eine Vermutung anhand der Wörter.",
    firstWord: "Erstes Wort",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "ein schneller Start"
        : ms <= 6_000
          ? "ein ruhiger Start"
          : "ein langsamer Start: Sag den ersten Satz, bevor er perfekt ist",
    pauses: "Pausen",
    pausesNote: (n, longest) =>
      `${n} länger als eine Sekunde; die längste: ${longest}`,
    noPauses: "keine länger als eine Sekunde",
    pace: "Tempo",
    wpm: (n) => `${n} Wörter pro Minute`,
    paceNote: {
      slow: "eher langsam",
      steady: "wie im Gespräch",
      fast: "schnell: Mach nach deinem Kernpunkt eine Pause",
    },
    fillers: "Füllwörter",
    fillersNone: "keine gehört",
    fillersMs:
      "Wörter, auf die du dich gestützt hast (im Malaiischen kein Fehler, nur gut zu wissen)",
    hedges: "Weichmacher",
    point: "Kernaussage zuerst",
    pointYes: "Sieht so aus, als hättest du deinen Punkt früh gebracht.",
    pointNo:
      "Sieht so aus, als käme der Punkt spät. Fang das nächste Mal damit an.",
    ask: "Die Bitte",
    askYes: "Sieht so aus, als hättest du mit einer klaren Bitte geendet.",
    askNo: "Sieht so aus, als fehlte am Ende eine klare Bitte.",
    questionBack: "Zurückspielen",
    questionYes: "Sieht so aus, als hättest du das Gespräch zurückgespielt.",
    questionNo: "Sieht so aus, als hättest du keine Gegenfrage gestellt.",
    term: "Zielwort",
    termUsed: (term, where) => `Du hast „${term}“ ${where} verwendet.`,
    termMissed: (term) => `„${term}“ kam nicht vor.`,
    where: { early: "früh", middle: "in der Mitte", late: "gegen Ende" },
    jargon: "Jargon",
    jargonNote: (n, perMin) =>
      `${n1(n, "Buzzword", "Buzzwords")}, ${String(perMin).replace(".", ",")} pro Minute`,
    jargonWarn:
      "Das ist viel. Sag das nächste Mal eins davon in einfachen Worten.",
    transcript: "Transkript",
    typed: "Was du getippt hast",
    playback: "Deine Aufnahme",
    download: "Herunterladen",
    nothing:
      "Schalte Aufnehmen oder Live-Transkript ein, dann siehst du hier Tempo, Pausen und Füllwörter.",
  },
  progress: {
    open: "Fortschritt",
    close: "Fortschritt schließen",
    heading: "Fortschritt",
    intro: (n) =>
      `${n1(n, "Runde", "Runden")} bisher. Dieses Protokoll bleibt auf diesem Gerät.`,
    empty: "Schließ eine Runde ab, dann landet sie hier.",
    firstWord: "Erstes Wort",
    pace: "Tempo",
    fillers: "Füllwörter pro Minute",
    onTime: "In der Zeit fertig",
    latest: "zuletzt",
    usual: "üblich",
    lowerBetter: "Weniger ist besser.",
    band: "Der schattierte Bereich ist ein ruhiges Tempo.",
    needsRecord: "Schalte Aufnehmen ein, um das zu verfolgen.",
    needsTranscript: "Schalte das Live-Transkript ein, um das zu verfolgen.",
    onTimeNote: (n, total) => `${n} der letzten ${total} in der Zeit.`,
    finish: { short: "zu kurz", "on-time": "in der Zeit", over: "drüber" },
    trail: (label, values) => `${label}, vom ältesten zum neuesten: ${values}`,
    clear: "Meine Daten löschen",
    clearWarn:
      "Damit vergisst dieses Gerät deinen Fortschritt, deine Serie, deine Recherchenotizen und deine Einstellungen. Das lässt sich nicht rückgängig machen.",
    clearYes: "Ja, löschen",
    clearNo: "Behalten",
    cleared:
      "Gelöscht. Fortschritt, Serie und Notizen sind von diesem Gerät verschwunden, und die Einstellungen sind zurückgesetzt.",
    measure: "Messwert",
    lastReps: "Letzte 20 Runden",
  },
  daily: {
    open: "Soapbox des Tages",
    strip: (day) => `Soapbox des Tages, ${day}. Heute dasselbe Thema für alle.`,
    streak: (n) => `Serie: ${n1(n, "Tag", "Tage")}`,
    best: (n) => `Rekord ${n}`,
    days: (n) => `${n1(n, "Tag", "Tage")} in Folge`,
    doneToday: "Heute erledigt",
    notYet: "Heute noch offen",
    leave: "Tagesthema verlassen",
  },
  receipt: {
    save: "Karte speichern",
    making: "Karte wird erstellt…",
    saved: "Karte gespeichert.",
    shared: "Karte geteilt.",
    failed: "In diesem Browser ließ sich die Karte nicht erstellen.",
    kicker: (stamp) => `Rundenkarte · ${stamp}`,
    dailyKicker: (day) => `Soapbox des Tages · ${day}`,
    spoke: "Gesprochen",
    of: (spoke, target) => `${spoke} von ${target}`,
    finish: "Abschluss",
    firstWord: "Erstes Wort",
    pace: "Tempo",
    fillers: "Füllwörter",
    streak: "Serie",
    yourTurn: "Gleiches Thema, du bist dran:",
    tagline: "spontan auf den Punkt",
    fileName: "soapbox-karte",
  },
  coach: {
    open: "Coach",
    close: "Coach-Einstellungen schließen",
    heading: "Coach",
    lead: "Hol dir deinen eigenen Sprechcoach.",
    what: "Nach einer Runde liest der Coach, was du gesagt hast. Zurück bekommst du Grammatikkorrekturen, was dich deine Füllwörter und Weichmacher kosten, wie ausgewogen deine Rede vom Einstieg bis zum Schluss war, und eine straffere Fassung fürs nächste Mal.",
    stepsLabel: "So geht's",
    steps: [
      "Wähl einen Anbieter, hol dir dort einen API-Schlüssel und füg ihn ein.",
      "Mach eine Runde mit eingeschaltetem Live-Transkript oder tipp deine Antwort.",
      "Drück unter der Auswertung auf „Coach fragen“.",
    ],
    privacy:
      "Er läuft über deinen eigenen Schlüssel, direkt von diesem Browser zum Anbieter. joeee.dev sieht weder den Schlüssel noch deine Worte, und der Ton verlässt nie dein Gerät.",
    provider: "Anbieter",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "API-Schlüssel",
    keyPlaceholder: "Schlüssel einfügen",
    keyHeld: (remembered) =>
      remembered
        ? "Auf diesem Gerät ist ein Schlüssel gespeichert."
        : "Ein Schlüssel ist nur für diesen Besuch hinterlegt.",
    getKey: "Schlüssel holen",
    safeKey: {
      gemini:
        "Am besten: ein Schlüssel, der auf die Generative Language API und auf joeee.dev beschränkt ist.",
      anthropic:
        "Am besten: ein Schlüssel in einem Workspace mit Ausgabenlimit.",
      openai: "Am besten: ein Projektschlüssel mit Budget.",
    },
    remember: "Auf diesem Gerät merken",
    rememberWarn:
      "Jeder mit Zugriff auf diesen Browser kann ihn lesen. Nimm einen Schlüssel mit Ausgabenlimit.",
    check: "Schlüssel prüfen",
    checking: "Wird geprüft…",
    ready: (n) =>
      `Der Schlüssel funktioniert. ${n1(n, "Modell", "Modelle")} zur Auswahl.`,
    forget: "Schlüssel vergessen",
    forgotten: "Schlüssel gelöscht.",
    model: "Modell",
    chooseModel: "Modell wählen",
    customModel: "Oder eine Modell-ID eingeben",
    suggested: "empfohlen",
    cheap: "günstiger",
    claudeCost:
      "Etwa 0,02–0,03 $ pro Runde mit Opus 5, 0,01 $ mit Sonnet 5, 0,005 $ mit Haiku 4.5, bezahlt über deinen Schlüssel.",
    pricing: "Preise",
    errors: {
      "bad-key":
        "Dieser Schlüssel wurde nicht akzeptiert. Prüf ihn und versuch es nochmal.",
      "no-access":
        "Der Schlüssel funktioniert, hat aber keinen Zugriff auf passende Modelle.",
      model:
        "Dieses Modell ist für diesen Schlüssel nicht verfügbar. Wähl ein anderes.",
      "rate-limit":
        "Dein Anbieter bremst diesen Schlüssel gerade. Warte eine Minute und versuch es nochmal.",
      credit: "Das Konto hinter diesem Schlüssel hat kein Guthaben mehr.",
      network:
        "Der Anbieter ist von diesem Browser aus nicht erreichbar. Prüf deine Verbindung oder einen Blocker.",
      timeout:
        "Der Anbieter hat länger als 30 Sekunden gebraucht. Versuch es nochmal.",
      refused: "Das Modell wollte darauf nicht antworten.",
      shape:
        "Der Coach hat in einem Format geantwortet, das wir nicht lesen konnten.",
      unknown: "Beim Anbieter ist etwas schiefgegangen. Versuch es nochmal.",
    },
    ask: "Coach fragen",
    asking: "Der Coach liest…",
    retry: "Nochmal versuchen",
    settings: "Coach-Einstellungen",
    needsWords:
      "Der Coach braucht deine Worte: Schalte das Live-Transkript ein oder tippe stattdessen.",
    needsKey:
      "Hinterleg deinen Schlüssel in den Coach-Einstellungen, um den Coach zu fragen.",
    sends: (provider) => `Schickt deine Worte, nicht den Ton, an ${provider}.`,
    capped: "Nur die ersten 1.500 Wörter werden geschickt.",
    structure: "Gerüst",
    present: "da",
    missing: "fehlt",
    pointFirst: "Kernaussage zuerst",
    theAsk: "Die Bitte",
    terms: "Das Wort",
    natural: "natürlich",
    forced: "erzwungen",
    strengths: "Hat funktioniert",
    fixes: "Nächste Runde",
    tighter: "Eine straffere Fassung",
    curveball: "Eine mögliche Nachfrage",
    from: (model) =>
      `Von ${model}. KI-Coaching kann danebenliegen; du entscheidest.`,
    askHint:
      "Grammatikkorrekturen, Tipps zu Füllwörtern und Souveränität, wie ausgewogen deine Rede war, und eine straffere Fassung.",
    grammar: "Grammatik",
    grammarNone: "Keine Grammatikfehler, die sich zu korrigieren lohnen.",
    before: "Vorher",
    after: "Nachher",
    fillerRate: "Füllwortquote",
    flagged: (n) => `${n} markiert`,
    fillersNone: "Keine Füllwörter markiert.",
    confidence: "Souveränität",
    hedgeCount: (n) => `${n} Weichmacher`,
    hedgesNone: "Keine Weichmacher. Deine Punkte saßen.",
    speechStructure: "Aufbau der Rede",
    parts: { open: "Einstieg", body: "Hauptteil", close: "Schluss" },
  },
  footer: {
    copy: "Link zu diesem Thema kopieren",
    copied: "Link kopiert",
    keys: "Tasten",
    keySpin: "Drehen",
    keyEnter: "Starten, dann weiter",
    keyEsc: "Runde stoppen",
    keyHelp: "Diese Liste ein- oder ausblenden",
    intro: "Intro ansehen",
  },
  say: {
    newPrompt: (t) => `Neues Thema: ${t}`,
    research: (t) => `Recherchezeit: ${t}.`,
    think: (t) => `Denk ${t} nach.`,
    speak: (t) => `Jetzt sprechen. Du hast ${t}.`,
    followUp: (q) => `Nachfrage: ${q}`,
    time: "Zeit ist um.",
    done: (t) => `Fertig. Du hast ${t} gesprochen.`,
    copied: "Link kopiert.",
    copyFailed:
      "Kopieren hat nicht geklappt. Der Link steht in der Adressleiste.",
  },
};

const labels: LangPack["labels"] = {
  categories: {
    "random.general": "Allgemein",
    "random.hot": "Steile Thesen",
    "random.worst": "Verteidige das Unhaltbare",
    "random.eli5": "Erklär's einem Fünfjährigen",
    "random.roast": "Beliebtes auseinandernehmen",
    "random.pitch": "Ein-Minuten-Pitch",
    "random.money": "Geld",
    "random.tech": "Technik",
    "random.wyr": "Lieber dies oder das",
    "random.hypo": "Was wäre, wenn",
    "random.makan": "Essensdebatten",
    "random.story": "Erzähl mal",
    "interview.about": "Erzähl was über dich",
    "interview.behavioural": "Verhaltensfragen",
    "interview.motivation": "Motivation",
    "interview.conflict": "Konflikte",
    "interview.failure": "Scheitern",
    "interview.leadership": "Führung",
    "interview.product": "Produktgespür",
    "interview.case": "Fallstudien und Schätzfragen",
    "interview.technical": "Erklär deine Arbeit",
    "interview.closing": "Fragen zum Schluss",
    "research.society": "Gesellschaft",
    "research.tech": "Technologie",
    "research.economy": "Wirtschaft",
    "research.environment": "Umwelt",
    "research.health": "Gesundheit",
    "research.education": "Bildung",
  },
  vocabLevels: {
    everyday: "Alltag plus",
    professional: "Beruflich",
    advanced: "Fortgeschritten",
    idiom: "Redewendungen",
  },
  drills: {
    jargon: "Jargon-Training",
    moves: "Meeting-Kniffe",
    pitch: "Pitch es",
    hotseat: "Der heiße Stuhl",
    smalltalk: "Smalltalk",
  },
  registers: {
    workhorse: {
      label: "Arbeitspferd",
      note: "Neutral und nützlich. Sag es ruhig.",
    },
    handy: { label: "Praktisch", note: "In Maßen in Ordnung." },
    buzzword: { label: "Buzzword", note: "Erkennen. Selten benutzen." },
    cringe: { label: "Peinlich", note: "Wissen, was es heißt. Nie sagen." },
  },
  roles: {
    general: "Jede Rolle",
    engineering: "Entwicklung",
    data: "Daten und KI",
    product: "Produkt",
    ops: "Betrieb und Logistik",
    sales: "Vertrieb und BD",
  },
  // Lenses are lowercased where they are shown after the audience, so they
  // are written without nouns that would lose their capital letter.
  audiences: {
    manager: {
      label: "Deine Führungskraft",
      lens: "Warum gerade jetzt, und was es uns kostet",
    },
    cfo: {
      label: "Der CFO",
      lens: "Was es kostet, wann es sich rechnet, was schiefgehen kann",
    },
    engineers: {
      label: "Das Entwicklerteam",
      lens: "Wie es funktioniert und wer es pflegt",
    },
    client: { label: "Ein Kunde", lens: "Was sich für sie ändert" },
    ceo: {
      label: "Der CEO, 30 Sekunden",
      lens: "Kurz und knapp, warum es zählt",
    },
  },
  frameworks: {
    prep: {
      title: "Punkt, Begründung, Beispiel, Punkt",
      bestFor: "Meinungen und schnelle Antworten",
      beats: {
        point: { label: "Punkt", cue: "Sag deine Antwort in einem Satz." },
        reason: { label: "Begründung", cue: "Nenn den wichtigsten Grund." },
        example: {
          label: "Beispiel",
          cue: "Mach es mit einem Beispiel konkret.",
        },
        "point-again": {
          label: "Punkt",
          cue: "Zum Schluss: Wiederhol deinen Punkt.",
        },
      },
    },
    star: {
      title: "Situation, Aufgabe, Handlung, Ergebnis",
      bestFor: "Verhaltensfragen im Interview und Geschichten",
      beats: {
        situation: {
          label: "Situation",
          cue: "Beschreib kurz die Ausgangslage.",
        },
        task: { label: "Aufgabe", cue: "Was war deine Aufgabe?" },
        action: {
          label: "Handlung",
          cue: "Was du getan hast. Sag „ich“, nicht „wir“.",
        },
        result: {
          label: "Ergebnis",
          cue: "Das Ergebnis, am besten mit einer Zahl.",
        },
      },
    },
    ppf: {
      title: "Vergangenheit, Gegenwart, Zukunft",
      bestFor: "„Erzähl was über dich“ und Entwicklungen über die Zeit",
      beats: {
        past: {
          label: "Vergangenheit",
          cue: "Wo du angefangen hast und was dich geprägt hat.",
        },
        present: {
          label: "Gegenwart",
          cue: "Was du jetzt machst und was du gut kannst.",
        },
        future: {
          label: "Zukunft",
          cue: "Wo du hinwillst, und warum hier.",
        },
      },
    },
    mece: {
      title: "Überschneidungsfrei und vollständig",
      bestFor: "Fallfragen, Schätzungen und verzwickte Probleme",
      beats: {
        frame: {
          label: "Rahmen",
          cue: "Formulier die Frage neu und nenn deinen Ansatz.",
        },
        buckets: {
          label: "Blöcke",
          cue: "Teil es in 2–4 Teile, die sich nicht überschneiden.",
        },
        walk: {
          label: "Durchgehen",
          cue: "Nimm dir jeden Teil der Reihe nach vor.",
        },
        answer: {
          label: "Antwort",
          cue: "Führ alles zu einer Antwort zusammen.",
        },
      },
    },
    bluf: {
      title: "Das Fazit zuerst",
      bestFor: "Updates an die Chefetage und volle Terminkalender",
      beats: {
        "bottom-line": {
          label: "Fazit",
          cue: "Die Entscheidung oder Kernaussage, zuerst.",
        },
        why: { label: "Warum", cue: "Zwei oder drei Gründe, nicht mehr." },
        ask: {
          label: "Die Bitte",
          cue: "Was du von ihnen brauchst, und bis wann.",
        },
      },
    },
    scqa: {
      title: "Situation, Komplikation, Frage, Antwort",
      bestFor: "Eine Idee pitchen, die Kontext braucht",
      beats: {
        situation: {
          label: "Situation",
          cue: "Worüber sich alle schon einig sind.",
        },
        complication: {
          label: "Komplikation",
          cue: "Was sich geändert hat oder schiefläuft.",
        },
        question: {
          label: "Frage",
          cue: "Die Frage, die sich daraus ergibt.",
        },
        answer: {
          label: "Antwort",
          cue: "Deine Idee, und warum sie die Frage beantwortet.",
        },
      },
    },
    por: {
      title: "Problem, Optionen, Empfehlung",
      bestFor: "Vorschläge und die Bitte um eine Entscheidung",
      beats: {
        problem: { label: "Problem", cue: "Das Problem und was es kostet." },
        options: {
          label: "Optionen",
          cue: "Zwei oder drei Optionen, ehrlich abgewogen.",
        },
        recommendation: {
          label: "Empfehlung",
          cue: "Welche, warum, und was du dafür brauchst.",
        },
      },
    },
    pyramid: {
      title: "Antwort zuerst, dann gebündelte Argumente",
      bestFor: "Argumente mit Belegen",
      beats: {
        answer: { label: "Antwort", cue: "Dein Fazit in einem Satz." },
        supports: {
          label: "Drei Stützen",
          cue: "Nenn die drei Gründe gleich vorab.",
        },
        evidence: {
          label: "Belege",
          cue: "Stütz jeden mit einem Fakt oder Beispiel.",
        },
      },
    },
    wsn: {
      title: "Was, Na und, Was jetzt",
      bestFor: "Neuigkeiten, Daten und Rückblicke",
      beats: {
        what: { label: "Was", cue: "Der Fakt, ganz schlicht." },
        "so-what": {
          label: "Na und",
          cue: "Warum es für dieses Publikum zählt.",
        },
        "now-what": { label: "Was jetzt", cue: "Der nächste Schritt." },
      },
    },
    tennis: {
      title: "Antworten, Detail ergänzen, zurückspielen",
      bestFor: "Smalltalk",
      beats: {
        answer: { label: "Antwort", cue: "Beantworte die Frage." },
        detail: {
          label: "Detail",
          cue: "Bring ein Detail ein, auf das man eingehen kann.",
        },
        question: {
          label: "Zurückspielen",
          cue: "Schließ mit einer Frage an dein Gegenüber.",
        },
      },
    },
  },
  workouts: {
    standup: {
      title: "Aufwärmen vor dem Stand-up",
      blurb:
        "Smalltalk, ein Statussatz mit dem richtigen Jargon und gut „Ich weiß es nicht“ sagen.",
      steps: ["Smalltalk", "Jargon-Satz", "„Ich weiß es nicht“ sagen"],
    },
    "pitch-prep": {
      title: "Pitch-Vorbereitung",
      blurb:
        "Mit dem Punkt einsteigen, vor dem CFO pitchen, dann auf dem heißen Stuhl standhalten.",
      steps: [
        "Mit dem Punkt einsteigen",
        "Pitch vor dem CFO",
        "Der heiße Stuhl",
      ],
    },
    "tough-room": {
      title: "Harte Runde",
      blurb:
        "Gut widersprechen, beim Umfang gegenhalten und schlechte Nachrichten überbringen, ohne sie zu verstecken.",
      steps: [
        "Gut widersprechen",
        "Beim Umfang gegenhalten",
        "Schlechte Nachrichten überbringen",
      ],
    },
    "interview-morning": {
      title: "Am Morgen des Interviews",
      blurb:
        "Erzähl was über dich, eine Verhaltensgeschichte und die Fragen am Schluss.",
      steps: ["Über dich", "Eine Verhaltensgeschichte", "Fragen zum Schluss"],
    },
    "table-topics": {
      title: "Stegreifthemen",
      blurb:
        "Drei Zufallsthemen, je neunzig Sekunden, so wie in einem Rhetorikclub.",
      steps: ["Thema eins", "Thema zwei", "Thema drei"],
    },
    accordion: {
      title: "Das Akkordeon",
      blurb:
        "Ein Thema dreimal: zwei Minuten, dann eine, dann fünfzehn Sekunden. So findest du deinen eigentlichen Punkt.",
      steps: ["Zwei Minuten", "Eine Minute", "Fünfzehn Sekunden"],
    },
  },
};

const analysis: LangPack["analysis"] = {
  // Hesitation sounds and empty fillers only. "Genau", "ne" and "oder" are
  // left out: they often do real work (agreeing, asking for agreement).
  fillers: [
    "äh",
    "ähm",
    "öh",
    "öhm",
    "hm",
    "hmm",
    "also",
    "halt",
    "sozusagen",
    "quasi",
    "irgendwie",
    "sag ich mal",
    "wie gesagt",
  ],
  hedges: [
    "ich glaube",
    "ich denke",
    "vielleicht",
    "wahrscheinlich",
    "eigentlich",
    "eventuell",
    "möglicherweise",
    "ein bisschen",
    "ich schätze",
    "gewissermaßen",
  ],
  pointCues: [
    "ich empfehle",
    "meine empfehlung",
    "ich schlage vor",
    "mein vorschlag",
    "wir sollten",
    "die antwort ist",
    "meiner meinung nach",
    "ich bin der meinung",
    "ich finde",
    "kurz gesagt",
    "unterm strich",
    "mein punkt ist",
    "ich würde sagen",
    "ganz klar",
  ],
  askCues: [
    "ich brauche",
    "wir brauchen",
    "was ich brauche",
    "meine bitte",
    "ich bitte",
    "freigabe",
    "freigeben",
    "genehmigung",
    "eine entscheidung",
    "können wir",
    "könnten wir",
    "können sie",
    "könntest du",
  ],
  questionBack: [
    "und du",
    "und bei dir",
    "was ist mit dir",
    "wie ist das bei dir",
    "wie siehst du das",
    "was meinst du",
    "hast du",
    "bist du",
    "warst du",
    "kennst du",
    "wie war dein",
    "und selbst",
    "und bei ihnen",
    "wie sehen sie das",
  ],
};

type Row = readonly [Difficulty, string];

/** Numbered in order: the first row is `de.rnd.<category>.001`. */
function deck(category: string, rows: readonly Row[]): Prompt[] {
  return rows.map(([difficulty, text], i) => ({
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
    ["easy", "Was macht für dich einen perfekten Sonntag aus?"],
    ["easy", "Frühaufsteher oder Nachteule: Wer hat das bessere Leben?"],
    ["medium", "Sollte jeder mal einen Sommer lang gekellnert haben?"],
    ["medium", "Ab wann sollte man jemandem das Du anbieten?"],
    ["medium", "Pünktlichkeit: Tugend oder überschätzt?"],
    [
      "hard",
      "„Ordnung ist das halbe Leben“: Stimmt das, oder ist es nur die halbe Wahrheit?",
    ],
    ["hard", "Sollte ein Hobby niemals zum Nebenjob werden?"],
  ]),
  ...deck("hot", [
    ["easy", "Wer im Zug laut telefoniert, sollte ein Bußgeld zahlen."],
    ["easy", "Silvester wird maßlos überschätzt."],
    ["medium", "Zugfahren ist trotz aller Verspätungen besser als Autofahren."],
    [
      "medium",
      "Zum eigenen Geburtstag Kuchen ins Büro mitzubringen ist eine seltsame Tradition.",
    ],
    ["medium", "Das Du im Büro hat mehr Probleme geschaffen als gelöst."],
    [
      "hard",
      "Feierabend heißt Feierabend: Nach 18 Uhr sollte niemand mehr Arbeitsmails lesen müssen.",
    ],
    ["hard", "Wer immer pünktlich ist, verschwendet am meisten Zeit."],
  ]),
  ...deck("worst", [
    [
      "easy",
      "Verteidige: Der Wecker sollte immer auf 4:30 Uhr stehen, auch am Wochenende.",
    ],
    ["easy", "Verteidige: Im Stau sollte man hupen, und zwar ununterbrochen."],
    [
      "medium",
      "Verteidige: „Allen antworten“ sollte bei jeder Mail Pflicht sein.",
    ],
    [
      "medium",
      "Verteidige: Jede Besprechung sollte mindestens zwei Stunden dauern.",
    ],
    ["medium", "Verteidige: Urlaub braucht kein Mensch."],
    ["hard", "Verteidige: Das Faxgerät ist moderner als jede App."],
    [
      "hard",
      "Verteidige: Der Kunde ist König, auch wenn er völlig danebenliegt.",
    ],
  ]),
  ...deck("eli5", [
    [
      "easy",
      "Erklär einem Fünfjährigen, warum man Pfandflaschen zurückbringt.",
    ],
    ["easy", "Erklär einem Fünfjährigen, warum der Himmel blau ist."],
    [
      "medium",
      "Erklär einem Fünfjährigen, warum wir zweimal im Jahr die Uhr umstellen.",
    ],
    [
      "medium",
      "Erklär einem Fünfjährigen, wofür man eine Versicherung braucht.",
    ],
    [
      "hard",
      "Erklär einem Fünfjährigen, warum dasselbe Eis jedes Jahr ein bisschen mehr kostet.",
    ],
    [
      "hard",
      "Erklär einem Fünfjährigen, wie eine Suchmaschine die richtige Antwort findet.",
    ],
    ["hard", "Erklär einem Fünfjährigen, was eine Steuererklärung ist."],
  ]),
  ...deck("roast", [
    ["easy", "Nimm die Familiengruppe im Messenger auseinander."],
    ["easy", "Nimm die Cookie-Banner auf jeder Website auseinander."],
    ["easy", "Nimm die Selbstbedienungskasse im Supermarkt auseinander."],
    [
      "medium",
      "Nimm die Durchsage „wegen einer Verzögerung im Betriebsablauf“ auseinander.",
    ],
    ["medium", "Nimm das Wort „zeitnah“ auseinander."],
    ["hard", "Nimm das jährliche Mitarbeitergespräch auseinander."],
    [
      "hard",
      "Nimm die Hustle-Kultur mit ihren Morgenroutinen um fünf Uhr auseinander.",
    ],
  ]),
  ...deck("pitch", [
    [
      "easy",
      "Pitche eine App, die dir sagt, an welcher Supermarktkasse es am schnellsten geht.",
    ],
    [
      "easy",
      "Pitche einen Automaten, der rund um die Uhr frische Brezeln backt.",
    ],
    [
      "medium",
      "Pitche ein Gerät, das den Streit ums offene Fenster im Büro für immer beendet.",
    ],
    [
      "medium",
      "Pitche eine Lösung, damit der Pfandbon nie wieder im Geldbeutel verschwindet.",
    ],
    ["medium", "Pitche ein Restaurant, in dem man nur schweigend essen darf."],
    ["hard", "Pitche ein Abo für etwas, das bisher niemand abonniert."],
    [
      "hard",
      "Pitche eine Idee, wie jeder Behördengang in zehn Minuten erledigt ist.",
    ],
  ]),
  ...deck("money", [
    ["easy", "Bar oder Karte: Was sollte gewinnen?"],
    ["easy", "Was war der beste Kauf deines Lebens für unter 50 Euro?"],
    ["medium", "Sollte man Freunden Geld leihen?"],
    ["medium", "Sollte man unter Kollegen offen über Gehälter reden?"],
    [
      "medium",
      "Trinkgeld: Wie viel ist angemessen, und wann darf man es weglassen?",
    ],
    [
      "hard",
      "Sparbuch oder Aktiensparplan: Womit sollten Kinder den Umgang mit Geld lernen?",
    ],
    ["hard", "Ist ein hohes Gehalt einen Job wert, den man nicht mag?"],
  ]),
  ...deck("tech", [
    ["easy", "Welche App auf deinem Handy ist eigentlich überflüssig?"],
    ["easy", "Papierbuch oder E-Reader: Wer gewinnt?"],
    ["medium", "Sollten Kinder vor zwölf ein eigenes Smartphone haben?"],
    ["medium", "Sollte die Kamera in Videocalls Pflicht sein?"],
    ["medium", "Macht KI die Arbeit spannender oder langweiliger?"],
    ["hard", "Sollte man seine eigenen Daten verkaufen dürfen?"],
    ["hard", "Ist das smarte Zuhause eine Erleichterung oder ein Einfallstor?"],
  ]),
  ...deck("wyr", [
    ["easy", "Würdest du lieber nie wieder Brot oder nie wieder Käse essen?"],
    ["easy", "Würdest du lieber am Meer oder in den Bergen wohnen?"],
    [
      "medium",
      "Würdest du lieber bei jedem Wetter mit dem Rad zur Arbeit fahren oder jeden Tag eine Stunde im Stau stehen?",
    ],
    [
      "medium",
      "Würdest du lieber jede Sprache sprechen oder jedes Instrument spielen können?",
    ],
    [
      "medium",
      "Würdest du lieber zehn Jahre in die Zukunft oder zehn Jahre in die Vergangenheit reisen?",
    ],
    [
      "hard",
      "Würdest du lieber immer die Wahrheit sagen müssen oder nie wieder erkennen, wenn jemand lügt?",
    ],
    [
      "hard",
      "Würdest du lieber berühmt und pleite sein oder reich und völlig unbekannt?",
    ],
  ]),
  ...deck("hypo", [
    [
      "easy",
      "Wenn du einen neuen Feiertag erfinden dürftest: Was würde er feiern?",
    ],
    [
      "easy",
      "Du kannst über Nacht eine Fähigkeit perfekt beherrschen. Welche nimmst du?",
    ],
    ["medium", "Was wäre, wenn alle Handys um 20 Uhr automatisch ausgingen?"],
    [
      "medium",
      "Du leitest eine Woche lang deine alte Schule. Was änderst du zuerst?",
    ],
    ["medium", "Was wäre, wenn jeder nur noch 100 Dinge besitzen dürfte?"],
    [
      "hard",
      "Was wäre, wenn niemand mehr lügen könnte, nicht einmal aus Höflichkeit?",
    ],
    [
      "hard",
      "Was wäre, wenn man Erinnerungen löschen könnte wie Dateien auf einer Festplatte?",
    ],
  ]),
  ...deck("makan", [
    ["easy", "Kartoffelsalat mit Mayo oder mit Brühe: Verteidige deine Seite."],
    [
      "easy",
      "Brötchen, Semmel, Schrippe oder Weckle: Welches Wort ist das richtige?",
    ],
    ["easy", "Currywurst mit oder ohne Darm: Wer hat recht?"],
    [
      "medium",
      "Ist die Spargelzeit die schönste Zeit des Jahres, oder wird Spargel maßlos überschätzt?",
    ],
    ["medium", "Raclette oder Fondue: Was ist das bessere Silvesteressen?"],
    [
      "hard",
      "Darf ein Gericht nur so heißen, wenn es genau nach Originalrezept gemacht ist? Nimm das Wiener Schnitzel als Beispiel.",
    ],
    [
      "hard",
      "Kaffee und Kuchen am Sonntagnachmittag: überholtes Ritual, oder brauchen wir es mehr denn je?",
    ],
  ]),
  ...deck("story", [
    ["easy", "Erzähl von einem Plan, der in letzter Minute geplatzt ist."],
    ["easy", "Erzähl von deiner abenteuerlichsten Zugfahrt."],
    [
      "medium",
      "Erzähl von einem Ratschlag, den du ignoriert hast, und was dann passiert ist.",
    ],
    ["medium", "Erzähl von deinem ersten selbst verdienten Geld."],
    ["medium", "Erzähl von einem Moment, in dem dir ein Fremder geholfen hat."],
    [
      "hard",
      "Erzähl von einer Entscheidung, bei der du bis heute nicht weißt, ob sie richtig war.",
    ],
    [
      "hard",
      "Erzähl von einem Fehler, der sich im Nachhinein als Glück herausgestellt hat.",
    ],
  ]),
];

const curveballs: string[] = [
  "Kannst du ein konkretes Beispiel geben?",
  "Was ist das stärkste Argument gegen deine Sicht?",
  "Hättest du vor fünf Jahren dasselbe gesagt?",
  "Wie würdest du das in einem Satz zusammenfassen?",
  "Was müsste passieren, damit du deine Meinung änderst?",
  "Wer würde dir widersprechen, und warum?",
  "Was sollen sich die Leute auf jeden Fall merken?",
  "Gilt das überall, oder nur hier?",
  "Wie würdest du das jemandem erklären, der anderer Meinung ist?",
  "Welches Beispiel passt nicht zu deinem Argument?",
  "Und wenn du falschliegst: Wer zahlt dafür?",
  "Was würdest du gleich morgen früh anders machen?",
];

export const pack: LangPack = {
  lang,
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
