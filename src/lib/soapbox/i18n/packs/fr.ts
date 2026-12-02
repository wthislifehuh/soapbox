/**
 * Français. Written for a French speaker, not rendered word for word from the
 * English: the interface says "tu", like most practice apps, and the Random
 * deck is its own, with French food fights and French office life.
 *
 * Typography: French puts a non-breaking space before ? ! : ; and inside
 * « guillemets ». The strings table writes it as NB (U+00A0); prompts and
 * follow-ups are typed with ordinary spaces and fixed by `typo` below.
 */

import type { LanguageData } from "../../analysis";
import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack, PackLabels } from "../pack";

const NB = "\u00a0";

/** A plain space before ? ! : ; » (or after «) becomes a non-breaking one. */
function typo(text: string): string {
  return text.replace(/ ([?!:;»])/g, `${NB}$1`).replace(/« /g, `«${NB}`);
}

/** French counts 0 and 1 as singular. */
function pl(n: number, one: string, many: string): string {
  return n < 2 ? one : many;
}

function spokenFr(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s}${NB}${pl(s, "seconde", "secondes")}`;
  const m = s / 60;
  return `${m}${NB}${pl(m, "minute", "minutes")}`;
}

function shortFr(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "aucun";
  if (s < 60 || s % 60 !== 0) return `${s}${NB}s`;
  return `${s / 60}${NB}min`;
}

const strings: Strings = {
  lang: "fr",
  modes: {
    random: "Au hasard",
    interview: "Entretien",
    vocab: "Vocabulaire",
    research: "Recherche",
    corporate: "Entreprise",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Mode d'entraînement",
    themeTo: (dark) => `Passer au thème ${dark ? "clair" : "sombre"}`,
    langLabel: "Langue",
    lookTo: (toHouse) =>
      toHouse ? "Passer au style maison du chat" : "Passer au style classique",
    lookShort: (toHouse) => (toHouse ? "maison du chat" : "style classique"),
  },
  duration: { spoken: spokenFr, short: shortFr },
  filters: {
    legend: "Filtres",
    timingLegend: "Minutage",
    topic: "Thème",
    track: "Catégorie",
    level: "Niveau",
    role: "Poste",
    words: "Mots",
    meeting: "Réunion",
    register: "Registre",
    audience: "Public",
    structure: "Structure",
    anything: "Tout",
    any: "Indifférent",
    auto: "Suggéré",
    difficulty: { easy: "Facile", medium: "Moyen", hard: "Difficile" },
    research: "Recherche",
    think: "Réflexion",
    speak: "Parole",
    relaxed: {
      difficulty:
        "Rien à ce niveau pour l'instant, donc tous les niveaux sont mélangés.",
      role: "Aucune question pour ce poste dans cette catégorie, donc tous les postes sont mélangés.",
      register:
        "Rien dans ce registre pour l'instant, donc tous les registres sont mélangés.",
    },
    englishCards: "Ces cartes sont en anglais pour l'instant.",
  },
  options: {
    followUps: "Relances",
    typeInstead: "Écrire plutôt",
    voice: "Voix",
    on: "activé",
    off: "désactivé",
  },
  clock: {
    ready: "Prêt",
    research: "Recherche",
    think: "Réflexion",
    speak: "Parole",
    followUp: "Réponse",
    paused: "En pause",
    spokeFor: "Tu as parlé",
    of: (t) => `sur ${t}`,
    over: (by) => `+${by} de trop`,
    stoppedEarly: "arrêté avant la fin",
    finish: {
      short: "un peu court",
      "on-time": "dans les temps",
      over: "temps dépassé",
    },
  },
  lights: {
    none: "Continue",
    green: `Vert${NB}: tu en as dit assez`,
    amber: `Orange${NB}: commence à conclure`,
    red: `Rouge${NB}: temps écoulé`,
    ready: "Prêt",
    prep: "Temps de recherche",
    think: "Temps de réflexion",
    followUp: "Relance",
    done: "Terminé",
  },
  actions: {
    spin: "Lancer",
    start: (ms) => `Commencer${NB}: ${spokenFr(ms)} de réflexion`,
    startResearch: (ms) => `Commencer${NB}: ${spokenFr(ms)} de recherche`,
    startSpeaking: "Prendre la parole",
    spinAgain: "Relancer",
    readyToThink: "J'ai assez lu",
    readyToSpeak: "C'est bon, je parle",
    pause: "Pause",
    resume: "Reprendre",
    stop: "Arrêter",
    done: "Terminé",
    answered: "J'ai répondu",
    sameAgain: "Refaire le même sujet",
    nextRep: (label) => `Suivant${NB}: ${label}`,
    finishWorkout: "Terminer la séance",
  },
  reel: {
    loading: "On bat les cartes…",
    placeholder: "Tire le levier, ou appuie sur Espace.",
    placeholderTouch: (spin) =>
      `Tire le levier, ou touche «${NB}${spin}${NB}».`,
    lever: "Tire le levier pour un nouveau sujet",
  },
  custom: {
    plus: "Crée ton propre mode",
    heading: "Tes modes",
    intro: `Prépare un paquet de sujets à toi, comme un oral d'examen ou une vérification des acquis, et partage-le avec un lien. Enregistré dans ce navigateur${NB}; rien n'est envoyé.`,
    empty: "Pas encore de mode. Pars de zéro ou d'un modèle.",
    create: "Créer un mode",
    templates: "Partir d'un modèle",
    templateNote:
      "Des paquets d'entraînement dans le style d'examens courants, pas du matériel officiel.",
    importFile: "Importer un fichier",
    importFailed: "Ce fichier n'est pas un mode Soapbox.",
    close: "Fermer",
    open: "Ouvrir",
    edit: "Modifier",
    share: "Partager",
    remove: "Supprimer",
    removeConfirm: (title) =>
      `Supprimer «${NB}${title}${NB}» de ce navigateur${NB}?`,
    topicCount: (n) => `${n}${NB}${pl(n, "sujet", "sujets")}`,
    newTitle: "Nouveau mode",
    editTitle: "Modifier le mode",
    title: "Titre",
    titlePlaceholder: "ex. Oral d'histoire, 3e",
    topics: "Sujets",
    topicsHint: `Un sujet par ligne. Commence une ligne par «${NB}-${NB}» pour ajouter un point sous le sujet du dessus.`,
    topicsPlaceholder:
      "Décris un endroit que tu aimerais visiter.\n- où il se trouve\n- pourquoi tu veux y aller\nExplique la récursivité à quelqu'un qui débute en programmation.",
    followUps: "Relances",
    followUpsHint:
      "Facultatif. Une par ligne, posées après la prise de parole.",
    ask: "Relancer après chaque prise de parole",
    framework: "Structure suggérée",
    noFramework: "Aucune",
    design: "Apparence",
    designs: { notebook: "Cahier", stage: "Scène", agenda: "Ordre du jour" },
    designHints: {
      notebook: "Une page à lignes. Idéale pour les oraux.",
      stage: `Lance et parle, comme dans «${NB}Au hasard${NB}».`,
      agenda: "Un ordre du jour de réunion, pour les présentations.",
    },
    topicLang: "Les sujets sont écrits en",
    save: "Enregistrer et ouvrir",
    cancel: "Annuler",
    needTopic: "Ajoute au moins un sujet.",
    shareHeading: (title) => `Partager «${NB}${title}${NB}»`,
    shareIntro:
      "Toute personne ayant ce lien peut ouvrir le mode. Les sujets voyagent dans le lien lui-même, donc ils n'arrivent jamais sur notre serveur.",
    copyLink: "Copier le lien",
    copied: "Lien copié.",
    download: "Télécharger le fichier",
    qr: "Code QR pour la classe",
    qrTooLong:
      "Trop de sujets pour un code QR. Partage plutôt le lien ou le fichier.",
    editNote: `Modifier le mode crée un nouveau lien${NB}; les anciens liens gardent les anciens sujets.`,
    sharedBanner:
      "Un mode que quelqu'un a partagé avec toi. Ses sujets ont été écrits par cette personne, pas par joeee.dev.",
    saveShared: "Enregistrer dans mes modes",
    savedShared: "Enregistré dans tes modes.",
    tab: (title) => `Ton mode${NB}: ${title}`,
  },
  focus: {
    notes: "Notes",
    notesHint: `Facultatif${NB}: note les points que tu veux aborder.`,
    region: "Tour en cours",
    voiceStart: "Commence à parler et le chrono passe à ta prise de parole.",
  },
  setup: {
    settings: "Réglages",
    on: (n) =>
      n === 0 ? "tout désactivé" : `${n}${NB}${pl(n, "activé", "activés")}`,
    adjust: "Modifier",
    done: "Terminé",
    during: "Pendant le tour",
    capture: "Enregistrement et transcription",
  },
  steps: {
    label: "Comment ça marche",
    spin: "Lance un sujet",
    think: (ms) => `Réfléchis ${spokenFr(ms)}`,
    noThink: "Lance-toi directement",
    speak: (ms) => `Parle pendant ${spokenFr(ms)}`,
  },
  notes: {
    lever: "tire le levier",
    ribbon: "tire le ruban",
    agenda: "tire pour le point suivant",
  },
  agenda: {
    title: "Ordre du jour",
    length: "Durée",
    attending: "Participants",
    you: "Toi",
    topic: "Sujet",
    structure: "Structure",
    time: "Horaire",
  },
  detail: {
    jargon: "Jargon",
    move: "Technique de réunion",
    means: "Sens",
    plain: "En clair",
    sayWhen: "À dire quand",
    dontWhen: "À éviter quand",
    travels: "Va souvent avec",
    firm: "Ferme",
    neutral: "Neutre",
    soft: "Doux",
    mistake: "Erreur fréquente",
    useWord: (w, t) =>
      `Utilise «${NB}${w}${NB}» naturellement en ${t}${NB}: une histoire, un avis, ce que tu veux.`,
    useTerm: (t) => `Utilise «${NB}${t}${NB}».`,
    pitchTask: (t) =>
      `Présente-le en ${t}. Commence par la recommandation et termine par ce dont tu as besoin.`,
    hotseatTask: (t) =>
      `Tiens cette position pendant ${t}. On va t'interrompre${NB}: réponds, puis reviens à ton idée.`,
    smalltalkTask: (t) =>
      `Réponds, ajoute un détail que l'autre peut saisir, et renvoie une question. Environ ${t}.`,
    speakingTo: (who, lens) =>
      `Public${NB}: ${who}. Ce qui compte${NB}: ${lens}.`,
    pronounce: (w) => `Écouter «${NB}${w}${NB}» à voix haute`,
  },
  followUp: {
    heading: "Relance",
    of: (i, n) => `Relance ${i} sur ${n}`,
    interruption: "Interruption",
    answerIn: (t) => `Réponds en ${t}.`,
    backToPoint: "Réponds, puis reviens à ton idée.",
  },
  pitch: {
    ownToggle: "Présenter plutôt ma propre idée",
    ownLabel: "Ton idée, en une phrase",
    ownHint:
      "Elle reste sur cette page. Elle n'est jamais enregistrée ni envoyée nulle part.",
    ownUse: "Présenter celle-ci",
    ownClear: "Retour au paquet",
    ownTag: "Ton idée",
    outline: "Plan",
    outlineHint:
      "Quelques mots par case, pendant que tu réfléchis. Facultatif.",
  },
  research: {
    heading: "Notes de recherche",
    hint: "Enregistrées sur cet appareil au fil de la saisie.",
    claim: "Thèse",
    support: (n) => `Argument ${n}`,
    counter: "Meilleur contre-argument",
    close: "Conclusion",
    cues: "Fiche mémo",
    cuesHint:
      "Jusqu'à cinq mots-clés. Seuls ceux-ci restent à l'écran pendant que tu parles.",
    cueCard: "Ta fiche mémo",
    cueAdd: "Ajouter",
    cueRemove: (c) => `Retirer «${NB}${c}${NB}»`,
    noCues: "Pas encore de mots-clés. Ajoutes-en quelques-uns avant de parler.",
    saved: "Enregistré",
  },
  silent: {
    label: "Ta réponse",
    hint: "Écris-la comme si tu la disais.",
    wrote: (n) => `Tu as écrit ${n}${NB}${pl(n, "mot", "mots")}`,
  },
  workouts: {
    open: "Séances",
    close: "Fermer les séances",
    heading: "Séances",
    intro:
      "Quelques tours d'affilée, pour les dix minutes avant le vrai moment.",
    start: "Commencer",
    reps: (n) => `${n}${NB}${pl(n, "tour", "tours")}`,
    progress: (title, step, total) =>
      `${title}${NB}: tour ${step} sur ${total}`,
    quit: "Quitter la séance",
    done: (title) => `${title}${NB}: terminé.`,
  },
  voice: {
    record: "Enregistrer",
    transcript: "Transcription en direct",
    buzzer: "Compteur de mots parasites",
    recordHint: "L'audio reste sur cet appareil. Rien n'est envoyé.",
    transcriptHint:
      "La transcription en direct utilise le service vocal de ton navigateur. Dans Chrome, l'audio est traité par Google.",
    transcriptUnsupported: `Ce navigateur n'a pas de reconnaissance vocale${NB}: le débit et les mots parasites sont désactivés. Les pauses fonctionnent toujours pendant l'enregistrement.`,
    recordUnsupported: "Ce navigateur ne peut pas enregistrer d'audio ici.",
    micDenied:
      "Le micro est bloqué. Autorise-le dans la barre d'adresse pour enregistrer.",
    micUnavailable: "Aucun micro trouvé.",
    transcriptDenied: `La reconnaissance vocale a été bloquée${NB}: pas de transcription pour ce tour.`,
    network: `Impossible de joindre le service vocal${NB}; la transcription risque d'être incomplète.`,
    level: "Niveau d'entrée",
    fillersLive: (n) =>
      `${n}${NB}${pl(n, "mot parasite", "mots parasites")} pour l'instant`,
  },
  review: {
    heading: "Le bilan",
    heuristic: `Compté, pas jugé. Tout ce qui est marqué «${NB}on dirait${NB}» est une supposition tirée des mots.`,
    firstWord: "Premier mot",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "un départ rapide"
        : ms <= 6_000
          ? "un départ posé"
          : `un départ lent${NB}: dis la première phrase avant qu'elle soit parfaite`,
    pauses: "Pauses",
    pausesNote: (n, longest) =>
      `${n} de plus d'une seconde${NB}; la plus longue${NB}: ${longest}`,
    noPauses: "aucune de plus d'une seconde",
    pace: "Débit",
    wpm: (n) => `${n}${NB}${pl(n, "mot", "mots")} par minute`,
    paceNote: {
      slow: "plutôt lent",
      steady: "celui d'une conversation",
      fast: `rapide${NB}: essaie de marquer une pause après ton idée clé`,
    },
    fillers: "Mots parasites",
    fillersNone: "aucun entendu",
    fillersMs:
      "Mots sur lesquels tu t'appuies (ce n'est pas une faute en malais, juste une chose à remarquer)",
    hedges: "Précautions oratoires",
    point: "L'idée d'abord",
    pointYes: "On dirait que tu as donné ton idée tôt.",
    pointNo:
      "On dirait que l'idée est arrivée tard. Essaie de commencer par elle.",
    ask: "La demande",
    askYes: "On dirait que tu as terminé sur une demande claire.",
    askNo: "On dirait qu'il n'y avait pas de demande claire à la fin.",
    questionBack: "Renvoyer la balle",
    questionYes: "On dirait que tu as relancé la conversation.",
    questionNo: "On dirait que tu n'as pas posé de question en retour.",
    term: "Cible",
    termUsed: (term, where) => `Tu as utilisé «${NB}${term}${NB}» ${where}.`,
    termMissed: (term) => `«${NB}${term}${NB}» n'est pas apparu.`,
    where: { early: "au début", middle: "au milieu", late: "vers la fin" },
    jargon: "Jargon",
    jargonNote: (n, perMin) =>
      `${n}${NB}${pl(n, "mot à la mode", "mots à la mode")}, ${perMin} par minute`,
    jargonWarn:
      "C'est beaucoup. La prochaine fois, dis-en un en termes simples.",
    transcript: "Transcription",
    typed: "Ce que tu as écrit",
    playback: "Ton enregistrement",
    download: "Télécharger",
    nothing:
      "Active Enregistrer ou Transcription en direct pour voir ici le débit, les pauses et les mots parasites.",
  },
  progress: {
    open: "Progrès",
    close: "Fermer les progrès",
    heading: "Progrès",
    intro: (n) =>
      `${n}${NB}${pl(n, "tour", "tours")} jusqu'ici. Cet historique reste sur cet appareil.`,
    empty: "Termine un tour et il apparaîtra ici.",
    firstWord: "Premier mot",
    pace: "Débit",
    fillers: "Mots parasites par minute",
    onTime: "Terminé dans les temps",
    latest: "dernier",
    usual: "habituel",
    lowerBetter: "Plus c'est bas, mieux c'est.",
    band: "La bande grisée correspond à un débit régulier.",
    needsRecord: "Active Enregistrer pour suivre ceci.",
    needsTranscript: "Active la transcription en direct pour suivre ceci.",
    onTimeNote: (n, total) => `${n} sur les ${total} derniers dans les temps.`,
    finish: { short: "court", "on-time": "dans les temps", over: "dépassé" },
    trail: (label, values) =>
      `${label}, du plus ancien au plus récent${NB}: ${values}`,
    clear: "Effacer mes données",
    clearWarn:
      "Cela efface tes progrès, ta série, tes notes de recherche et tes réglages sur cet appareil. C'est irréversible.",
    clearYes: "Oui, tout effacer",
    clearNo: "Garder",
    cleared:
      "C'est effacé. Tes progrès, ta série et tes notes ont disparu de cet appareil, et les réglages sont revenus par défaut.",
    measure: "Mesure",
    lastReps: "20 derniers tours",
  },
  daily: {
    open: "Soapbox du jour",
    strip: (day) =>
      `Soapbox du jour, ${day}. Le même sujet pour tout le monde aujourd'hui.`,
    streak: (n) => `Série de ${n}${NB}${pl(n, "jour", "jours")}`,
    best: (n) => `record${NB}: ${n}`,
    days: (n) => `${n}${NB}${pl(n, "jour", "jours")} d'affilée`,
    doneToday: "Fait aujourd'hui",
    notYet: "Pas encore fait aujourd'hui",
    leave: "Quitter le sujet du jour",
  },
  receipt: {
    save: "Enregistrer la carte",
    making: "Création de la carte…",
    saved: "Carte enregistrée.",
    shared: "Carte partagée.",
    failed: "Impossible de créer la carte dans ce navigateur.",
    kicker: (stamp) => `Carte de tour · ${stamp}`,
    dailyKicker: (day) => `Soapbox du jour · ${day}`,
    spoke: "Parlé",
    of: (spoke, target) => `${spoke} sur ${target}`,
    finish: "Fin",
    firstWord: "Premier mot",
    pace: "Débit",
    fillers: "Mots parasites",
    streak: "Série",
    yourTurn: `Même sujet, à toi${NB}:`,
    tagline: "penser vite, parler juste",
    fileName: "carte-soapbox",
  },
  coach: {
    open: "Coach",
    close: "Fermer les réglages du coach",
    heading: "Coach",
    lead: "Offre-toi ton propre coach de prise de parole.",
    what: "Après un tour, le coach lit ce que tu as dit et te rend des corrections de grammaire, ce que te coûtent tes mots parasites et tes précautions oratoires, l'équilibre de ton intervention de l'ouverture à la conclusion, et une version plus serrée à essayer la prochaine fois.",
    stepsLabel: "Comment ça marche",
    steps: [
      "Choisis un fournisseur et colle une clé API obtenue chez lui.",
      "Fais un tour avec la transcription en direct activée, ou écris ta réponse.",
      "Appuie sur Demander au coach, sous le bilan.",
    ],
    privacy:
      "Il fonctionne avec ta propre clé, directement de ce navigateur au fournisseur. joeee.dev ne voit jamais la clé ni tes mots, et l'audio ne quitte jamais ton appareil.",
    provider: "Fournisseur",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "Clé API",
    keyPlaceholder: "Colle ta clé",
    keyHeld: (remembered) =>
      remembered
        ? "Une clé est mémorisée sur cet appareil."
        : "Une clé est gardée pour cette visite seulement.",
    getKey: "Obtenir une clé",
    safeKey: {
      gemini: `Idéal${NB}: une clé limitée à la Generative Language API et à joeee.dev.`,
      anthropic: `Idéal${NB}: une clé dans un espace de travail avec une limite de dépenses.`,
      openai: `Idéal${NB}: une clé de projet avec un budget.`,
    },
    remember: "Mémoriser sur cet appareil",
    rememberWarn:
      "Toute personne ayant accès à ce navigateur peut la lire. Utilise une clé avec une limite de dépenses.",
    check: "Vérifier la clé",
    checking: "Vérification…",
    ready: (n) =>
      `La clé fonctionne. ${n}${NB}${pl(n, "modèle", "modèles")} au choix.`,
    forget: "Oublier la clé",
    forgotten: "Clé oubliée.",
    model: "Modèle",
    chooseModel: "Choisir un modèle",
    customModel: "Ou saisis l'identifiant d'un modèle",
    suggested: "suggéré",
    cheap: "moins cher",
    claudeCost: `Environ 0,02–0,03${NB}$ par tour avec Opus 5, 0,01${NB}$ avec Sonnet 5, 0,005${NB}$ avec Haiku 4.5, payés par ta clé.`,
    pricing: "Tarifs",
    errors: {
      "bad-key": "Cette clé n'a pas été acceptée. Vérifie-la et réessaie.",
      "no-access":
        "La clé fonctionne, mais elle n'a accès à aucun modèle adapté.",
      model:
        "Ce modèle n'est pas disponible avec cette clé. Choisis-en un autre.",
      "rate-limit":
        "Ton fournisseur limite le débit de cette clé. Attends une minute et réessaie.",
      credit: "Le compte lié à cette clé n'a plus de crédit.",
      network:
        "Impossible de joindre le fournisseur depuis ce navigateur. Vérifie ta connexion ou un éventuel bloqueur.",
      timeout: "Le fournisseur a mis plus de 30 secondes. Réessaie.",
      refused: "Le modèle a refusé de répondre à celle-ci.",
      shape:
        "Le coach a répondu dans un format que nous n'arrivons pas à lire.",
      unknown: "Un problème est survenu chez le fournisseur. Réessaie.",
    },
    ask: "Demander au coach",
    asking: "Le coach lit…",
    retry: "Réessayer",
    settings: "Réglages du coach",
    needsWords: `Le coach a besoin de tes mots${NB}: active la transcription en direct, ou écris plutôt.`,
    needsKey: "Ajoute ta clé dans les réglages du coach pour lui demander.",
    sends: (provider) => `Envoie tes mots, pas l'audio, à ${provider}.`,
    capped: "Seuls les 1\u202f500 premiers mots sont envoyés.",
    structure: "Méthode",
    present: "présent",
    missing: "absent",
    pointFirst: "L'idée d'abord",
    theAsk: "La demande",
    terms: "Le mot",
    natural: "naturel",
    forced: "forcé",
    strengths: "Ce qui a marché",
    fixes: "Au prochain tour",
    tighter: "Une version plus serrée",
    curveball: "Une relance possible",
    from: (model) =>
      `De ${model}. Le coaching par IA peut se tromper${NB}; c'est toi qui décides.`,
    askHint:
      "Corrections de grammaire, conseils sur les mots parasites et l'assurance, l'équilibre de ton intervention et une version plus serrée.",
    grammar: "Grammaire",
    grammarNone: "Aucune faute de grammaire à corriger.",
    before: "Avant",
    after: "Après",
    fillerRate: "Taux de mots parasites",
    flagged: (n) => `${n}${NB}${pl(n, "relevé", "relevés")}`,
    fillersNone: "Aucun mot parasite relevé.",
    confidence: "Assurance",
    hedgeCount: (n) =>
      `${n}${NB}${pl(n, "précaution oratoire", "précautions oratoires")}`,
    hedgesNone: "Aucune précaution oratoire. Tes idées ont porté.",
    speechStructure: "Structure du discours",
    parts: { open: "Ouverture", body: "Développement", close: "Conclusion" },
  },
  footer: {
    copy: "Copier le lien vers ce sujet",
    copied: "Lien copié",
    keys: "Raccourcis",
    keySpin: "Lancer",
    keyEnter: "Commencer, puis passer à la suite",
    keyEsc: "Arrêter le tour",
    keyHelp: "Afficher ou masquer cette liste",
    intro: "Voir l’introduction",
  },
  say: {
    newPrompt: (t) => `Nouveau sujet${NB}: ${t}`,
    research: (t) => `Temps de recherche${NB}: ${t}.`,
    think: (t) => `Réfléchis pendant ${t}.`,
    speak: (t) => `À toi. Tu as ${t}.`,
    followUp: (q) => `Relance${NB}: ${q}`,
    time: "Temps écoulé.",
    done: (t) => `Terminé. Tu as parlé pendant ${t}.`,
    copied: "Lien copié.",
    copyFailed: "Copie impossible. Le lien est dans la barre d'adresse.",
  },
};

