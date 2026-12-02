/**
 * Español. Written for Spain and Latin America alike: "tú" throughout, and
 * words both sides of the Atlantic read without stopping ("teléfono" rather
 * than "móvil" or "celular" where it matters). Topics are written for
 * Spanish speakers, not translated from the English deck.
 */

import type { Strings } from "../../strings";
import type { Difficulty, Prompt } from "../../types";
import type { LangPack } from "../pack";

const lang = "es" as const;

function spoken(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} segundo${s === 1 ? "" : "s"}`;
  const m = s / 60;
  return `${m} minuto${m === 1 ? "" : "s"}`;
}

function short(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "ninguno";
  if (s < 60 || s % 60 !== 0) return `${s} s`;
  return `${s / 60} min`;
}

const plural = (n: number, one: string, many: string): string =>
  n === 1 ? one : many;

const strings: Strings = {
  lang,
  modes: {
    random: "Aleatorio",
    interview: "Entrevista",
    vocab: "Vocabulario",
    research: "Investigación",
    corporate: "Empresa",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Modo de práctica",
    themeTo: (dark) => `Cambiar al tema ${dark ? "claro" : "oscuro"}`,
    langLabel: "Idioma",
    lookTo: (toHouse) =>
      toHouse ? "Cambiar al aspecto casa del gato" : "Cambiar al aspecto clásico",
    lookShort: (toHouse) => (toHouse ? "casa del gato" : "aspecto clásico"),
  },
  duration: { spoken, short },
  filters: {
    legend: "Filtros",
    timingLegend: "Tiempos",
    topic: "Tema",
    track: "Categoría",
    level: "Nivel",
    role: "Puesto",
    words: "Palabras",
    meeting: "Reunión",
    register: "Registro",
    audience: "Público",
    structure: "Estructura",
    anything: "Lo que sea",
    any: "Cualquiera",
    auto: "Sugerido",
    difficulty: { easy: "Fácil", medium: "Media", hard: "Difícil" },
    research: "Investigar",
    think: "Pensar",
    speak: "Hablar",
    relaxed: {
      difficulty:
        "Todavía no hay nada de ese nivel aquí, así que entran todos los niveles.",
      role: "No hay preguntas para ese puesto en esta categoría, así que entran todos los puestos.",
      register:
        "Todavía no hay nada en ese registro, así que entran todos los registros.",
    },
    englishCards: "Por ahora, estas tarjetas están en inglés.",
  },
  options: {
    followUps: "Repreguntas",
    typeInstead: "Escribir en vez de hablar",
    voice: "Voz",
    on: "sí",
    off: "no",
  },
  clock: {
    ready: "Listo",
    research: "Investigar",
    think: "Pensar",
    speak: "Hablar",
    followUp: "Responde",
    paused: "En pausa",
    spokeFor: "Hablaste durante",
    of: (t) => `de ${t}`,
    over: (by) => `+${by} de más`,
    stoppedEarly: "parado antes de tiempo",
    finish: {
      short: "un poco corto",
      "on-time": "a tiempo",
      over: "fuera de tiempo",
    },
  },
  lights: {
    none: "Sigue",
    green: "Verde: ya has dicho suficiente",
    amber: "Ámbar: empieza a cerrar",
    red: "Rojo: tiempo",
    ready: "Listo",
    prep: "Tiempo de investigación",
    think: "Tiempo para pensar",
    followUp: "Repregunta",
    done: "Hecho",
  },
  actions: {
    spin: "Girar",
    start: (ms) => `Empezar: piensa ${spoken(ms)}`,
    startResearch: (ms) => `Empezar: investiga ${spoken(ms)}`,
    startSpeaking: "Empezar a hablar",
    spinAgain: "Girar otra vez",
    readyToThink: "Ya he leído bastante",
    readyToSpeak: "Listo: empiezo a hablar",
    pause: "Pausar",
    resume: "Seguir",
    stop: "Parar",
    done: "Hecho",
    answered: "Respondida",
    sameAgain: "El mismo tema otra vez",
    nextRep: (label) => `Siguiente: ${label}`,
    finishWorkout: "Terminar la rutina",
  },
  reel: {
    loading: "Cargando la baraja…",
    placeholder: "Tira de la palanca o pulsa Espacio.",
    placeholderTouch: (spin) => `Tira de la palanca o toca ${spin}.`,
    lever: "Tira de la palanca para un tema nuevo",
  },
  custom: {
    plus: "Crea tu propio modo",
    heading: "Tus modos",
    intro:
      "Prepara una baraja con tus propios temas, como un examen oral o un repaso de conceptos, y compártela con un enlace. Se guarda en este navegador; no se sube nada.",
    empty: "Aún no hay modos. Empieza desde cero o desde una plantilla.",
    create: "Crear un modo",
    templates: "Empezar desde una plantilla",
    templateNote:
      "Barajas de práctica al estilo de exámenes habituales, no material oficial.",
    importFile: "Importar un archivo",
    importFailed: "Ese archivo no es un modo de Soapbox.",
    close: "Cerrar",
    open: "Abrir",
    edit: "Editar",
    share: "Compartir",
    remove: "Eliminar",
    removeConfirm: (title) => `¿Eliminar “${title}” de este navegador?`,
    topicCount: (n) => `${n} ${plural(n, "tema", "temas")}`,
    newTitle: "Nuevo modo",
    editTitle: "Editar modo",
    title: "Título",
    titlePlaceholder: "p. ej., examen oral de Historia",
    topics: "Temas",
    topicsHint:
      "Un tema por línea. Empieza una línea con “-” para añadir un punto de apoyo bajo el tema anterior.",
    topicsPlaceholder:
      "Describe un lugar que te gustaría visitar.\n- dónde está\n- por qué quieres ir\nExplícale la recursividad a alguien que empieza a programar.",
    followUps: "Repreguntas",
    followUpsHint:
      "Opcional. Una por línea; se hacen después de la intervención.",
    ask: "Preguntar después de cada intervención",
    framework: "Estructura sugerida",
    noFramework: "Ninguna",
    design: "Diseño",
    designs: {
      notebook: "Cuaderno",
      stage: "Escenario",
      agenda: "Orden del día",
    },
    designHints: {
      notebook: "Una hoja pautada. Ideal para exámenes orales.",
      stage: "Gira y habla, como en Aleatorio.",
      agenda: "Un orden del día de reunión, para presentaciones.",
    },
    topicLang: "Los temas están en",
    save: "Guardar y abrir",
    cancel: "Cancelar",
    needTopic: "Añade al menos un tema.",
    shareHeading: (title) => `Compartir “${title}”`,
    shareIntro:
      "Cualquiera con este enlace puede abrir el modo. Los temas viajan dentro del propio enlace, así que nunca llegan a nuestro servidor.",
    copyLink: "Copiar enlace",
    copied: "Enlace copiado.",
    download: "Descargar archivo",
    qr: "Código QR para el aula",
    qrTooLong:
      "Demasiados temas para un código QR. Comparte mejor el enlace o el archivo.",
    editNote:
      "Al editar el modo se crea un enlace nuevo; los enlaces antiguos conservan los temas anteriores.",
    sharedBanner:
      "Un modo que alguien compartió contigo. Sus temas los escribió esa persona, no joeee.dev.",
    saveShared: "Guardar en mis modos",
    savedShared: "Guardado en tus modos.",
    tab: (title) => `Tu modo: ${title}`,
  },
  focus: {
    notes: "Notas",
    notesHint: "Opcional: apunta las ideas que quieres tocar.",
    region: "Ronda en curso",
    voiceStart: "Empieza a hablar y el reloj pasará a tu intervención.",
  },
  setup: {
    settings: "Ajustes",
    on: (n) =>
      n === 0
        ? "todos desactivados"
        : `${n} ${plural(n, "activado", "activados")}`,
    adjust: "Ajustar",
    done: "Listo",
    during: "Durante la ronda",
    capture: "Grabación y transcripción",
  },
  steps: {
    label: "Cómo funciona",
    spin: "Gira un tema",
    think: (ms) => `Piensa ${spoken(ms)}`,
    noThink: "Lánzate directamente",
    speak: (ms) => `Habla ${spoken(ms)}`,
  },
  notes: {
    lever: "tira de la palanca",
    ribbon: "tira de la cinta",
    agenda: "tira para el siguiente punto",
  },
  agenda: {
    title: "Orden del día",
    length: "Duración",
    attending: "Asistentes",
    you: "Tú",
    topic: "Tema",
    structure: "Estructura",
    time: "Tiempo",
  },
  detail: {
    jargon: "Jerga",
    move: "Recurso de reunión",
    means: "Significa",
    plain: "En palabras sencillas",
    sayWhen: "Dilo cuando",
    dontWhen: "No lo digas cuando",
    travels: "Suele ir con",
    firm: "Firme",
    neutral: "Neutro",
    soft: "Suave",
    mistake: "Error frecuente",
    useWord: (w, t) =>
      `Usa “${w}” con naturalidad en ${t}: una historia, una opinión, lo que sea.`,
    useTerm: (t) => `Usa “${t}”.`,
    pitchTask: (t) =>
      `Preséntalo en ${t}. Di primero la recomendación y termina con lo que necesitas.`,
    hotseatTask: (t) =>
      `Defiende esta postura durante ${t}. Te van a interrumpir: responde y vuelve a tu idea.`,
    smalltalkTask: (t) =>
      `Responde, añade un detalle del que puedan tirar y devuelve una pregunta. Unos ${t}.`,
    speakingTo: (who, lens) => `Hablas para ${who}: ${lens}.`,
    pronounce: (w) => `Escuchar cómo se pronuncia “${w}”`,
  },
  followUp: {
    heading: "Repregunta",
    of: (i, n) => `Repregunta ${i} de ${n}`,
    interruption: "Interrupción",
    answerIn: (t) => `Responde en ${t}.`,
    backToPoint: "Responde y vuelve a tu idea.",
  },
  pitch: {
    ownToggle: "Presentar mi propia idea",
    ownLabel: "Tu idea, en una frase",
    ownHint:
      "Se queda en esta página. No se guarda ni se envía a ningún sitio.",
    ownUse: "Presentar esta",
    ownClear: "Volver a la baraja",
    ownTag: "Tu idea",
    outline: "Esquema",
    outlineHint: "Unas pocas palabras por casilla, mientras piensas. Opcional.",
  },
  research: {
    heading: "Notas de investigación",
    hint: "Se guardan en este dispositivo mientras escribes.",
    claim: "Tesis",
    support: (n) => `Argumento ${n}`,
    counter: "El mejor contraargumento",
    close: "Cierre",
    cues: "Tarjeta de apoyo",
    cuesHint:
      "Hasta cinco palabras clave. Solo estas se quedan en pantalla mientras hablas.",
    cueCard: "Tu tarjeta de apoyo",
    cueAdd: "Añadir",
    cueRemove: (c) => `Quitar “${c}”`,
    noCues: "Aún no hay palabras clave. Añade unas cuantas antes de hablar.",
    saved: "Guardado",
  },
  silent: {
    label: "Tu respuesta",
    hint: "Escríbela como si la estuvieras diciendo.",
    wrote: (n) => `Escribiste ${n} ${plural(n, "palabra", "palabras")}`,
  },
  workouts: {
    open: "Rutinas",
    close: "Cerrar rutinas",
    heading: "Rutinas",
    intro:
      "Unas cuantas rondas seguidas, para los diez minutos antes del momento de verdad.",
    start: "Empezar",
    reps: (n) => `${n} ${plural(n, "ronda", "rondas")}`,
    progress: (title, step, total) => `${title}: ronda ${step} de ${total}`,
    quit: "Salir de la rutina",
    done: (title) => `${title}: completada.`,
  },
  voice: {
    record: "Grabar",
    transcript: "Transcripción en directo",
    buzzer: "Contador de muletillas",
    recordHint: "El audio se queda en este dispositivo. No se sube nada.",
    transcriptHint:
      "La transcripción en directo usa el servicio de voz de tu navegador. En Chrome, el audio lo procesa Google.",
    transcriptUnsupported:
      "Este navegador no tiene reconocimiento de voz, así que no hay ritmo ni muletillas. Las pausas siguen funcionando si grabas.",
    recordUnsupported: "Este navegador no puede grabar audio aquí.",
    micDenied:
      "El micrófono está bloqueado. Permítelo en la barra de direcciones para grabar.",
    micUnavailable: "No se ha encontrado ningún micrófono.",
    transcriptDenied:
      "El reconocimiento de voz está bloqueado, así que esta ronda no tiene transcripción.",
    network:
      "No se pudo conectar con el servicio de voz; puede que la transcripción esté incompleta.",
    level: "Nivel de entrada",
    fillersLive: (n) =>
      `${n} ${plural(n, "muletilla", "muletillas")} hasta ahora`,
  },
  review: {
    heading: "Cómo te fue",
    heuristic:
      "Contado, no juzgado. Todo lo marcado con “parece” es una suposición a partir de las palabras.",
    firstWord: "Primera palabra",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "un arranque rápido"
        : ms <= 6_000
          ? "un arranque tranquilo"
          : "un arranque lento: di la primera frase antes de que sea perfecta",
    pauses: "Pausas",
    pausesNote: (n, longest) =>
      `${n} de más de un segundo; la más larga, ${longest}`,
    noPauses: "ninguna de más de un segundo",
    pace: "Ritmo",
    wpm: (n) => `${n} palabras por minuto`,
    paceNote: {
      slow: "más bien lento",
      steady: "de conversación",
      fast: "rápido: prueba a hacer una pausa después de tu idea principal",
    },
    fillers: "Muletillas",
    fillersNone: "no se oyó ninguna",
    fillersMs:
      "Palabras en las que te apoyaste (en malayo no es un fallo: solo vale la pena notarlo)",
    hedges: "Atenuantes",
    point: "La idea primero",
    pointYes: "Parece que diste tu idea pronto.",
    pointNo: "Parece que la idea llegó tarde. Prueba a empezar con ella.",
    ask: "La petición",
    askYes: "Parece que cerraste con una petición clara.",
    askNo: "Parece que no hubo una petición clara al final.",
    questionBack: "Devuélvela",
    questionYes: "Parece que devolviste la conversación.",
    questionNo: "Parece que no devolviste ninguna pregunta.",
    term: "Objetivo",
    termUsed: (term, where) => `Usaste “${term}” ${where}.`,
    termMissed: (term) => `“${term}” no salió.`,
    where: {
      early: "al principio",
      middle: "a mitad",
      late: "cerca del final",
    },
    jargon: "Jerga",
    jargonNote: (n, perMin) =>
      `${n} ${plural(n, "palabra de moda", "palabras de moda")}, ${perMin} por minuto`,
    jargonWarn: "Son muchas. La próxima vez, di alguna con palabras sencillas.",
    transcript: "Transcripción",
    typed: "Lo que escribiste",
    playback: "Tu grabación",
    download: "Descargar",
    nothing:
      "Activa Grabar o la Transcripción en directo para ver aquí el ritmo, las pausas y las muletillas.",
  },
  progress: {
    open: "Progreso",
    close: "Cerrar progreso",
    heading: "Progreso",
    intro: (n) =>
      `${n} ${plural(n, "ronda", "rondas")} hasta ahora. Este registro se queda en este dispositivo.`,
    empty: "Termina una ronda y aparecerá aquí.",
    firstWord: "Primera palabra",
    pace: "Ritmo",
    fillers: "Muletillas por minuto",
    onTime: "Terminadas a tiempo",
    latest: "última",
    usual: "habitual",
    lowerBetter: "Cuanto más bajo, mejor.",
    band: "La franja sombreada es un ritmo estable.",
    needsRecord: "Activa Grabar para seguir esto.",
    needsTranscript: "Activa la transcripción en directo para seguir esto.",
    onTimeNote: (n, total) => `${n} de las últimas ${total}, a tiempo.`,
    finish: { short: "corta", "on-time": "a tiempo", over: "larga" },
    trail: (label, values) =>
      `${label}, de la más antigua a la más reciente: ${values}`,
    clear: "Borrar mis datos",
    clearWarn:
      "Esto borra tu progreso, tu racha, tus notas de investigación y tus ajustes en este dispositivo. No se puede deshacer.",
    clearYes: "Sí, borrarlo",
    clearNo: "Conservarlo",
    cleared:
      "Borrado. Tu progreso, tu racha y tus notas ya no están en este dispositivo, y los ajustes han vuelto a los valores por defecto.",
    measure: "Medida",
    lastReps: "Últimas 20 rondas",
  },
  daily: {
    open: "Soapbox del día",
    strip: (day) =>
      `Soapbox del día, ${day}. El mismo tema para todo el mundo hoy.`,
    streak: (n) => `Racha de ${n} ${plural(n, "día", "días")}`,
    best: (n) => `récord: ${n}`,
    days: (n) =>
      `${n} ${plural(n, "día", "días")} ${plural(n, "seguido", "seguidos")}`,
    doneToday: "Hecho hoy",
    notYet: "Aún no lo has hecho hoy",
    leave: "Salir del reto diario",
  },
  receipt: {
    save: "Guardar tarjeta",
    making: "Creando la tarjeta…",
    saved: "Tarjeta guardada.",
    shared: "Tarjeta compartida.",
    failed: "No se pudo crear la tarjeta en este navegador.",
    kicker: (stamp) => `Tarjeta de ronda · ${stamp}`,
    dailyKicker: (day) => `Soapbox del día · ${day}`,
    spoke: "Hablé",
    of: (spoke, target) => `${spoke} de ${target}`,
    finish: "Final",
    firstWord: "Primera palabra",
    pace: "Ritmo",
    fillers: "Muletillas",
    streak: "Racha",
    yourTurn: "El mismo tema, ahora te toca:",
    tagline: "piensa rápido, habla claro",
    fileName: "tarjeta-soapbox",
  },
  coach: {
    open: "Coach",
    close: "Cerrar ajustes del coach",
    heading: "Coach",
    lead: "Consigue tu propio coach de oratoria.",
    what: "Después de una ronda, el coach lee lo que dijiste y te devuelve correcciones de gramática, lo que te cuestan las muletillas y los atenuantes, cómo repartiste tu intervención del inicio al cierre y una versión más concisa para probar la próxima vez.",
    stepsLabel: "Cómo funciona",
    steps: [
      "Elige un proveedor y pega una clave de API suya.",
      "Haz una ronda con la transcripción en directo activada, o escribe tu respuesta.",
      "Pulsa Preguntar al coach, debajo del análisis de la ronda.",
    ],
    privacy:
      "Funciona con tu propia clave, directamente de este navegador al proveedor. joeee.dev nunca ve la clave ni tus palabras, y el audio nunca sale de tu dispositivo.",
    provider: "Proveedor",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "Clave de API",
    keyPlaceholder: "Pega tu clave",
    keyHeld: (remembered) =>
      remembered
        ? "Hay una clave recordada en este dispositivo."
        : "La clave solo se guarda durante esta visita.",
    getKey: "Conseguir una clave",
    safeKey: {
      gemini:
        "Lo mejor: una clave restringida a la Generative Language API y a joeee.dev.",
      anthropic:
        "Lo mejor: una clave en un espacio de trabajo con límite de gasto.",
      openai: "Lo mejor: una clave de proyecto con presupuesto.",
    },
    remember: "Recordar en este dispositivo",
    rememberWarn:
      "Cualquiera con acceso a este navegador puede leerla. Usa una clave con límite de gasto.",
    check: "Comprobar clave",
    checking: "Comprobando…",
    ready: (n) =>
      `La clave funciona. ${n} ${plural(n, "modelo", "modelos")} para elegir.`,
    forget: "Olvidar clave",
    forgotten: "Clave olvidada.",
    model: "Modelo",
    chooseModel: "Elige un modelo",
    customModel: "O escribe el id de un modelo",
    suggested: "sugerido",
    cheap: "más barato",
    claudeCost:
      "Unos 0,02–0,03 USD por ronda con Opus 5, 0,01 USD con Sonnet 5 y 0,005 USD con Haiku 4.5, a cargo de tu clave.",
    pricing: "Precios",
    errors: {
      "bad-key": "Esa clave no se aceptó. Revísala y vuelve a intentarlo.",
      "no-access":
        "La clave funciona, pero no puede usar ningún modelo adecuado.",
      model: "Ese modelo no está disponible para esta clave. Elige otro.",
      "rate-limit":
        "Tu proveedor está limitando esta clave. Espera un minuto y vuelve a intentarlo.",
      credit: "La cuenta de esta clave se ha quedado sin saldo.",
      network:
        "No se pudo conectar con el proveedor desde este navegador. Revisa tu conexión o cualquier bloqueador.",
      timeout: "El proveedor tardó más de 30 segundos. Vuelve a intentarlo.",
      refused: "El modelo prefirió no responder a esto.",
      shape: "El coach respondió en un formato que no pudimos leer.",
      unknown: "Algo salió mal con el proveedor. Vuelve a intentarlo.",
    },
    ask: "Preguntar al coach",
    asking: "El coach está leyendo…",
    retry: "Reintentar",
    settings: "Ajustes del coach",
    needsWords:
      "El coach necesita tus palabras: activa la transcripción en directo o escribe tu respuesta.",
    needsKey: "Añade tu clave en los ajustes del coach para preguntarle.",
    sends: (provider) => `Envía tus palabras, no el audio, a ${provider}.`,
    capped: "Solo se envían las primeras 1500 palabras.",
    structure: "Método",
    present: "está",
    missing: "falta",
    pointFirst: "La idea primero",
    theAsk: "La petición",
    terms: "La palabra",
    natural: "natural",
    forced: "forzada",
    strengths: "Funcionó",
    fixes: "Próxima ronda",
    tighter: "Una versión más concisa",
    curveball: "Una repregunta que te podrían hacer",
    from: (model) =>
      `De ${model}. Los consejos de una IA pueden fallar; tú decides.`,
    askHint:
      "Correcciones de gramática, consejos sobre muletillas y seguridad, cómo repartiste tu intervención y una versión más concisa.",
    grammar: "Gramática",
    grammarNone: "Ningún fallo de gramática que merezca corregirse.",
    before: "Antes",
    after: "Después",
    fillerRate: "Frecuencia de muletillas",
    flagged: (n) => `${n} ${plural(n, "señalada", "señaladas")}`,
    fillersNone: "Ninguna muletilla señalada.",
    confidence: "Seguridad",
    hedgeCount: (n) => `${n} ${plural(n, "atenuante", "atenuantes")}`,
    hedgesNone: "Ningún atenuante. Tus ideas llegaron con fuerza.",
    speechStructure: "Estructura del discurso",
    parts: { open: "Inicio", body: "Desarrollo", close: "Cierre" },
  },
  footer: {
    copy: "Copiar el enlace a este tema",
    copied: "Enlace copiado",
    keys: "Teclas",
    keySpin: "Girar",
    keyEnter: "Empezar y luego avanzar",
    keyEsc: "Parar la ronda",
    keyHelp: "Mostrar u ocultar esta lista",
    intro: "Ver la introducción",
  },
  say: {
    newPrompt: (t) => `Tema nuevo: ${t}`,
    research: (t) => `Tiempo de investigación: ${t}.`,
    think: (t) => `Piensa durante ${t}.`,
    speak: (t) => `Habla ya. Tienes ${t}.`,
    followUp: (q) => `Repregunta: ${q}`,
    time: "Tiempo.",
    done: (t) => `Hecho. Hablaste durante ${t}.`,
    copied: "Enlace copiado.",
    copyFailed: "No se pudo copiar. El enlace está en la barra de direcciones.",
  },
};

const labels: LangPack["labels"] = {
  categories: {
    "random.general": "General",
    "random.hot": "Opiniones polémicas",
    "random.worst": "Defiende lo indefendible",
    "random.eli5": "Explícaselo a un niño de 5 años",
    "random.roast": "Critica algo popular",
    "random.pitch": "Pitch de un minuto",
    "random.money": "Dinero",
    "random.tech": "Tecnología",
    "random.wyr": "¿Qué prefieres?",
    "random.hypo": "¿Y si…?",
    "random.makan": "Debates de comida",
    "random.story": "Para empezar una historia",
    "interview.about": "Háblame de ti",
    "interview.behavioural": "Conductuales",
    "interview.motivation": "Motivación",
    "interview.conflict": "Conflictos",
    "interview.failure": "Fracasos",
    "interview.leadership": "Liderazgo",
    "interview.product": "Visión de producto",
    "interview.case": "Casos y estimaciones",
    "interview.technical": "Explica tu trabajo",
    "interview.closing": "Preguntas de cierre",
    "research.society": "Sociedad",
    "research.tech": "Tecnología",
    "research.economy": "Economía",
    "research.environment": "Medio ambiente",
    "research.health": "Salud",
    "research.education": "Educación",
  },
  vocabLevels: {
    everyday: "Mejora del día a día",
    professional: "Profesional",
    advanced: "Avanzado",
    idiom: "Expresiones",
  },
  drills: {
    jargon: "Práctica de jerga",
    moves: "Recursos de reunión",
    pitch: "Preséntalo",
    hotseat: "En el punto de mira",
    smalltalk: "Charla informal",
  },
  registers: {
    workhorse: {
      label: "Todoterreno",
      note: "Neutra y útil. Úsala sin miedo.",
    },
    handy: { label: "Práctica", note: "Bien con moderación." },
    buzzword: {
      label: "De moda",
      note: "Reconócela. Úsala poco.",
    },
    cringe: {
      label: "Vergüenza ajena",
      note: "Entiende lo que significa. No la digas nunca.",
    },
  },
  roles: {
    general: "Cualquier puesto",
    engineering: "Ingeniería",
    data: "Datos e IA",
    product: "Producto",
    ops: "Operaciones y logística",
    sales: "Ventas y desarrollo de negocio",
  },
  audiences: {
    manager: {
      label: "Tu jefe",
      lens: "Por qué ahora y cuánto le cuesta al equipo",
    },
    cfo: {
      label: "El director financiero",
      lens: "Coste, retorno y riesgo",
    },
    engineers: {
      label: "Ingenieros",
      lens: "Cómo funciona y quién lo mantiene",
    },
    client: {
      label: "Un cliente",
      lens: "Qué cambia para él",
    },
    ceo: {
      label: "El CEO, 30 segundos",
      lens: "Una frase: ¿por qué debería importarle?",
    },
  },
  frameworks: {
    prep: {
      title: "Punto, Razón, Ejemplo, Punto",
      bestFor: "Opiniones y respuestas rápidas",
      beats: {
        point: { label: "Punto", cue: "Di tu respuesta en una frase." },
        reason: { label: "Razón", cue: "Da la razón principal." },
        example: {
          label: "Ejemplo",
          cue: "Hazlo concreto con un ejemplo.",
        },
        "point-again": {
          label: "Punto",
          cue: "Remata: repite la idea.",
        },
      },
    },
    star: {
      title: "Situación, Tarea, Acción, Resultado",
      bestFor: "Preguntas de entrevista conductual e historias",
      beats: {
        situation: {
          label: "Situación",
          cue: "Sitúa la escena en pocas palabras.",
        },
        task: { label: "Tarea", cue: "¿Qué te tocaba resolver a ti?" },
        action: {
          label: "Acción",
          cue: "Lo que hiciste. Di “yo”, no “nosotros”.",
        },
        result: {
          label: "Resultado",
          cue: "El resultado, con una cifra si la tienes.",
        },
      },
    },
    ppf: {
      title: "Pasado, Presente, Futuro",
      bestFor: "“Háblame de ti” y cómo has cambiado con el tiempo",
      beats: {
        past: {
          label: "Pasado",
          cue: "Dónde empezaste y qué te marcó.",
        },
        present: {
          label: "Presente",
          cue: "Qué haces ahora y en qué eres bueno.",
        },
        future: {
          label: "Futuro",
          cue: "Hacia dónde vas, y por qué aquí.",
        },
      },
    },
    mece: {
      title: "Mutuamente excluyentes, colectivamente exhaustivos",
      bestFor: "Casos, estimaciones y problemas enredados",
      beats: {
        frame: {
          label: "Encuadre",
          cue: "Reformula la pregunta y explica tu enfoque.",
        },
        buckets: {
          label: "Bloques",
          cue: "Divídelo en 2–4 partes que no se solapen.",
        },
        walk: { label: "Recorrido", cue: "Repasa cada parte por turnos." },
        answer: {
          label: "Respuesta",
          cue: "Júntalo todo en una sola respuesta.",
        },
      },
    },
    bluf: {
      title: "La conclusión, lo primero",
      bestFor: "Informes a directivos y salas con prisa",
      beats: {
        "bottom-line": {
          label: "Conclusión",
          cue: "La decisión o el titular, primero.",
        },
        why: { label: "Por qué", cue: "Dos o tres razones, no más." },
        ask: {
          label: "La petición",
          cue: "Qué necesitas de ellos, y para cuándo.",
        },
      },
    },
    scqa: {
      title: "Situación, Complicación, Pregunta, Respuesta",
      bestFor: "Presentar una idea que necesita contexto",
      beats: {
        situation: {
          label: "Situación",
          cue: "Lo que todo el mundo ya da por hecho.",
        },
        complication: {
          label: "Complicación",
          cue: "Qué ha cambiado o qué está fallando.",
        },
        question: {
          label: "Pregunta",
          cue: "La pregunta que eso plantea.",
        },
        answer: {
          label: "Respuesta",
          cue: "Tu idea, y por qué responde a esa pregunta.",
        },
      },
    },
    por: {
      title: "Problema, Opciones, Recomendación",
      bestFor: "Propuestas y pedir una decisión",
      beats: {
        problem: {
          label: "Problema",
          cue: "El problema y lo que cuesta.",
        },
        options: {
          label: "Opciones",
          cue: "Dos o tres opciones, sopesadas con honestidad.",
        },
        recommendation: {
          label: "Recomendación",
          cue: "Cuál, por qué y qué necesitas.",
        },
      },
    },
    pyramid: {
      title: "Primero la respuesta, luego los argumentos agrupados",
      bestFor: "Argumentos con pruebas",
      beats: {
        answer: {
          label: "Respuesta",
          cue: "Tu conclusión en una frase.",
        },
        supports: {
          label: "Tres argumentos",
          cue: "Anuncia las tres razones de entrada.",
        },
        evidence: {
          label: "Pruebas",
          cue: "Respalda cada una con un dato o un ejemplo.",
        },
      },
    },
    wsn: {
      title: "Qué, Y qué, Y ahora qué",
      bestFor: "Noticias, datos y retrospectivas",
      beats: {
        what: { label: "Qué", cue: "El hecho, sin adornos." },
        "so-what": {
          label: "Y qué",
          cue: "Por qué le importa a este público.",
        },
        "now-what": { label: "Y ahora qué", cue: "El siguiente paso." },
      },
    },
    tennis: {
      title: "Responde, añade un detalle, devuélvela",
      bestFor: "Charla informal",
      beats: {
        answer: { label: "Responde", cue: "Contesta a la pregunta." },
        detail: {
          label: "Detalle",
          cue: "Añade un detalle del que puedan tirar.",
        },
        question: {
          label: "Devuélvela",
          cue: "Termina con una pregunta para la otra persona.",
        },
      },
    },
  },
  workouts: {
    standup: {
      title: "Calentamiento antes de la reunión diaria",
      blurb:
        "Charla informal, una frase de estado con la jerga justa y saber decir “no lo sé” con soltura.",
      steps: ["Charla informal", "Frase con jerga", "Decir “no lo sé”"],
    },
    "pitch-prep": {
      title: "Preparar una presentación",
      blurb:
        "Empieza por la idea, preséntasela al director financiero y aguanta el tipo en el punto de mira.",
      steps: [
        "Empezar por la idea",
        "Presentar al director financiero",
        "En el punto de mira",
      ],
    },
    "tough-room": {
      title: "Sala difícil",
      blurb:
        "Discrepar con buenas formas, frenar el alcance y dar malas noticias sin esconderlas.",
      steps: [
        "Discrepar con buenas formas",
        "Frenar el alcance",
        "Dar malas noticias",
      ],
    },
    "interview-morning": {
      title: "Mañana de entrevista",
      blurb:
        "Háblame de ti, una historia conductual y las preguntas del final.",
      steps: ["Sobre ti", "Una historia conductual", "Preguntas de cierre"],
    },
    "table-topics": {
      title: "Temas improvisados",
      blurb:
        "Tres temas al azar, noventa segundos cada uno, como en un club de oratoria.",
      steps: ["Tema uno", "Tema dos", "Tema tres"],
    },
    accordion: {
      title: "El acordeón",
      blurb:
        "Un mismo tema tres veces: dos minutos, luego uno, luego quince segundos. Así encuentras tu verdadera idea.",
      steps: ["Dos minutos", "Un minuto", "Quince segundos"],
    },
  },
};

const analysis: LangPack["analysis"] = {
  fillers: [
    "eh",
    "ehh",
    "em",
    "emm",
    "mmm",
    "o sea",
    "en plan",
    "digamos",
    "básicamente",
    "literalmente",
  ],
  hedges: [
    "creo que",
    "me parece que",
    "quizás",
    "quizá",
    "tal vez",
    "a lo mejor",
    "supongo",
    "más o menos",
    "un poco",
  ],
  pointCues: [
    "mi propuesta es",
    "propongo",
    "recomiendo",
    "mi recomendación",
    "sugiero",
    "deberíamos",
    "creo que deberíamos",
    "la respuesta es",
    "en resumen",
    "en pocas palabras",
    "lo que quiero decir es",
    "mi opinión es",
    "sí porque",
    "no porque",
  ],
  askCues: [
    "necesito",
    "necesitamos",
    "lo que necesito",
    "mi petición",
    "te pido",
    "les pido",
    "os pido",
    "aprobación",
    "aprobar",
    "una decisión",
    "podemos",
    "podríamos",
  ],
  questionBack: [
    "y tú",
    "y usted",
    "y a ti",
    "qué tal tú",
    "tú qué opinas",
    "qué piensas tú",
    "alguna vez has",
    "te gusta",
    "cuál es el tuyo",
    "y ustedes",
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
    ["easy", "¿Eres más de playa o de montaña? Convéncenos."],
    ["easy", "¿Qué hace que una sobremesa sea perfecta?"],
    ["easy", "¿Cuál es la mejor época del año en tu ciudad, y por qué?"],
    ["medium", "¿Qué tradición familiar te gustaría conservar toda la vida?"],
    ["medium", "¿Hay que saludar a todo el mundo al entrar en un ascensor?"],
    ["hard", "¿La puntualidad es una cuestión de respeto o de cultura?"],
    [
      "hard",
      "¿Es mejor quedarte en tu ciudad de siempre o irte lejos al menos una vez en la vida?",
    ],
  ]),
  ...deck("hot", [
    ["easy", "Mandar audios de cinco minutos por WhatsApp debería ser delito."],
    ["easy", "En las bodas debería haber un límite de tres reguetones."],
    [
      "medium",
      "Los chats de grupo del trabajo deberían silenciarse solos a las seis de la tarde.",
    ],
    ["medium", "Casi ninguna serie necesita más de una temporada."],
    ["medium", "Tutear al jefe es mejor para todos."],
    [
      "hard",
      "Tener planes todos los fines de semana agota; aburrirse también es necesario.",
    ],
    [
      "hard",
      "Saber explicar tu trabajo importa más que ser el mejor haciéndolo.",
    ],
  ]),
  ...deck("worst", [
    [
      "easy",
      "Defiende esto: los calcetines con chanclas son el colmo de la elegancia.",
    ],
    [
      "easy",
      "Defiende esto: el despertador debería sonar a las cinco de la mañana, domingos incluidos.",
    ],
    [
      "medium",
      "Defiende esto: ninguna reunión debería durar menos de tres horas.",
    ],
    [
      "medium",
      "Defiende esto: dejar a alguien en visto es lo más educado que puedes hacer.",
    ],
    [
      "medium",
      "Defiende esto: los villancicos deberían sonar desde septiembre.",
    ],
    [
      "hard",
      "Defiende esto: quien llega tarde a una cita demuestra más respeto que quien llega puntual.",
    ],
    [
      "hard",
      "Defiende esto: todas las decisiones de un equipo deberían tomarse a piedra, papel o tijera.",
    ],
  ]),
  ...deck("eli5", [
    [
      "easy",
      "Explícale a un niño de cinco años por qué hay que dormir aunque no tengas sueño.",
    ],
    ["easy", "Explícale a un niño de cinco años por qué el mar es salado."],
    ["medium", "Explícale a un niño de cinco años qué es una hipoteca."],
    [
      "medium",
      "Explícale a un niño de cinco años cómo llega un paquete desde otro país hasta tu puerta.",
    ],
    [
      "medium",
      "Explícale a un niño de cinco años por qué las cosas cuestan cada vez más.",
    ],
    [
      "hard",
      "Explícale a un niño de cinco años qué es la inteligencia artificial, y qué no es.",
    ],
    [
      "hard",
      "Explícale a un niño de cinco años qué es la bolsa y por qué sube y baja.",
    ],
  ]),
  ...deck("roast", [
    ["easy", "Critica sin piedad el grupo de WhatsApp de la familia."],
    ["easy", "Critica sin piedad las cajas de autoservicio del supermercado."],
    [
      "medium",
      "Critica sin piedad las reuniones que podrían haber sido un correo.",
    ],
    [
      "medium",
      "Critica sin piedad las plataformas de streaming que suben el precio cada año.",
    ],
    ["medium", "Critica sin piedad la cena de Navidad de la empresa."],
    [
      "hard",
      "Critica sin piedad las frases motivadoras de las redes sociales.",
    ],
    [
      "hard",
      "Critica sin piedad la cultura de “trabaja mientras los demás duermen”.",
    ],
  ]),
  ...deck("pitch", [
    [
      "easy",
      "Vende una app que te dice qué bar tiene mesa libre en la terraza ahora mismo.",
    ],
    ["easy", "Vende un sabor nuevo de helado y explica por qué va a triunfar."],
    ["easy", "Vende un invento para no volver a perder las llaves nunca más."],
    [
      "medium",
      "Vende un servicio que organiza por ti la cena de grupo con veinte amigos.",
    ],
    [
      "medium",
      "Vende una app que reparte los gastos de un viaje sin discusiones.",
    ],
    [
      "hard",
      "Vende un negocio que ayude a las tiendas de barrio a competir con las grandes plataformas online, y di cómo gana dinero.",
    ],
    ["hard", "Vende una suscripción mensual que la gente pagaría encantada."],
  ]),
  ...deck("money", [
    ["easy", "¿Efectivo o tarjeta? Elige un bando."],
    [
      "easy",
      "¿Cuál es la mejor compra que has hecho, y por qué valió la pena?",
    ],
    [
      "easy",
      "En una cena con amigos, ¿se paga a partes iguales o cada uno lo suyo?",
    ],
    ["medium", "¿Hay que prestarle dinero a un amigo?"],
    [
      "medium",
      "¿Es mejor alquilar toda la vida o hacer lo imposible por comprar una casa?",
    ],
    ["hard", "¿Las parejas deberían tener las cuentas juntas o separadas?"],
    ["hard", "¿A partir de cierta cantidad, el dinero deja de dar felicidad?"],
  ]),
  ...deck("tech", [
    ["easy", "Si tuvieras que borrar una app para siempre, ¿cuál sería?"],
    ["easy", "¿Libro de papel o libro electrónico? Solo puede quedar uno."],
    [
      "medium",
      "¿Los niños deberían tener su propio teléfono antes de los doce años?",
    ],
    [
      "medium",
      "¿Es de mala educación mirar el teléfono en una comida con amigos?",
    ],
    [
      "medium",
      "¿La inteligencia artificial hará el trabajo más interesante o más aburrido?",
    ],
    [
      "hard",
      "¿Quién debería responder cuando un algoritmo toma una decisión que hace daño?",
    ],
    ["hard", "¿Deberíamos tener derecho a que internet se olvide de nosotros?"],
  ]),
  ...deck("wyr", [
    ["easy", "¿Qué prefieres: renunciar al café o al postre para siempre?"],
    [
      "easy",
      "¿Qué prefieres: un mes de vacaciones al año o un puente largo cada mes?",
    ],
    [
      "easy",
      "¿Qué prefieres: vuelos gratis de por vida o comida gratis de por vida?",
    ],
    [
      "medium",
      "¿Qué prefieres: hablar todos los idiomas o tocar todos los instrumentos?",
    ],
    [
      "medium",
      "¿Qué prefieres: un jefe genial en un trabajo aburrido o un jefe terrible en un trabajo apasionante?",
    ],
    [
      "hard",
      "¿Qué prefieres: ser muy rico y anónimo, o famoso con un sueldo normal?",
    ],
    [
      "hard",
      "¿Qué prefieres: que te recuerden por tu bondad o por tu talento?",
    ],
  ]),
  ...deck("hypo", [
    [
      "easy",
      "Si pudieras añadir un día festivo al calendario, ¿qué celebraría?",
    ],
    [
      "easy",
      "Si pudieras dominar una habilidad de la noche a la mañana, ¿cuál elegirías?",
    ],
    [
      "medium",
      "Si la siesta fuera obligatoria en todo el mundo, ¿qué cambiaría en tu día a día?",
    ],
    ["medium", "Si todos los trabajos pagaran lo mismo, ¿a qué te dedicarías?"],
    [
      "medium",
      "Si tu teléfono solo pudiera tener tres apps, ¿con cuáles te quedarías?",
    ],
    ["hard", "Si nadie pudiera volver a mentir, ¿el mundo sería mejor o peor?"],
    [
      "hard",
      "Si pudieras borrar un invento de la historia, ¿cuál borrarías y por qué?",
    ],
  ]),
  ...deck("makan", [
    [
      "easy",
      "Tortilla de patatas: ¿con cebolla o sin cebolla? Defiende tu bando.",
    ],
    ["easy", "Tacos: ¿tortilla de maíz o de harina? Solo puede ganar una."],
    ["easy", "Las empanadas, ¿se comen con la mano o con cubiertos?"],
    ["medium", "¿La paella con chorizo es un crimen o una evolución natural?"],
    ["medium", "¿Cuál es el plato más infravalorado de tu país?"],
    [
      "hard",
      "¿La comida a domicilio está acabando con el bar de toda la vida?",
    ],
    [
      "hard",
      "¿Una receta tradicional debería cambiar para adaptarse a los gustos de hoy?",
    ],
  ]),
  ...deck("story", [
    [
      "easy",
      "Cuéntanos una vez que un plan se vino abajo en el último minuto.",
    ],
    ["easy", "Cuéntanos el mejor consejo que ignoraste."],
    ["easy", "Cuéntanos la mejor comida de tu vida."],
    ["medium", "Cuéntanos una vez que un desconocido te echó una mano."],
    ["medium", "Cuéntanos tu primer trabajo y lo que aprendiste de él."],
    ["hard", "Cuéntanos una decisión de la que todavía dudas."],
    [
      "hard",
      "Cuéntanos una vez que tuviste que dar una noticia que nadie quería oír.",
    ],
  ]),
];

const curveballs: string[] = [
  "¿Puedes darme un ejemplo concreto?",
  "¿Cuál es el argumento más fuerte en contra de lo que dices?",
  "¿Habrías dicho lo mismo hace cinco años?",
  "Si tuvieras que resumirlo en una frase, ¿cuál sería?",
  "¿Qué te haría cambiar de opinión?",
  "¿Quién no estaría de acuerdo contigo, y por qué?",
  "¿Qué es lo único que quieres que la gente recuerde?",
  "¿Eso vale en todas partes o solo aquí?",
  "¿Cómo se lo explicarías a alguien que piensa lo contrario?",
  "¿Qué ejemplo no encaja con tu argumento?",
  "Si te equivocas, ¿quién paga las consecuencias?",
  "¿Qué harías al respecto mañana por la mañana?",
];

export const pack: LangPack = {
  lang,
  strings,
  labels,
  analysis,
  topics,
  curveballs,
};