const labels: PackLabels = {
  categories: {
    "random.general": "Général",
    "random.hot": "Avis tranchés",
    "random.worst": "Défends le pire avis",
    "random.eli5": "Explique à un enfant de 5 ans",
    "random.roast": "Tacle un truc populaire",
    "random.pitch": "Pitch d'une minute",
    "random.money": "Argent",
    "random.tech": "Tech",
    "random.wyr": "Tu préfères…",
    "random.hypo": "Et si…",
    "random.makan": "Débats gourmands",
    "random.story": "Raconte-nous…",
    "interview.about": "Présentez-vous",
    "interview.behavioural": "Comportemental",
    "interview.motivation": "Motivation",
    "interview.conflict": "Conflit",
    "interview.failure": "Échec",
    "interview.leadership": "Leadership",
    "interview.product": "Sens produit",
    "interview.case": "Cas et estimations",
    "interview.technical": "Explique ton travail",
    "interview.closing": "Questions de fin",
    "research.society": "Société",
    "research.tech": "Technologie",
    "research.economy": "Économie",
    "research.environment": "Environnement",
    "research.health": "Santé",
    "research.education": "Éducation",
  },
  vocabLevels: {
    everyday: "Quotidien amélioré",
    professional: "Professionnel",
    advanced: "Avancé",
    idiom: "Expressions",
  },
  drills: {
    jargon: "Jargon",
    moves: "Techniques de réunion",
    pitch: "Pitche-le",
    hotseat: "Sur la sellette",
    smalltalk: "Papotage",
  },
  registers: {
    workhorse: {
      label: "Passe-partout",
      note: "Neutre et utile. À dire sans compter.",
    },
    handy: { label: "Pratique", note: "Très bien, avec modération." },
    buzzword: {
      label: "Mot à la mode",
      note: "Reconnais-le. Utilise-le rarement.",
    },
    cringe: {
      label: "Gênant",
      note: "Sache ce qu'il veut dire. Ne le dis jamais.",
    },
  },
  roles: {
    general: "Tous postes",
    engineering: "Ingénierie",
    data: "Data et IA",
    product: "Produit",
    ops: "Opérations et logistique",
    sales: "Ventes et bizdev",
  },
  audiences: {
    manager: {
      label: "Ton manager",
      lens: "Pourquoi maintenant, et ce que ça coûte à l'équipe",
    },
    cfo: {
      label: "Le DAF",
      lens: "Coût, retour sur investissement et risque",
    },
    engineers: {
      label: "Les ingénieurs",
      lens: "Comment ça marche et qui le maintient",
    },
    client: { label: "Un client", lens: "Ce qui change pour lui" },
    ceo: {
      label: "Le PDG, 30 secondes",
      lens: `Une phrase${NB}: pourquoi s'en soucier${NB}?`,
    },
  },
  frameworks: {
    prep: {
      title: "Position, Raison, Exemple, Position",
      bestFor: "Avis et réponses rapides",
      beats: {
        point: {
          label: "Position",
          cue: "Donne ta réponse en une phrase.",
        },
        reason: { label: "Raison", cue: "Donne la raison principale." },
        example: {
          label: "Exemple",
          cue: "Rends-le concret avec un exemple.",
        },
        "point-again": {
          label: "Position",
          cue: `Conclus${NB}: répète ta position.`,
        },
      },
    },
    star: {
      title: "Situation, Tâche, Action, Résultat",
      bestFor: "Questions comportementales en entretien et récits",
      beats: {
        situation: { label: "Situation", cue: "Plante le décor, en bref." },
        task: { label: "Tâche", cue: `Qu'avais-tu à résoudre${NB}?` },
        action: {
          label: "Action",
          cue: `Ce que tu as fait. Dis «${NB}je${NB}», pas «${NB}nous${NB}».`,
        },
        result: {
          label: "Résultat",
          cue: "Le résultat, avec un chiffre si tu en as un.",
        },
      },
    },
    ppf: {
      title: "Passé, Présent, Futur",
      bestFor: `«${NB}Présentez-vous${NB}» et l'évolution dans le temps`,
      beats: {
        past: {
          label: "Passé",
          cue: "D'où tu viens et ce qui t'a construit.",
        },
        present: {
          label: "Présent",
          cue: "Ce que tu fais aujourd'hui, et ce en quoi tu es bon.",
        },
        future: { label: "Futur", cue: "Où tu vas, et pourquoi ici." },
      },
    },
    mece: {
      title: "Mutuellement exclusif, collectivement exhaustif",
      bestFor: "Études de cas, estimations et problèmes emmêlés",
      beats: {
        frame: {
          label: "Cadre",
          cue: "Reformule la question et ton approche.",
        },
        buckets: {
          label: "Catégories",
          cue: "Découpe le problème en 2 à 4 parties qui ne se chevauchent pas.",
        },
        walk: {
          label: "Parcours",
          cue: "Traite chaque partie à tour de rôle.",
        },
        answer: {
          label: "Réponse",
          cue: "Rassemble le tout en une seule réponse.",
        },
      },
    },
    bluf: {
      title: "L'essentiel d'abord",
      bestFor: "Points d'étape pour la direction et réunions chargées",
      beats: {
        "bottom-line": {
          label: "L'essentiel",
          cue: "La décision ou le message clé, en premier.",
        },
        why: { label: "Pourquoi", cue: "Deux ou trois raisons, pas plus." },
        ask: {
          label: "La demande",
          cue: "Ce qu'il te faut, et pour quand.",
        },
      },
    },
    scqa: {
      title: "Situation, Complication, Question, Réponse",
      bestFor: "Présenter une idée qui a besoin de contexte",
      beats: {
        situation: {
          label: "Situation",
          cue: "Ce sur quoi tout le monde est déjà d'accord.",
        },
        complication: {
          label: "Complication",
          cue: "Ce qui a changé, ou ce qui coince.",
        },
        question: { label: "Question", cue: "La question que cela soulève." },
        answer: {
          label: "Réponse",
          cue: "Ton idée, et pourquoi elle y répond.",
        },
      },
    },
    por: {
      title: "Problème, Options, Recommandation",
      bestFor: "Propositions et demandes de décision",
      beats: {
        problem: { label: "Problème", cue: "Le problème et ce qu'il coûte." },
        options: {
          label: "Options",
          cue: "Deux ou trois options, pesées honnêtement.",
        },
        recommendation: {
          label: "Recommandation",
          cue: "Laquelle, pourquoi, et ce qu'il te faut.",
        },
      },
    },
    pyramid: {
      title: "La réponse d'abord, puis les arguments groupés",
      bestFor: "Argumentations appuyées sur des preuves",
      beats: {
        answer: { label: "Réponse", cue: "Ta conclusion en une phrase." },
        supports: {
          label: "Trois arguments",
          cue: "Annonce les trois raisons d'entrée.",
        },
        evidence: {
          label: "Preuves",
          cue: "Appuie chacune sur un fait ou un exemple.",
        },
      },
    },
    wsn: {
      title: "Quoi, Et alors, Et maintenant",
      bestFor: "Actualités, données et rétrospectives",
      beats: {
        what: { label: "Quoi", cue: "Le fait, simplement." },
        "so-what": {
          label: "Et alors",
          cue: "Pourquoi ça compte pour ce public.",
        },
        "now-what": { label: "Et maintenant", cue: "La prochaine étape." },
      },
    },
    tennis: {
      title: "Réponds, ajoute un détail, renvoie la balle",
      bestFor: "Papotage et conversations légères",
      beats: {
        answer: { label: "Réponse", cue: "Réponds à la question." },
        detail: {
          label: "Détail",
          cue: "Ajoute un détail que l'autre peut saisir au vol.",
        },
        question: {
          label: "Renvoie la balle",
          cue: "Termine par une question pour l'autre.",
        },
      },
    },
  },
  workouts: {
    standup: {
      title: "Échauffement avant le daily",
      blurb: `Un peu de papotage, un point d'avancement avec le bon jargon, et savoir bien dire «${NB}je ne sais pas${NB}».`,
      steps: [
        "Papotage",
        "Une phrase de jargon",
        `Dire «${NB}je ne sais pas${NB}»`,
      ],
    },
    "pitch-prep": {
      title: "Préparer un pitch",
      blurb:
        "Commence par l'idée, pitche au DAF, puis tiens bon sur la sellette.",
      steps: ["Commencer par l'idée", "Pitcher au DAF", "Sur la sellette"],
    },
    "tough-room": {
      title: "Public coriace",
      blurb:
        "Exprimer un désaccord avec tact, recadrer le périmètre, et annoncer une mauvaise nouvelle sans la noyer.",
      steps: [
        "Être en désaccord avec tact",
        "Recadrer le périmètre",
        "Annoncer une mauvaise nouvelle",
      ],
    },
    "interview-morning": {
      title: "Matin d'entretien",
      blurb:
        "Présentez-vous, une histoire comportementale, et les questions de fin.",
      steps: [
        "Te présenter",
        "Une histoire comportementale",
        "Questions de fin",
      ],
    },
    "table-topics": {
      title: "Sujets improvisés",
      blurb:
        "Trois sujets au hasard, quatre-vingt-dix secondes chacun, comme dans un club d'art oratoire.",
      steps: ["Premier sujet", "Deuxième sujet", "Troisième sujet"],
    },
    accordion: {
      title: "L'accordéon",
      blurb: `Un sujet trois fois${NB}: deux minutes, puis une, puis quinze secondes. Ça fait ressortir ta vraie idée.`,
      steps: ["Deux minutes", "Une minute", "Quinze secondes"],
    },
  },
};

const analysis: LanguageData = {
  fillers: [
    "euh",
    "heu",
    "bah",
    "ben",
    "hum",
    "genre",
    "en fait",
    "du coup",
    "tu vois",
    "voilà",
    "enfin bref",
  ],
  hedges: [
    "je pense",
    "je crois",
    "peut être que",
    "sans doute",
    "il me semble",
    "j'ai l'impression",
    "je dirais",
    "en quelque sorte",
    "probablement",
    "a priori",
  ],
  pointCues: [
    "je recommande",
    "ma recommandation",
    "je propose",
    "je suggère",
    "nous devrions",
    "on devrait",
    "ma réponse est",
    "à mon avis",
    "je suis convaincu",
    "en bref",
    "en résumé",
    "pour faire court",
    "oui parce que",
    "non parce que",
  ],
  askCues: [
    "j'ai besoin",
    "nous avons besoin",
    "on a besoin",
    "ce qu'il me faut",
    "ma demande",
    "je vous demande",
    "valider",
    "validation",
    "une décision",
    "feu vert",
    "pouvons nous",
    "est ce qu'on peut",
    "pourriez vous",
  ],
  questionBack: [
    "et toi",
    "et vous",
    "toi aussi",
    "vous aussi",
    "tu as déjà",
    "vous avez déjà",
    "qu'en penses tu",
    "qu'en pensez vous",
    "et de ton côté",
    "et de votre côté",
  ],
};

type Row = readonly [Difficulty, string];

/** Numbered rows, so an id never shifts when a prompt is retired. */
function deck(category: string, rows: Readonly<Record<number, Row>>): Prompt[] {
  return Object.entries(rows).map(([n, [difficulty, text]]) => ({
    kind: "prompt",
    id: `fr.rnd.${category}.${n.padStart(3, "0")}`,
    lang: "fr",
    mode: "random",
    category,
    difficulty,
    text: typo(text),
  }));
}

const topics: Prompt[] = [
  ...deck("general", {
    1: ["easy", "Quel est le meilleur moment de la journée, et pourquoi ?"],
    2: ["easy", "Quel objet du quotidien mérite plus de respect ?"],
    3: ["medium", "Qu'est-ce qui rend une ville agréable à vivre ?"],
    4: ["medium", "Vaut-il mieux vivre à la campagne ou en ville ?"],
    5: ["medium", "Faut-il encore faire la bise au travail ?"],
    6: ["hard", "Faut-il toujours dire ce qu'on pense ?"],
    7: ["hard", "L'ennui est-il utile ?"],
  }),
  ...deck("hot", {
    1: ["easy", "Les réunions du lundi matin devraient être interdites."],
    2: [
      "easy",
      "Un message vocal de plus de trente secondes, c'est une agression.",
    ],
    3: ["medium", "Partir en vacances en août, c'est une erreur."],
    4: [
      "medium",
      "La pause déjeuner d'une heure et demie est une force, pas une faiblesse.",
    ],
    5: ["medium", "Le tutoiement devrait être la règle partout au travail."],
    6: ["hard", "Le télétravail tue la créativité des équipes."],
    7: [
      "hard",
      "En France, on accorde beaucoup trop d'importance aux diplômes.",
    ],
  }),
  ...deck("worst", {
    1: ["easy", "Défends cette idée : il faudrait supprimer le week-end."],
    2: [
      "easy",
      "Défends cette idée : le réveil devrait sonner à 5 heures pour tout le monde.",
    ],
    3: [
      "medium",
      "Défends cette idée : chaque mail devrait mettre toute l'entreprise en copie.",
    ],
    4: [
      "medium",
      "Défends cette idée : les vacances d'été devraient durer une semaine, pas plus.",
    ],
    5: [
      "medium",
      "Défends cette idée : le parapluie est une invention inutile.",
    ],
    6: [
      "hard",
      "Défends cette idée : une bonne réunion dure au moins trois heures.",
    ],
    7: [
      "hard",
      "Défends cette idée : le premier arrivé au bureau devrait décider de tout pour la journée.",
    ],
  }),
  ...deck("eli5", {
    1: ["easy", "Explique à un enfant de 5 ans pourquoi il pleut."],
    2: [
      "easy",
      "Explique à un enfant de 5 ans pourquoi les feuilles tombent en automne.",
    ],
    3: [
      "medium",
      "Explique à un enfant de 5 ans comment la boulangère fixe le prix d'une baguette.",
    ],
    4: [
      "medium",
      "Explique à un enfant de 5 ans ce qu'est un emprunt à la banque.",
    ],
    5: [
      "medium",
      "Explique à un enfant de 5 ans comment un TGV peut aller aussi vite.",
    ],
    6: ["hard", "Explique à un enfant de 5 ans ce qu'est un algorithme."],
    7: [
      "hard",
      "Explique à un enfant de 5 ans pourquoi on ne peut pas imprimer autant de billets qu'on veut.",
    ],
  }),
  ...deck("roast", {
    1: ["easy", "Tacle le groupe WhatsApp de la famille."],
    2: ["easy", "Tacle les trottinettes électriques en ville."],
    3: ["medium", "Tacle la réunion qui aurait pu être un mail."],
    4: ["medium", "Tacle les soldes."],
    5: [
      "medium",
      "Tacle les bandeaux de cookies qu'il faut accepter sur chaque site.",
    ],
    6: ["hard", "Tacle la mode du développement personnel."],
    7: ["hard", "Tacle le brunch à 30 euros."],
  }),
  ...deck("pitch", {
    1: [
      "easy",
      "Pitche une appli qui te dit quelle boulangerie a encore des croissants.",
    ],
    2: [
      "easy",
      "Pitche un objet qui empêche les chaussettes de disparaître dans la machine à laver.",
    ],
    3: [
      "medium",
      "Pitche un service qui rend les déménagements moins pénibles.",
    ],
    4: ["medium", "Pitche une solution pour ne plus jamais rater son train."],
    5: [
      "medium",
      "Pitche un café où l'on paie le temps passé plutôt que les consommations.",
    ],
    6: [
      "hard",
      "Pitche une entreprise qui sauve les petits commerces de centre-ville, et dis comment elle gagne de l'argent.",
    ],
    7: [
      "hard",
      "Pitche une nouvelle façon de recycler les vêtements, et explique qui paie.",
    ],
  }),
  ...deck("money", {
    1: ["easy", "Quel achat ne regretteras-tu jamais ?"],
    2: ["easy", "Les tickets resto : avantage génial ou casse-tête ?"],
    3: ["medium", "Faut-il parler de son salaire avec ses collègues ?"],
    4: ["medium", "Être locataire toute sa vie : liberté ou erreur ?"],
    5: ["medium", "Le Livret A suffit-il pour épargner ?"],
    6: [
      "hard",
      "L'argent de poche doit-il se mériter avec des tâches ménagères ?",
    ],
    7: ["hard", "L'argent fait-il le bonheur, ou seulement le confort ?"],
  }),
  ...deck("tech", {
    1: ["easy", "Quelle invention technologique te manquerait le plus ?"],
    2: ["easy", "Faut-il laisser son téléphone hors de la chambre ?"],
    3: ["medium", "Le Minitel était-il en avance sur son temps ?"],
    4: ["medium", "Faut-il tenir les écrans loin des enfants avant six ans ?"],
    5: ["medium", "Les assistants vocaux nous rendent-ils paresseux ?"],
    6: ["hard", "Une IA peut-elle être vraiment créative ?"],
    7: [
      "hard",
      "Le droit à la déconnexion est-il vraiment possible quand on a un smartphone ?",
    ],
  }),
  ...deck("wyr", {
    1: [
      "easy",
      "Tu préfères ne plus jamais manger de fromage ou ne plus jamais manger de pain ?",
    ],
    2: ["easy", "Tu préfères des vacances à la mer ou à la montagne ?"],
    3: ["easy", "Tu préfères pouvoir voler ou devenir invisible ?"],
    4: [
      "medium",
      "Tu préfères un travail passionnant mal payé ou un travail ennuyeux très bien payé ?",
    ],
    5: [
      "medium",
      "Tu préfères vivre en ville sans voiture ou à la campagne sans internet ?",
    ],
    6: [
      "medium",
      "Tu préfères avoir toujours cinq minutes d'avance ou toujours dix minutes de retard ?",
    ],
    7: ["hard", "Tu préfères connaître l'avenir ou pouvoir changer le passé ?"],
  }),
  ...deck("hypo", {
    1: ["easy", "Si tu ouvrais une boutique dans ta rue, ce serait quoi ?"],
    2: [
      "easy",
      "Si ton animal de compagnie pouvait parler une journée, que dirait-il ?",
    ],
    3: [
      "medium",
      "Et si la semaine de travail passait à quatre jours pour tout le monde, que ferais-tu du cinquième ?",
    ],
    4: [
      "medium",
      "Si tu devais vivre un an dans un autre pays, lequel choisirais-tu, et pourquoi ?",
    ],
    5: [
      "medium",
      "Si internet disparaissait pendant un mois, qu'est-ce qui te manquerait vraiment ?",
    ],
    6: [
      "hard",
      "Et si on ne pouvait plus rien acheter de neuf pendant un an ?",
    ],
    7: ["hard", "Si tu pouvais effacer un seul souvenir, le ferais-tu ?"],
  }),
  ...deck("makan", {
    1: [
      "easy",
      "Pain au chocolat ou chocolatine : tranche le débat une bonne fois pour toutes.",
    ],
    2: ["easy", "Crêpe ou galette : laquelle mérite la première place ?"],
    3: ["medium", "La raclette, un plat d'hiver ou un plat de toute l'année ?"],
    4: ["medium", "La baguette : bien cuite ou pas trop ?"],
    5: [
      "medium",
      "A-t-on le droit de demander du ketchup dans un restaurant gastronomique ?",
    ],
    6: [
      "hard",
      "Faut-il protéger les recettes traditionnelles, ou les laisser évoluer ?",
    ],
    7: [
      "hard",
      "Le repas du dimanche en famille : tradition précieuse ou obligation épuisante ?",
    ],
  }),
  ...deck("story", {
    1: ["easy", "Raconte la pire coupe de cheveux de ta vie."],
    2: [
      "easy",
      "Raconte un repas de famille dont tout le monde se souvient encore.",
    ],
    3: [
      "medium",
      "Raconte une fois où tu t'es perdu, et ce que tu as découvert en chemin.",
    ],
    4: [
      "medium",
      "Raconte ton premier jour dans un nouveau travail ou une nouvelle école.",
    ],
    5: ["medium", "Raconte une fois où un inconnu t'a surpris."],
    6: ["hard", "Raconte une décision qui a changé la suite de ta vie."],
    7: ["hard", "Raconte une erreur dont tu es finalement content."],
  }),
];

const curveballs: string[] = [
  "Tu peux donner un exemple précis ?",
  "Quel est l'argument le plus fort contre ton avis ?",
  "Qu'est-ce qui pourrait te faire changer d'avis ?",
  "Si tu devais résumer ça en une phrase, ce serait quoi ?",
  "Qui ne serait pas d'accord avec toi, et pourquoi ?",
  "Tu aurais dit la même chose il y a cinq ans ?",
  "C'est vrai partout, ou seulement chez nous ?",
  "Qu'est-ce que tu voudrais qu'on retienne ?",
  "Tu as un exemple qui contredit ton propos ?",
  "Concrètement, tu ferais quoi dès demain matin ?",
  "Qui paie la facture si tu te trompes ?",
  "Comment l'expliquerais-tu à quelqu'un de sceptique ?",
].map(typo);

export const pack: LangPack = {
  lang: "fr",
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
