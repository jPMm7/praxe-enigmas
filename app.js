/* =========================================================
   CONFIGURAÇÃO SUPABASE (VÍDEOS EM TEMPO REAL)
   ========================================================= */
const SUPABASE_CONFIG = {
  url: "https://wmkznagktsbrxfxndkbo.supabase.co",
  publishableKey: "sb_publishable_jsgTUlB7ThyosAD0KP-ffw_pcQv4cqG",
  bucket: "shot-videos",
  table: "video_submissions",
  distractionsBucket: "distraction-images",
  distractionsTable: "distractions",
  dismissalsTable: "distraction_dismissals",
  miniPresetsTable: "mini_presets",
  helpBucket: "help-photos",
  helpTable: "help_requests",
  teamProgressTable: "team_progress"
};

const STAGE_META = {
  intro: { step: 0, enigmaNum: 1, label: "Início" },
  enigma1: { step: 1, enigmaNum: 1, label: "Enigma #01 — Giroscópio" },
  clue1: { step: 2, enigmaNum: 2, label: "Pista #01 — A caminho do Shot" },
  enigma2: { step: 3, enigmaNum: 2, label: "Desafio #02 — Vídeo do Shot" },
  clue2: { step: 4, enigmaNum: 3, label: "Pista #02 — Áudio em Russo" },
  enigma3: { step: 5, enigmaNum: 3, label: "Enigma #03 — Caça ao QR Code" },
  clue3: { step: 6, enigmaNum: 4, label: "Pista #03 — Spot da Bola" },
  enigma4: { step: 7, enigmaNum: 4, label: "Enigma #04 — Mensagem + Almofariz" },
  clue4: { step: 8, enigmaNum: 5, label: "Pista #04 — A caminho do #05" },
  enigma5: { step: 9, enigmaNum: 5, label: "Enigma #05 — Pica-Pau Amarelo" }
};

const HELP_REFERENCE_POSES = [
  "assets/poses/pose-01.png",
  "assets/poses/pose-02.jpg",
  "assets/poses/pose-03.jpg",
  "assets/poses/pose-04.jpg",
  "assets/poses/pose-05.jpg",
  "assets/poses/pose-06.png",
  "assets/poses/pose-07.jpg",
  "assets/poses/pose-08.jpg",
  "assets/poses/pose-09.jpg",
  "assets/poses/pose-10.jpg",
  "assets/poses/pose-11.jpg",
  "assets/poses/pose-12.jpg",
  "assets/poses/pose-13.jpg",
  "assets/poses/pose-14.jpg"
];

const supabaseClient =
  typeof window.supabase !== "undefined" &&
  typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(
        SUPABASE_CONFIG.url,
        SUPABASE_CONFIG.publishableKey
      )
    : null;

/* =========================================================
   CONFIGURAÇÃO DOS ENIGMAS
   ========================================================= */
const ENIGMAS = {
  enigma1: {
    id: 1,
    question: "Em que ano se matriculou pela primeira vez o Pai Natal de Inph?",
    answer: 2010,
    minPin: 0,
    maxPin: 9999,
    startPin: 0,
    flatGammaTolerance: 3.5,
    flatBetaTolerance: 3.0,
    lockDurationMs: 3000,
    clueMoovitUrl: "moovit://directions?dest_lat=41.177528&dest_lon=-8.595806&dest_name=Destino%20Secreto&partner_id=PraxeEnigmas",
    clueMoovitWebFallback: "https://www.moovit.com/?to=Destino%20Secreto&tll=41.177528_-8.595806&lang=pt",
    clue: "Abre o trajeto no Moovit para descobrires onde fica o próximo enigma."
  },
  enigma2: {
    id: 2,
    question: "Gravem um vídeo de cada um a beber um bocado do shot (tem de se ver líquido a cair!).",
    minDurationSec: 1.5,
    clueAudioSrc: "assets/pista2-russo.mp3",
    clue: "Ouve com atenção a mensagem secreta para descobrires o próximo local."
  },
  enigma3: {
    id: 3,
    question: "Procurem pelo local onde a pista vos trouxe e encontrem o QR Code escondido.",
    expectedQrText: "Ó sr. guarda só estava a ir buscar a minha bola",
    clue: "Ó sr. guarda só estava a ir buscar a minha bola"
  },
  enigma4: {
    id: 4,
    question: "No local da pista há uma mensagem escondida. Decifrem-na e escrevam a resposta abaixo!",
    answer: "BOLA",
    clue: "Pista do próximo enigma (podes personalizar a resposta e pista no ficheiro app.js!)."
  },
  enigma5: {
    id: 5,
    question: "Enigma #05 (Em Construção)",
    clue: ""
  }
};

const BRAILLE_ALPHABET = [
  ["A", "⠁"], ["B", "⠃"], ["C", "⠉"], ["D", "⠙"],
  ["E", "⠑"], ["F", "⠋"], ["G", "⠛"], ["H", "⠓"],
  ["I", "⠊"], ["J", "⠚"], ["K", "⠅"], ["L", "⠇"],
  ["M", "⠍"], ["N", "⠝"], ["O", "⠕"], ["P", "⠏"],
  ["Q", "⠟"], ["R", "⠗"], ["S", "⠎"], ["T", "⠞"],
  ["U", "⠥"], ["V", "⠧"], ["W", "⠺"], ["X", "⠭"],
  ["Y", "⠽"], ["Z", "⠵"]
];

/* =========================================================
   REFERÊNCIAS DOM
   ========================================================= */
const screens = {
  intro: document.getElementById("screen-intro"),
  enigma1: document.getElementById("screen-enigma-1"),
  clue1: document.getElementById("screen-clue-1"),
  enigma2: document.getElementById("screen-enigma-2"),
  clue2: document.getElementById("screen-clue-2"),
  enigma3: document.getElementById("screen-enigma-3"),
  clue3: document.getElementById("screen-clue-3"),
  enigma4: document.getElementById("screen-enigma-4"),
  clue4: document.getElementById("screen-clue-4"),
  enigma5: document.getElementById("screen-enigma-5")
};

const ui = {
  progressBadge: document.getElementById("progress-badge"),
  progressDots: document.querySelectorAll("#progress-dots .dot"),
  introTeamName: document.getElementById("intro-team-name"),
  sensorError: document.getElementById("sensor-error"),
  sensorStatusPill: document.getElementById("sensor-status-pill"),

  enigma1Question: document.getElementById("enigma-1-question"),
  enigma1Feedback: document.getElementById("enigma-1-feedback"),
  clue1Text: document.getElementById("clue-1-text"),
  btnClue1Moovit: document.getElementById("btn-clue-1-moovit"),

  pinDisplay: document.getElementById("pin-display"),
  pinDigits: [
    document.getElementById("pin-digit-0"),
    document.getElementById("pin-digit-1"),
    document.getElementById("pin-digit-2"),
    document.getElementById("pin-digit-3")
  ],

  tiltStateLabel: document.getElementById("tilt-state-label"),
  tiltSafeZone: document.getElementById("tilt-safe-zone"),
  tiltBarFill: document.getElementById("tilt-bar-fill"),
  tiltPuck: document.getElementById("tilt-puck"),

  gammaReadout: document.getElementById("gamma-readout"),
  betaReadout: document.getElementById("beta-readout"),
  speedReadout: document.getElementById("speed-readout"),

  lockBox: document.getElementById("lock-box"),
  lockLabel: document.getElementById("lock-label"),
  lockTimerNum: document.getElementById("lock-timer-num"),
  lockBarFill: document.getElementById("lock-bar-fill"),

  btnStartEnigma1: document.getElementById("btn-start-enigma-1"),
  btnRequestGyroPermission: document.getElementById("btn-request-gyro-permission"),
  btnGotoEnigma2: document.getElementById("btn-goto-enigma-2"),
  btnReplayEnigma1: document.getElementById("btn-replay-enigma-1"),
  btnGotoEnigma3: document.getElementById("btn-goto-enigma-3"),
  btnReplayEnigma2: document.getElementById("btn-replay-enigma-2"),
  btnBackToStart: document.getElementById("btn-back-to-start"),
  btnReplayEnigma3: document.getElementById("btn-replay-enigma-3"),
  btnBackToStart3: document.getElementById("btn-back-to-start-3"),
  btnGotoEnigma4: document.getElementById("btn-goto-enigma-4"),
  btnReplayEnigma4: document.getElementById("btn-replay-enigma-4"),
  btnBackToStart4: document.getElementById("btn-back-to-start-4"),

  enigma4Question: document.getElementById("enigma-4-question"),
  btnToggleBraille: document.getElementById("btn-toggle-braille"),
  brailleDictBox: document.getElementById("braille-dict-box"),
  brailleGrid: document.getElementById("braille-grid"),
  enigma4Input: document.getElementById("enigma-4-input"),
  btnSubmitEnigma4: document.getElementById("btn-submit-enigma-4"),
  enigma4Feedback: document.getElementById("enigma-4-feedback"),
  clue4Text: document.getElementById("clue-4-text"),
  btnGotoEnigma5: document.getElementById("btn-goto-enigma-5"),
  btnBackToStart5: document.getElementById("btn-back-to-start-5"),

  btnOpenQrScanner: document.getElementById("btn-open-qr-scanner"),
  btnCloseQrScanner: document.getElementById("btn-close-qr-scanner"),
  btnRequestQrPermission: document.getElementById("btn-request-qr-permission"),
  btnQrFileFallback: document.getElementById("btn-qr-file-fallback"),
  inputQrFile: document.getElementById("input-qr-file"),
  qrScannerBox: document.getElementById("qr-scanner-box"),
  qrVideo: document.getElementById("qr-video"),
  qrCanvas: document.getElementById("qr-canvas"),
  qrScannerStatus: document.getElementById("qr-scanner-status"),
  enigma3Feedback: document.getElementById("enigma-3-feedback"),
  clue3Text: document.getElementById("clue-3-text"),

  enigma2Question: document.getElementById("enigma-2-question"),
  enigma2StatusPill: document.getElementById("enigma-2-status-pill"),
  enigma2Feedback: document.getElementById("enigma-2-feedback"),
  enigma2TeamName: document.getElementById("enigma-2-team-name"),
  enigma2UploadActions: document.getElementById("enigma-2-upload-actions"),
  videoPreviewBox: document.getElementById("video-preview-box"),
  enigma2VideoPreview: document.getElementById("enigma-2-video-preview"),
  enigma2VideoMeta: document.getElementById("enigma-2-video-meta"),
  enigma2WaitingBox: document.getElementById("enigma-2-waiting-box"),
  enigma2WaitingSub: document.getElementById("enigma-2-waiting-sub"),
  clue2Text: document.getElementById("clue-2-text"),
  clue2Audio: document.getElementById("clue-2-audio"),
  clue2AudioStatus: document.getElementById("clue-2-audio-status"),
  btnPlayClue2Audio: document.getElementById("btn-play-clue-2-audio"),
  devStepBar: document.getElementById("dev-step-bar"),
  devStepButtons: document.querySelectorAll(".dev-step-btn"),
  testModeWrapper: document.getElementById("test-mode-wrapper"),
  btnToggleTimelinePanel: document.getElementById("btn-toggle-timeline-panel"),
  modTeamsBadge: document.getElementById("mod-teams-badge"),
  modTimelinePanel: document.getElementById("mod-timeline-panel"),
  btnExpandAllTimeline: document.getElementById("btn-expand-all-timeline"),
  btnRefreshModTimeline: document.getElementById("btn-refresh-mod-timeline"),
  modTimelineList: document.getElementById("mod-timeline-list"),

  btnToggleModPanel: document.getElementById("btn-toggle-mod-panel"),
  modPendingBadge: document.getElementById("mod-pending-badge"),
  modVideosPanel: document.getElementById("mod-videos-panel"),
  btnRefreshModVideos: document.getElementById("btn-refresh-mod-videos"),
  modVideosList: document.getElementById("mod-videos-list"),

  btnToggleHelpPanel: document.getElementById("btn-toggle-help-panel"),
  modHelpBadge: document.getElementById("mod-help-badge"),
  modHelpPanel: document.getElementById("mod-help-panel"),
  btnRefreshModHelp: document.getElementById("btn-refresh-mod-help"),
  modHelpList: document.getElementById("mod-help-list"),

  btnOpenHelpModal: document.getElementById("btn-open-help-modal"),
  playerHelpModal: document.getElementById("player-help-modal"),
  btnCloseHelpModal: document.getElementById("btn-close-help-modal"),
  helpModalEnigmaTag: document.getElementById("help-modal-enigma-tag"),
  helpRefImg: document.getElementById("help-ref-img"),
  helpFormGroup: document.getElementById("help-form-group"),
  helpTeamName: document.getElementById("help-team-name"),
  inputHelpPhotoCamera: document.getElementById("input-help-photo-camera"),
  inputHelpPhoto: document.getElementById("input-help-photo"),
  btnCaptureHelpPhoto: document.getElementById("btn-capture-help-photo"),
  btnPickHelpPhoto: document.getElementById("btn-pick-help-photo"),
  helpPhotoPreview: document.getElementById("help-photo-preview"),
  btnSubmitHelp: document.getElementById("btn-submit-help"),
  helpWaitingBox: document.getElementById("help-waiting-box"),
  helpHintBox: document.getElementById("help-hint-box"),
  helpHintText: document.getElementById("help-hint-text"),
  helpFeedback: document.getElementById("help-feedback"),

  btnToggleDistractionPanel: document.getElementById("btn-toggle-distraction-panel"),
  modDistractionPanel: document.getElementById("mod-distraction-panel"),
  btnCloseModDistraction: document.getElementById("btn-close-mod-distraction"),
  distractionModeTabs: document.querySelectorAll(".distraction-tab"),
  distractionTextGroup: document.getElementById("distraction-text-group"),
  distractionPhotoGroup: document.getElementById("distraction-photo-group"),
  distractionRedirectGroup: document.getElementById("distraction-redirect-group"),
  distractionMiniGroup: document.getElementById("distraction-mini-group"),
  miniPresetsList: document.getElementById("mini-presets-list"),
  miniPresetEditor: document.getElementById("mini-preset-editor"),
  editMiniLabel: document.getElementById("edit-mini-label"),
  editMiniText: document.getElementById("edit-mini-text"),
  btnSaveMiniEdit: document.getElementById("btn-save-mini-edit"),
  btnDeleteMiniPreset: document.getElementById("btn-delete-mini-preset"),
  btnCancelMiniEdit: document.getElementById("btn-cancel-mini-edit"),
  miniPresetLabelInput: document.getElementById("mini-preset-label-input"),
  miniPresetTextInput: document.getElementById("mini-preset-text-input"),
  inputMiniPresetImage: document.getElementById("input-mini-preset-image"),
  btnAddMiniPreset: document.getElementById("btn-add-mini-preset"),
  modDistractionTitle: document.getElementById("mod-distraction-title"),
  modDistractionRedirectUrl: document.getElementById("mod-distraction-redirect-url"),
  inputDistractionImage: document.getElementById("input-distraction-image"),
  btnPickDistractionImage: document.getElementById("btn-pick-distraction-image"),
  modDistractionPreview: document.getElementById("mod-distraction-preview"),
  btnSendDistraction: document.getElementById("btn-send-distraction"),
  modDistractionFeedback: document.getElementById("mod-distraction-feedback"),
  modDismissalAlert: document.getElementById("mod-dismissal-alert"),
  modDismissalsList: document.getElementById("mod-dismissals-list"),
  btnClearDismissals: document.getElementById("btn-clear-dismissals"),

  distractionPopupOverlay: document.getElementById("distraction-popup-overlay"),
  distractionPopupTitle: document.getElementById("distraction-popup-title"),
  distractionPopupImg: document.getElementById("distraction-popup-img"),
  btnCloseDistractionPopup: document.getElementById("btn-close-distraction-popup"),
  miniDistractionToast: document.getElementById("mini-distraction-toast"),
  miniToastImg: document.getElementById("mini-toast-img"),
  miniToastText: document.getElementById("mini-toast-text"),
  btnCloseMiniToast: document.getElementById("btn-close-mini-toast"),
  inputVideoRecord: document.getElementById("input-video-record"),
  inputVideoUpload: document.getElementById("input-video-upload"),
  btnRecordVideo: document.getElementById("btn-record-video"),
  btnUploadVideo: document.getElementById("btn-upload-video"),
  btnSubmitVideo: document.getElementById("btn-submit-video"),
  btnChangeVideo: document.getElementById("btn-change-video"),

  btnToggleTestMode: document.getElementById("btn-toggle-test-mode"),
  testModeControls: document.getElementById("test-mode-controls"),
  simGammaSlider: document.getElementById("sim-gamma-slider"),
  simBetaSlider: document.getElementById("sim-beta-slider"),
  simGammaVal: document.getElementById("sim-gamma-val"),
  simBetaVal: document.getElementById("sim-beta-val"),
  btnSimFlat: document.getElementById("btn-sim-flat")
};

/* =========================================================
   ESTADO DA APLICAÇÃO
   ========================================================= */
const state = {
  currentScreen: "intro",
  teamId: null,
  teamName: "",
  modTimelineChannel: null,
  timelineExpandAll: false,
  expandedTeamIds: {},
  enigma1Running: false,
  enigma1Solved: false,
  enigma2Solved: false,
  enigma2VideoFile: null,
  enigma2VideoUrl: null,
  enigma2VideoDuration: 0,
  enigma2Submitting: false,
  enigma2SubmissionId: null,
  enigma2SubmissionIds: [],
  lastRejectedSubmissionId: null,
  enigma2WaitChannel: null,
  enigma2PollTimer: null,
  modRealtimeChannel: null,
  distractionFile: null,
  distractionPreviewUrl: null,
  distractionMode: "photo",
  selectedMiniPresetId: "guarda-rios",
  editingMiniPresetId: null,
  miniPresets: [
    {
      id: "guarda-rios",
      label: "Guarda Rios",
      text: "Letícia a 20 Km de si",
      imageUrl: "assets/guarda-rios.jpg",
      file: null
    },
    {
      id: "gina",
      label: "Gina",
      text: "vaGINAs velhas perto de ti",
      imageUrl: "assets/gina.jpg",
      file: null
    }
  ],
  distractionSending: false,
  miniToastZIndex: 9998,
  distractionChannel: null,
  distractionPollTimer: null,
  lastSeenDistractionId: null,
  lastSeenDistractionTitle: "",
  lastSeenDismissalId: null,
  dismissalChannel: null,
  helpRefUrl: "",
  helpPhotoFile: null,
  helpPhotoPreviewUrl: null,
  helpRequestId: null,
  helpSubmitting: false,
  helpWaitChannel: null,
  helpPollTimer: null,
  modHelpChannel: null,
  enigma3Solved: false,
  qrScanning: false,
  qrStream: null,
  qrRafId: null,
  lastWrongQrAt: 0,

  sensorActive: false,
  sensorHasData: false,
  testMode: false,

  gamma: 0,
  beta: 0,
  simGamma: 0,
  simBeta: 0,

  pinValue: ENIGMAS.enigma1.startPin,
  velocity: 0,
  lockElapsedMs: 0,
  lastTickSecond: 3,
  mustTiltAgain: false,
  isValidating: false,

  lastFrameTime: 0,
  rafId: null
};

/* =========================================================
   ÁUDIO SINTETIZADO (SEM FICHEIROS EXTERNOS)
   ========================================================= */
let audioCtx = null;

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playTone(frequency, durationSec, type, volume) {
  if (!audioCtx) {
    return;
  }
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + durationSec);
}

function playLockTickSound() {
  playTone(660, 0.09, "sine", 0.08);
}

function playErrorSound() {
  playTone(220, 0.16, "sawtooth", 0.1);
  setTimeout(function () {
    playTone(165, 0.24, "sawtooth", 0.1);
  }, 150);
}

function playSuccessSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach(function (freq, index) {
    setTimeout(function () {
      playTone(freq, 0.22, "triangle", 0.12);
    }, index * 110);
  });
}

/* =========================================================
   NAVEGAÇÃO ENTRE ECRÃS
   ========================================================= */
function showScreen(screenKey) {
  Object.keys(screens).forEach(function (key) {
    screens[key].classList.remove("active");
  });

  screens[screenKey].classList.add("active");
  state.currentScreen = screenKey;
  saveProgress();
  syncTeamProgress(screenKey);

  if (screenKey === "intro" || screenKey === "enigma1") {
    ui.progressBadge.textContent = "ENIGMA 1 DE 5";
    ui.progressDots[0].className = "dot active";
    ui.progressDots[1].className = "dot";
    ui.progressDots[2].className = "dot";
    ui.progressDots[3].className = "dot";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "clue1") {
    ui.progressBadge.textContent = "ENIGMA 1 CONCLUÍDO";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot active";
    ui.progressDots[2].className = "dot";
    ui.progressDots[3].className = "dot";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "enigma2") {
    ui.progressBadge.textContent = "DESAFIO 2 DE 5";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot active";
    ui.progressDots[2].className = "dot";
    ui.progressDots[3].className = "dot";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "clue2") {
    ui.progressBadge.textContent = "DESAFIO 2 CONCLUÍDO";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot done";
    ui.progressDots[2].className = "dot active";
    ui.progressDots[3].className = "dot";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "enigma3") {
    ui.progressBadge.textContent = "ENIGMA 3 DE 5";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot done";
    ui.progressDots[2].className = "dot active";
    ui.progressDots[3].className = "dot";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "clue3") {
    ui.progressBadge.textContent = "ENIGMA 3 CONCLUÍDO";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot done";
    ui.progressDots[2].className = "dot done";
    ui.progressDots[3].className = "dot active";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "enigma4") {
    ui.progressBadge.textContent = "ENIGMA 4 DE 5";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot done";
    ui.progressDots[2].className = "dot done";
    ui.progressDots[3].className = "dot active";
    ui.progressDots[4].className = "dot";
  }

  if (screenKey === "clue4") {
    ui.progressBadge.textContent = "ENIGMA 4 CONCLUÍDO";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot done";
    ui.progressDots[2].className = "dot done";
    ui.progressDots[3].className = "dot done";
    ui.progressDots[4].className = "dot active";
  }

  if (screenKey === "enigma5") {
    ui.progressBadge.textContent = "ENIGMA 5 DE 5";
    ui.progressDots[0].className = "dot done";
    ui.progressDots[1].className = "dot done";
    ui.progressDots[2].className = "dot done";
    ui.progressDots[3].className = "dot done";
    ui.progressDots[4].className = "dot active";
  }

  updateDevStepBar(screenKey);
  updateHelpTriggerVisibility(screenKey);
}

function updateHelpTriggerVisibility(screenKey) {
  if (!ui.btnOpenHelpModal) {
    return;
  }
  const showOn = ["enigma1", "enigma2", "enigma3", "enigma4", "enigma5"];
  ui.btnOpenHelpModal.classList.toggle("hidden", !showOn.includes(screenKey));
}

function updateDevStepBar(screenKey) {
  ui.devStepButtons.forEach(function (btn) {
    const step = btn.getAttribute("data-dev-step");
    btn.className = "dev-step-btn";

    if (step === "1") {
      if (screenKey === "enigma1") {
        btn.classList.add("active");
      } else if (screenKey !== "intro") {
        btn.classList.add("done");
      }
    }

    if (step === "2") {
      if (screenKey === "enigma2") {
        btn.classList.add("active");
      } else if (
        screenKey === "clue2" ||
        screenKey === "enigma3" ||
        screenKey === "clue3" ||
        screenKey === "enigma4" ||
        screenKey === "clue4" ||
        screenKey === "enigma5"
      ) {
        btn.classList.add("done");
      }
    }

    if (step === "3") {
      if (screenKey === "enigma3") {
        btn.classList.add("active");
      } else if (
        screenKey === "clue3" ||
        screenKey === "enigma4" ||
        screenKey === "clue4" ||
        screenKey === "enigma5"
      ) {
        btn.classList.add("done");
      }
    }

    if (step === "4") {
      if (screenKey === "enigma4") {
        btn.classList.add("active");
      } else if (screenKey === "clue4" || screenKey === "enigma5") {
        btn.classList.add("done");
      }
    }

    if (step === "5" && screenKey === "enigma5") {
      btn.classList.add("active");
    }
  });
}

/* =========================================================
   GIROSCÓPIO (DEVICE ORIENTATION)
   ========================================================= */
function handleDeviceOrientation(event) {
  if (typeof event.gamma !== "number" || typeof event.beta !== "number") {
    return;
  }
  state.sensorHasData = true;
  state.gamma = clamp(event.gamma, -45, 45);
  state.beta = clamp(event.beta, -45, 45);

  if (!state.testMode) {
    ui.sensorStatusPill.textContent = "Giroscópio Ativo";
  }
}

async function requestGyroscopePermission() {
  ui.sensorError.classList.add("hidden");

  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    try {
      const response = await DeviceOrientationEvent.requestPermission();
      if (response !== "granted") {
        ui.sensorError.textContent =
          "Permissão do giroscópio recusada. Podes ativar nas definições do browser ou usar o Modo Teste.";
        ui.sensorError.classList.remove("hidden");
        return false;
      }
    } catch (err) {
      ui.sensorError.textContent =
        "Não foi possível pedir acesso ao giroscópio (iOS requer HTTPS). Podes usar o Modo Teste.";
      ui.sensorError.classList.remove("hidden");
      return false;
    }
  }

  if (!state.sensorActive) {
    window.addEventListener("deviceorientation", handleDeviceOrientation, true);
    state.sensorActive = true;
  }

  setTimeout(function () {
    if (!state.sensorHasData && !state.testMode) {
      ui.sensorStatusPill.textContent = "Sem Sensor (Usa Modo Teste)";
    }
  }, 1200);

  return true;
}

/* =========================================================
   LÓGICA DO ENIGMA 1 (FÍSICA + LOCK DE 3 SEGUNDOS)
   ========================================================= */
function resetEnigma1() {
  state.pinValue = ENIGMAS.enigma1.startPin;
  state.velocity = 0;
  state.lockElapsedMs = 0;
  state.lastTickSecond = 3;
  state.mustTiltAgain = false;
  state.isValidating = false;
  state.enigma1Solved = false;

  ui.enigma1Question.textContent = ENIGMAS.enigma1.question;
  ui.clue1Text.textContent = ENIGMAS.enigma1.clue;
  ui.btnClue1Moovit.href = ENIGMAS.enigma1.clueMoovitUrl;
  ui.enigma1Feedback.classList.add("hidden");
  ui.enigma1Feedback.className = "feedback-banner hidden";
  ui.pinDisplay.classList.remove("is-locking", "is-error");
  ui.lockBox.classList.remove("is-locking");

  renderPinDigits(state.pinValue);
  updateLockUI(0);
}

function startEnigma1Loop() {
  if (state.enigma1Running) {
    return;
  }
  state.enigma1Running = true;
  state.lastFrameTime = performance.now();
  state.rafId = requestAnimationFrame(enigma1Loop);
}

function stopEnigma1Loop() {
  state.enigma1Running = false;
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
}

function enigma1Loop(now) {
  if (!state.enigma1Running) {
    return;
  }

  const dt = Math.min((now - state.lastFrameTime) / 1000, 0.1);
  state.lastFrameTime = now;

  const cfg = ENIGMAS.enigma1;
  const activeGamma = state.testMode ? state.simGamma : state.gamma;
  const activeBeta = state.testMode ? state.simBeta : state.beta;

  const absGamma = Math.abs(activeGamma);
  const absBeta = Math.abs(activeBeta);

  const isGammaFlat = absGamma <= cfg.flatGammaTolerance;
  const isBetaFlat = absBeta <= cfg.flatBetaTolerance;
  const isFlat = isGammaFlat && isBetaFlat;

  // Se o jogador acabou de errar, exige que volte a inclinar antes de trancar novamente
  if (state.mustTiltAgain && !isGammaFlat) {
    state.mustTiltAgain = false;
    ui.enigma1Feedback.classList.add("hidden");
  }

  // Cálculo da velocidade com curva não-linear + inércia (difícil mas controlável!)
  if (!state.isValidating) {
    let targetSpeed = 0;

    if (!isGammaFlat) {
      const effectiveTilt = absGamma - cfg.flatGammaTolerance;
      targetSpeed = Math.sign(activeGamma) * Math.pow(effectiveTilt, 1.95) * 1.15;
      state.velocity += (targetSpeed - state.velocity) * Math.min(1, dt * 4.5);
    } else {
      state.velocity *= Math.pow(0.015, dt);
      if (Math.abs(state.velocity) < 0.8) {
        state.velocity = 0;
      }
    }

    state.pinValue = clamp(
      state.pinValue + state.velocity * dt,
      cfg.minPin,
      cfg.maxPin
    );

    if (state.pinValue === cfg.minPin || state.pinValue === cfg.maxPin) {
      state.velocity = 0;
    }

    // Lógica do temporizador de 3 segundos em superfície plana
    if (isFlat && Math.abs(state.velocity) < 1 && !state.mustTiltAgain) {
      state.lockElapsedMs += dt * 1000;

      const remainingSec = Math.ceil((cfg.lockDurationMs - state.lockElapsedMs) / 1000);
      if (remainingSec < state.lastTickSecond && remainingSec > 0) {
        state.lastTickSecond = remainingSec;
        playLockTickSound();
      }

      if (state.lockElapsedMs >= cfg.lockDurationMs) {
        state.lockElapsedMs = cfg.lockDurationMs;
        validateEnigma1Answer();
      }
    } else {
      state.lockElapsedMs = 0;
      state.lastTickSecond = 3;
    }
  }

  // Atualizar interface visual
  renderPinDigits(Math.round(state.pinValue));
  updateTiltBarUI(activeGamma, activeBeta, isGammaFlat, isBetaFlat, isFlat);
  updateLockUI(state.lockElapsedMs);

  state.rafId = requestAnimationFrame(enigma1Loop);
}

function validateEnigma1Answer() {
  state.isValidating = true;
  const chosenPin = Math.round(state.pinValue);
  const correctPin = ENIGMAS.enigma1.answer;

  if (chosenPin === correctPin) {
    state.enigma1Solved = true;
    playSuccessSound();
    vibrateDevice([80, 50, 80, 50, 180]);

    ui.enigma1Feedback.textContent = "🎄 PIN 2010 CONFIRMADO! A abrir o cofre do Pai Natal...";
    ui.enigma1Feedback.className = "feedback-banner success";
    ui.enigma1Feedback.classList.remove("hidden");

    setTimeout(function () {
      stopEnigma1Loop();
      showScreen("clue1");
    }, 1100);
  } else {
    playErrorSound();
    vibrateDevice([140, 60, 140]);

    ui.pinDisplay.classList.remove("is-locking");
    ui.pinDisplay.classList.add("is-error");
    ui.enigma1Feedback.textContent =
      "❄️ Ho Ho... Não! (" + formatPin(chosenPin) + ") O trenó descarrilou. Inclina o telemóvel para tentar outra vez!";
    ui.enigma1Feedback.className = "feedback-banner error";
    ui.enigma1Feedback.classList.remove("hidden");

    setTimeout(function () {
      ui.pinDisplay.classList.remove("is-error");
      state.lockElapsedMs = 0;
      state.lastTickSecond = 3;
      state.mustTiltAgain = true;
      state.isValidating = false;
    }, 650);
  }
}

/* =========================================================
   ATUALIZAÇÃO VISUAL DO ENIGMA 1
   ========================================================= */
function formatPin(num) {
  return String(clamp(Math.round(num), 0, 9999)).padStart(4, "0");
}

function renderPinDigits(num) {
  const pinStr = formatPin(num);
  for (let i = 0; i < 4; i++) {
    ui.pinDigits[i].textContent = pinStr[i];
  }
}

function updateTiltBarUI(gamma, beta, isGammaFlat, isBetaFlat, isFlat) {
  const percent = 50 + (gamma / 45) * 44;
  ui.tiltPuck.style.left = clamp(percent, 6, 94) + "%";

  if (gamma >= 0) {
    ui.tiltBarFill.style.left = "50%";
    ui.tiltBarFill.style.width = (gamma / 45) * 44 + "%";
  } else {
    const widthPct = (Math.abs(gamma) / 45) * 44;
    ui.tiltBarFill.style.left = 50 - widthPct + "%";
    ui.tiltBarFill.style.width = widthPct + "%";
  }

  ui.tiltSafeZone.classList.toggle("is-flat", isFlat);

  if (isFlat) {
    ui.tiltStateLabel.textContent = "EQUILIBRADO! NÃO MEXAS!";
  } else if (!isGammaFlat && gamma > 0) {
    ui.tiltStateLabel.textContent = "A SUBIR NÚMERO ▶";
  } else if (!isGammaFlat && gamma < 0) {
    ui.tiltStateLabel.textContent = "◀ A DESCER NÚMERO";
  } else {
    ui.tiltStateLabel.textContent = "POUSA MAIS PLANO (β)";
  }

  ui.gammaReadout.textContent = gamma.toFixed(1) + "°";
  ui.betaReadout.textContent = beta.toFixed(1) + "°";
  ui.speedReadout.textContent = Math.round(state.velocity) + "/s";

  ui.gammaReadout.classList.toggle("is-ok", isGammaFlat);
  ui.betaReadout.classList.toggle("is-ok", isBetaFlat);
}

function updateLockUI(elapsedMs) {
  const duration = ENIGMAS.enigma1.lockDurationMs;
  const progressPct = clamp((elapsedMs / duration) * 100, 0, 100);
  const remainingSec = Math.max(0, (duration - elapsedMs) / 1000);
  const isLocking = elapsedMs > 0 && !state.isValidating;

  ui.lockBarFill.style.width = progressPct + "%";
  ui.lockTimerNum.textContent = remainingSec.toFixed(1) + "s";
  ui.lockBox.classList.toggle("is-locking", isLocking);
  ui.pinDisplay.classList.toggle("is-locking", isLocking);

  if (state.mustTiltAgain) {
    ui.lockLabel.textContent = "Inclina o telemóvel para desbloquear nova tentativa";
  } else if (isLocking) {
    ui.lockLabel.textContent = "🔒 A trancar resposta... mantém plano!";
  } else {
    ui.lockLabel.textContent = "Pousa plano para trancar (3.0s)";
  }
}

/* =========================================================
   LÓGICA DO DESAFIO 2 (VÍDEO DO SHOT)
   ========================================================= */
function stopEnigma2WaitListeners() {
  if (state.enigma2WaitChannel && supabaseClient) {
    supabaseClient.removeChannel(state.enigma2WaitChannel);
    state.enigma2WaitChannel = null;
  }
  if (state.enigma2PollTimer) {
    clearInterval(state.enigma2PollTimer);
    state.enigma2PollTimer = null;
  }
}

function resetEnigma2() {
  stopEnigma2WaitListeners();

  if (state.enigma2VideoUrl) {
    URL.revokeObjectURL(state.enigma2VideoUrl);
  }

  state.enigma2Solved = false;
  state.enigma2VideoFile = null;
  state.enigma2VideoUrl = null;
  state.enigma2VideoDuration = 0;
  state.enigma2Submitting = false;
  state.enigma2SubmissionId = null;

  ui.enigma2Question.textContent = ENIGMAS.enigma2.question;
  ui.clue2Text.textContent = ENIGMAS.enigma2.clue;
  ui.clue2Audio.src = ENIGMAS.enigma2.clueAudioSrc;
  ui.clue2AudioStatus.textContent = "Toca para ouvir";
  ui.btnPlayClue2Audio.classList.remove("is-playing");
  ui.enigma2StatusPill.textContent = "Vídeo Obrigatório";
  ui.enigma2VideoPreview.removeAttribute("src");
  ui.enigma2VideoPreview.load();
  ui.enigma2VideoMeta.textContent = "";
  ui.inputVideoRecord.value = "";
  ui.inputVideoUpload.value = "";

  ui.enigma2TeamName.disabled = false;
  ui.enigma2TeamName.classList.remove("hidden");
  ui.enigma2UploadActions.classList.remove("hidden");
  ui.videoPreviewBox.classList.add("hidden");
  ui.enigma2WaitingBox.classList.add("hidden");
  ui.btnSubmitVideo.disabled = false;
  ui.btnSubmitVideo.textContent = "📤 Enviar Vídeo para Aprovação";
  ui.enigma2Feedback.classList.add("hidden");
  ui.enigma2Feedback.className = "feedback-banner hidden";
}

function handleVideoSelected(file) {
  if (!file) {
    return;
  }

  const isVideo =
    (file.type && file.type.startsWith("video/")) ||
    /\.(mp4|mov|webm|m4v|3gp|mkv)$/i.test(file.name);

  if (!isVideo) {
    playErrorSound();
    ui.enigma2Feedback.textContent =
      "🥃 Esse ficheiro não parece ser um vídeo. Grava ou escolhe um vídeo válido!";
    ui.enigma2Feedback.className = "feedback-banner error";
    ui.enigma2Feedback.classList.remove("hidden");
    return;
  }

  if (state.enigma2VideoUrl) {
    URL.revokeObjectURL(state.enigma2VideoUrl);
  }

  state.enigma2VideoFile = file;
  state.enigma2VideoUrl = URL.createObjectURL(file);
  state.enigma2VideoDuration = 0;

  ui.enigma2VideoPreview.src = state.enigma2VideoUrl;
  ui.enigma2VideoPreview.load();

  const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
  ui.enigma2VideoMeta.textContent = file.name + " • " + sizeMb + " MB";
  ui.enigma2StatusPill.textContent = "Vídeo Carregado";

  ui.enigma2UploadActions.classList.add("hidden");
  ui.videoPreviewBox.classList.remove("hidden");
  ui.enigma2Feedback.classList.add("hidden");
}

async function submitEnigma2Video() {
  if (state.enigma2Submitting) {
    return;
  }

  if (!state.enigma2VideoFile) {
    playErrorSound();
    ui.enigma2Feedback.textContent =
      "🥃 Precisas primeiro de gravar ou dar upload ao vídeo!";
    ui.enigma2Feedback.className = "feedback-banner error";
    ui.enigma2Feedback.classList.remove("hidden");
    return;
  }

  const duration = ui.enigma2VideoPreview.duration;
  if (isFinite(duration) && duration < ENIGMAS.enigma2.minDurationSec) {
    playErrorSound();
    vibrateDevice([120, 60, 120]);
    ui.enigma2Feedback.textContent =
      "🥃 O vídeo é demasiado curto! Tem de dar para ver cada um a beber e o líquido a cair.";
    ui.enigma2Feedback.className = "feedback-banner error";
    ui.enigma2Feedback.classList.remove("hidden");
    return;
  }

  if (!supabaseClient) {
    playErrorSound();
    ui.enigma2Feedback.textContent =
      "❌ Erro de ligação ao servidor de vídeos. Recarrega a página!";
    ui.enigma2Feedback.className = "feedback-banner error";
    ui.enigma2Feedback.classList.remove("hidden");
    return;
  }

  state.enigma2Submitting = true;
  ui.btnSubmitVideo.disabled = true;
  ui.btnSubmitVideo.textContent = "⏳ A enviar vídeo...";
  ui.enigma2Feedback.classList.add("hidden");

  try {
    const file = state.enigma2VideoFile;
    const teamName = ui.enigma2TeamName.value.trim() || "Equipa sem nome";
    const extMatch = file.name.match(/\.([a-zA-Z0-9]+)$/);
    const ext = extMatch ? extMatch[1].toLowerCase() : "mp4";
    const filePath =
      Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;

    const uploadRes = await supabaseClient.storage
      .from(SUPABASE_CONFIG.bucket)
      .upload(filePath, file, {
        contentType: file.type || "video/mp4",
        upsert: false
      });

    if (uploadRes.error) {
      throw uploadRes.error;
    }

    const publicUrlRes = supabaseClient.storage
      .from(SUPABASE_CONFIG.bucket)
      .getPublicUrl(filePath);
    const videoUrl = publicUrlRes.data.publicUrl;

    const insertRes = await supabaseClient
      .from(SUPABASE_CONFIG.table)
      .insert({
        team_name: teamName,
        video_path: filePath,
        video_url: videoUrl,
        status: "pending"
      })
      .select("id, status")
      .single();

    if (insertRes.error) {
      throw insertRes.error;
    }

    state.enigma2SubmissionId = insertRes.data.id;
    if (!state.enigma2SubmissionIds.includes(insertRes.data.id)) {
      state.enigma2SubmissionIds.push(insertRes.data.id);
    }
    state.lastRejectedSubmissionId = null;
    state.enigma2Submitting = false;
    saveProgress();

    ui.enigma2VideoPreview.pause();
    ui.enigma2TeamName.disabled = true;
    ui.videoPreviewBox.classList.add("hidden");
    ui.enigma2WaitingBox.classList.remove("hidden");
    ui.enigma2StatusPill.textContent = "Aguarda Moderador";

    listenForEnigma2Approval();
  } catch (err) {
    state.enigma2Submitting = false;
    ui.btnSubmitVideo.disabled = false;
    ui.btnSubmitVideo.textContent = "📤 Enviar Vídeo para Aprovação";
    playErrorSound();
    ui.enigma2Feedback.textContent =
      "❌ Não foi possível enviar o vídeo (máx 50 MB). Tenta novamente!";
    ui.enigma2Feedback.className = "feedback-banner error";
    ui.enigma2Feedback.classList.remove("hidden");
  }
}

function handleEnigma2RowsUpdate(rows) {
  if (state.enigma2Solved || !Array.isArray(rows) || rows.length === 0) {
    return;
  }

  const anyApproved = rows.some(function (row) {
    return row.status === "approved";
  });

  if (anyApproved) {
    stopEnigma2WaitListeners();
    state.enigma2Solved = true;
    saveProgress();
    playSuccessSound();
    vibrateDevice([80, 50, 80, 50, 180]);

    ui.enigma2WaitingBox.classList.add("hidden");
    ui.enigma2StatusPill.textContent = "Aprovado!";
    ui.enigma2Feedback.textContent =
      "🔥 O moderador aprovou o vídeo! A desbloquear o próximo enigma...";
    ui.enigma2Feedback.className = "feedback-banner success";
    ui.enigma2Feedback.classList.remove("hidden");

    setTimeout(function () {
      showScreen("clue2");
    }, 900);
    return;
  }

  const latestRow = rows.find(function (row) {
    return row.id === state.enigma2SubmissionId;
  });

  if (
    latestRow &&
    latestRow.status === "rejected" &&
    state.lastRejectedSubmissionId !== latestRow.id
  ) {
    state.lastRejectedSubmissionId = latestRow.id;
    playErrorSound();
    vibrateDevice([140, 60, 140]);

    // Mantém os IDs enviados e o listener ativo caso o moderador aprove um vídeo anterior
    const keptIds = state.enigma2SubmissionIds.slice();
    const keptRejected = state.lastRejectedSubmissionId;
    resetEnigma2();
    state.enigma2SubmissionIds = keptIds;
    state.lastRejectedSubmissionId = keptRejected;
    saveProgress();

    ui.enigma2Feedback.textContent =
      "❌ O moderador rejeitou o vídeo! Gravem outro (ou aguardem se o moderador mudar para Aprovado).";
    ui.enigma2Feedback.className = "feedback-banner error";
    ui.enigma2Feedback.classList.remove("hidden");
    listenForEnigma2Approval();
  }
}

function listenForEnigma2Approval() {
  stopEnigma2WaitListeners();
  if (!supabaseClient || state.enigma2SubmissionIds.length === 0) {
    return;
  }

  async function checkAllSubmissions() {
    if (state.enigma2SubmissionIds.length === 0) {
      return;
    }
    const res = await supabaseClient
      .from(SUPABASE_CONFIG.table)
      .select("id, status")
      .in("id", state.enigma2SubmissionIds);

    if (!res.error && res.data) {
      handleEnigma2RowsUpdate(res.data);
    }
  }

  checkAllSubmissions();

  state.enigma2WaitChannel = supabaseClient
    .channel("submissions-" + state.enigma2SubmissionIds[0])
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: SUPABASE_CONFIG.table
      },
      function (payload) {
        if (
          payload.new &&
          state.enigma2SubmissionIds.includes(payload.new.id)
        ) {
          checkAllSubmissions();
        }
      }
    )
    .subscribe();

  state.enigma2PollTimer = setInterval(checkAllSubmissions, 3000);
}

/* =========================================================
   LÓGICA DO ENIGMA 3 (QR CODE SCANNER)
   ========================================================= */
function resetEnigma3() {
  stopQrScanner();
  state.enigma3Solved = false;
  state.lastWrongQrAt = 0;

  ui.clue3Text.textContent = '"' + ENIGMAS.enigma3.clue + '"';
  ui.btnOpenQrScanner.classList.remove("hidden");
  ui.qrScannerBox.classList.add("hidden");
  ui.qrScannerStatus.textContent = "Aponta a câmara para o QR Code...";
  ui.enigma3Feedback.classList.add("hidden");
  ui.enigma3Feedback.className = "feedback-banner hidden";
  ui.inputQrFile.value = "";
}

async function startQrScanner() {
  stopQrScanner();
  ui.enigma3Feedback.classList.add("hidden");
  ui.btnOpenQrScanner.classList.add("hidden");
  ui.qrScannerBox.classList.remove("hidden");
  ui.qrScannerStatus.textContent = "A pedir permissão da câmara...";

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    ui.qrScannerStatus.textContent =
      "Câmara indisponível neste browser. Usa '🖼️ Ler QR Code de uma Foto' abaixo.";
    return;
  }

  try {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false
      });
    } catch (firstErr) {
      stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false
      });
    }

    state.qrStream = stream;
    state.qrScanning = true;
    ui.qrVideo.setAttribute("playsinline", "true");
    ui.qrVideo.muted = true;
    ui.qrVideo.srcObject = stream;
    await ui.qrVideo.play();
    ui.qrScannerStatus.textContent = "Aponta a câmara para o QR Code...";
    state.qrRafId = requestAnimationFrame(scanQrFrame);
  } catch (err) {
    ui.qrScannerStatus.textContent =
      "Sem acesso à câmara. Toca em '🔓 Pedir Permissão da Câmara' (ou no iPhone: Definições → Safari → Câmara → Permitir) ou usa '🖼️ Ler QR Code de uma Foto'.";
  }
}

function stopQrScanner() {
  state.qrScanning = false;

  if (state.qrRafId) {
    cancelAnimationFrame(state.qrRafId);
    state.qrRafId = null;
  }

  if (state.qrStream) {
    state.qrStream.getTracks().forEach(function (track) {
      track.stop();
    });
    state.qrStream = null;
  }

  ui.qrVideo.srcObject = null;
}

function scanQrFrame() {
  if (!state.qrScanning) {
    return;
  }

  if (
    ui.qrVideo.readyState === ui.qrVideo.HAVE_ENOUGH_DATA &&
    typeof window.jsQR === "function"
  ) {
    const width = ui.qrVideo.videoWidth;
    const height = ui.qrVideo.videoHeight;

    if (width > 0 && height > 0) {
      ui.qrCanvas.width = width;
      ui.qrCanvas.height = height;
      const ctx = ui.qrCanvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(ui.qrVideo, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);
      const code = window.jsQR(imageData.data, width, height, {
        inversionAttempts: "dontInvert"
      });

      if (code && code.data) {
        const matched = handleQrDecoded(code.data);
        if (matched) {
          return;
        }
      }
    }
  }

  state.qrRafId = requestAnimationFrame(scanQrFrame);
}

function handleQrDecoded(rawText) {
  const normalized = rawText.trim().toLowerCase();
  const expected = ENIGMAS.enigma3.expectedQrText.trim().toLowerCase();

  if (normalized === expected) {
    state.enigma3Solved = true;
    stopQrScanner();
    playSuccessSound();
    vibrateDevice([80, 50, 80, 50, 180]);

    ui.qrScannerBox.classList.add("hidden");
    ui.enigma3Feedback.textContent =
      "📷 QR Code certo! A desbloquear a pista...";
    ui.enigma3Feedback.className = "feedback-banner success";
    ui.enigma3Feedback.classList.remove("hidden");

    setTimeout(function () {
      showScreen("clue3");
    }, 800);
    return true;
  }

  const now = Date.now();
  if (now - state.lastWrongQrAt > 2000) {
    state.lastWrongQrAt = now;
    playErrorSound();
    vibrateDevice([120, 60, 120]);
    ui.enigma3Feedback.textContent =
      "❌ Esse QR Code não é o da praxe! Continua à procura.";
    ui.enigma3Feedback.className = "feedback-banner error";
    ui.enigma3Feedback.classList.remove("hidden");
  }
  return false;
}

function decodeQrFromFile(file) {
  if (!file || typeof window.jsQR !== "function") {
    return;
  }

  const img = new Image();
  const objectUrl = URL.createObjectURL(file);

  img.onload = function () {
    const maxDim = 1200;
    let drawW = img.width;
    let drawH = img.height;
    if (drawW > maxDim || drawH > maxDim) {
      const scale = Math.min(maxDim / drawW, maxDim / drawH);
      drawW = Math.round(drawW * scale);
      drawH = Math.round(drawH * scale);
    }

    ui.qrCanvas.width = drawW;
    ui.qrCanvas.height = drawH;
    const ctx = ui.qrCanvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, drawW, drawH);
    const imageData = ctx.getImageData(0, 0, drawW, drawH);
    const code = window.jsQR(imageData.data, drawW, drawH);
    URL.revokeObjectURL(objectUrl);

    if (code && code.data) {
      handleQrDecoded(code.data);
    } else {
      playErrorSound();
      ui.enigma3Feedback.textContent =
        "📷 Não foi possível detetar um QR Code nessa foto. Tenta mais perto!";
      ui.enigma3Feedback.className = "feedback-banner error";
      ui.enigma3Feedback.classList.remove("hidden");
    }
  };

  img.src = objectUrl;
}

/* =========================================================
   LÓGICA DO ENIGMA 4 (MORSE + DICIONÁRIO DE BRAILLE)
   ========================================================= */
function buildBrailleDictionary() {
  if (ui.brailleGrid.children.length > 0) {
    return;
  }

  BRAILLE_ALPHABET.forEach(function (entry) {
    const cell = document.createElement("div");
    cell.className = "braille-cell";

    const symbol = document.createElement("span");
    symbol.className = "braille-symbol";
    symbol.textContent = entry[1];

    const letter = document.createElement("span");
    letter.className = "braille-letter";
    letter.textContent = entry[0];

    cell.appendChild(symbol);
    cell.appendChild(letter);
    ui.brailleGrid.appendChild(cell);
  });
}

function resetEnigma4() {
  buildBrailleDictionary();
  ui.enigma4Question.textContent = ENIGMAS.enigma4.question;
  ui.clue4Text.textContent = ENIGMAS.enigma4.clue;
  ui.enigma4Input.value = "";
  ui.brailleDictBox.classList.add("hidden");
  ui.btnToggleBraille.textContent = "📖 Dicionário de Ajuda";
  ui.enigma4Feedback.classList.add("hidden");
  ui.enigma4Feedback.className = "feedback-banner hidden";
  ui.btnGotoEnigma5.classList.add("hidden");
}

function submitEnigma4Answer() {
  playErrorSound();
  vibrateDevice([120, 60, 120]);
  ui.enigma4Feedback.textContent =
    "😂 A app tá-se a cagar para o que vocês escrevem aqui — têm é de encontrar o próximo spot!";
  ui.enigma4Feedback.className = "feedback-banner error";
  ui.enigma4Feedback.classList.remove("hidden");
  ui.btnGotoEnigma5.classList.remove("hidden");
}

/* =========================================================
   UTILITÁRIOS
   ========================================================= */
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function vibrateDevice(pattern) {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

/* =========================================================
   EVENTOS DOS BOTÕES E MODO TESTE
   ========================================================= */
ui.btnStartEnigma1.addEventListener("click", async function () {
  ensureAudioContext();

  const enteredName = ui.introTeamName ? ui.introTeamName.value.trim() : "";
  if (!isModeratorHost() && !enteredName) {
    playErrorSound();
    ui.sensorError.textContent = "🏷️ Escrevam primeiro o nome da vossa equipa!";
    ui.sensorError.classList.remove("hidden");
    if (ui.introTeamName) {
      ui.introTeamName.focus();
    }
    return;
  }

  if (enteredName) {
    state.teamName = enteredName;
    if (!state.teamId) {
      state.teamId =
        "team-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
    }
    if (ui.enigma2TeamName) {
      ui.enigma2TeamName.value = state.teamName;
    }
    if (ui.helpTeamName) {
      ui.helpTeamName.value = state.teamName;
    }
  }

  await requestGyroscopePermission();
  resetEnigma1();
  showScreen("enigma1");
  startEnigma1Loop();
});

if (ui.btnRequestGyroPermission) {
  ui.btnRequestGyroPermission.addEventListener("click", async function () {
    ensureAudioContext();
    window.removeEventListener("deviceorientation", handleDeviceOrientation, true);
    state.sensorActive = false;
    const ok = await requestGyroscopePermission();
    if (ok) {
      ui.sensorStatusPill.textContent = "Giroscópio Ativo";
      ui.enigma1Feedback.textContent = "✅ Permissão do giroscópio ativada!";
      ui.enigma1Feedback.className = "feedback-banner success";
      ui.enigma1Feedback.classList.remove("hidden");
      setTimeout(function () {
        if (!state.enigma1Solved) {
          ui.enigma1Feedback.classList.add("hidden");
        }
      }, 2000);
    } else {
      ui.enigma1Feedback.textContent =
        "❌ Sem permissão do giroscópio. No iPhone, fecha o separador ou ativa em Definições → Safari.";
      ui.enigma1Feedback.className = "feedback-banner error";
      ui.enigma1Feedback.classList.remove("hidden");
    }
  });
}

ui.btnGotoEnigma2.addEventListener("click", function () {
  stopEnigma1Loop();
  resetEnigma2();
  showScreen("enigma2");
});

ui.btnReplayEnigma1.addEventListener("click", function () {
  resetEnigma1();
  showScreen("enigma1");
  startEnigma1Loop();
});

ui.btnGotoEnigma3.addEventListener("click", function () {
  ui.clue2Audio.pause();
  resetEnigma3();
  showScreen("enigma3");
});

ui.btnReplayEnigma2.addEventListener("click", function () {
  ui.clue2Audio.pause();
  resetEnigma2();
  showScreen("enigma2");
});

ui.btnPlayClue2Audio.addEventListener("click", function () {
  ui.clue2Audio.currentTime = 0;
  const playPromise = ui.clue2Audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(function () {
      ui.clue2AudioStatus.textContent = "Toca novamente (verifica o som)";
      ui.btnPlayClue2Audio.classList.remove("is-playing");
    });
  }
});

ui.clue2Audio.addEventListener("play", function () {
  ui.clue2AudioStatus.textContent = "A reproduzir pista...";
  ui.btnPlayClue2Audio.classList.add("is-playing");
});

ui.clue2Audio.addEventListener("ended", function () {
  ui.clue2AudioStatus.textContent = "Toca para ouvir novamente";
  ui.btnPlayClue2Audio.classList.remove("is-playing");
});

ui.clue2Audio.addEventListener("pause", function () {
  if (!ui.clue2Audio.ended) {
    ui.clue2AudioStatus.textContent = "Toca para ouvir";
    ui.btnPlayClue2Audio.classList.remove("is-playing");
  }
});

ui.devStepButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    ensureAudioContext();
    const targetStep = btn.getAttribute("data-dev-step");
    ui.clue2Audio.pause();

    if (targetStep === "1") {
      stopQrScanner();
      if (state.currentScreen === "enigma1") {
        stopEnigma1Loop();
        state.enigma1Solved = true;
        playSuccessSound();
        showScreen("clue1");
      } else {
        resetEnigma1();
        showScreen("enigma1");
        startEnigma1Loop();
      }
      return;
    }

    if (targetStep === "2") {
      stopEnigma1Loop();
      stopQrScanner();
      if (state.currentScreen === "enigma2") {
        state.enigma2Solved = true;
        playSuccessSound();
        showScreen("clue2");
      } else {
        resetEnigma2();
        showScreen("enigma2");
      }
      return;
    }

    if (targetStep === "3") {
      stopEnigma1Loop();
      if (state.currentScreen === "enigma3") {
        stopQrScanner();
        state.enigma3Solved = true;
        playSuccessSound();
        showScreen("clue3");
      } else {
        resetEnigma3();
        showScreen("enigma3");
      }
      return;
    }

    if (targetStep === "4") {
      stopEnigma1Loop();
      stopQrScanner();
      if (state.currentScreen === "enigma4") {
        playSuccessSound();
        showScreen("enigma5");
      } else {
        resetEnigma4();
        showScreen("enigma4");
      }
      return;
    }

    if (targetStep === "5") {
      stopEnigma1Loop();
      stopQrScanner();
      if (state.currentScreen === "enigma5") {
        playSuccessSound();
      } else {
        showScreen("enigma5");
      }
    }
  });
});

ui.btnOpenQrScanner.addEventListener("click", function () {
  ensureAudioContext();
  startQrScanner();
});

if (ui.btnRequestQrPermission) {
  ui.btnRequestQrPermission.addEventListener("click", function () {
    ensureAudioContext();
    startQrScanner();
  });
}

ui.btnCloseQrScanner.addEventListener("click", function () {
  stopQrScanner();
  ui.qrScannerBox.classList.add("hidden");
  ui.btnOpenQrScanner.classList.remove("hidden");
});

ui.btnQrFileFallback.addEventListener("click", function () {
  ensureAudioContext();
  ui.inputQrFile.click();
});

ui.inputQrFile.addEventListener("change", function (event) {
  decodeQrFromFile(event.target.files[0]);
});

ui.btnReplayEnigma3.addEventListener("click", function () {
  resetEnigma3();
  showScreen("enigma3");
});

ui.btnBackToStart.addEventListener("click", function () {
  stopEnigma1Loop();
  stopQrScanner();
  showScreen("intro");
});

ui.btnBackToStart3.addEventListener("click", function () {
  stopEnigma1Loop();
  stopQrScanner();
  showScreen("intro");
});

ui.btnGotoEnigma4.addEventListener("click", function () {
  resetEnigma4();
  showScreen("enigma4");
});

ui.btnToggleBraille.addEventListener("click", function () {
  const isHidden = ui.brailleDictBox.classList.toggle("hidden");
  ui.btnToggleBraille.textContent = isHidden
    ? "📖 Dicionário de Ajuda"
    : "🙈 Fechar Dicionário";
});

ui.btnSubmitEnigma4.addEventListener("click", function () {
  ensureAudioContext();
  submitEnigma4Answer();
});

ui.btnReplayEnigma4.addEventListener("click", function () {
  resetEnigma4();
  showScreen("enigma4");
});

ui.btnBackToStart4.addEventListener("click", function () {
  stopEnigma1Loop();
  stopQrScanner();
  showScreen("intro");
});

ui.btnGotoEnigma5.addEventListener("click", function () {
  showScreen("enigma5");
});

ui.btnBackToStart5.addEventListener("click", function () {
  stopEnigma1Loop();
  stopQrScanner();
  showScreen("intro");
});

ui.btnRecordVideo.addEventListener("click", function () {
  ensureAudioContext();
  ui.inputVideoRecord.click();
});

ui.btnUploadVideo.addEventListener("click", function () {
  ensureAudioContext();
  ui.inputVideoUpload.click();
});

ui.inputVideoRecord.addEventListener("change", function (event) {
  handleVideoSelected(event.target.files[0]);
});

ui.inputVideoUpload.addEventListener("change", function (event) {
  handleVideoSelected(event.target.files[0]);
});

ui.enigma2VideoPreview.addEventListener("loadedmetadata", function () {
  const duration = ui.enigma2VideoPreview.duration;
  if (isFinite(duration) && state.enigma2VideoFile) {
    state.enigma2VideoDuration = duration;
    const sizeMb = (state.enigma2VideoFile.size / (1024 * 1024)).toFixed(1);
    ui.enigma2VideoMeta.textContent =
      state.enigma2VideoFile.name + " • " + duration.toFixed(1) + "s • " + sizeMb + " MB";
  }
});

ui.btnSubmitVideo.addEventListener("click", function () {
  ensureAudioContext();
  submitEnigma2Video();
});

ui.btnChangeVideo.addEventListener("click", function () {
  resetEnigma2();
});

ui.btnClue1Moovit.addEventListener("click", function () {
  const startTime = Date.now();
  setTimeout(function () {
    if (!document.hidden && Date.now() - startTime < 2500) {
      window.open(ENIGMAS.enigma1.clueMoovitWebFallback, "_blank", "noopener,noreferrer");
    }
  }, 1800);
});

ui.btnToggleTestMode.addEventListener("click", function () {
  state.testMode = !state.testMode;
  ui.testModeControls.classList.toggle("hidden", !state.testMode);

  if (state.testMode) {
    ui.sensorStatusPill.textContent = "Modo Teste Ativo";
  } else {
    ui.sensorStatusPill.textContent = state.sensorHasData
      ? "Giroscópio Ativo"
      : "Sensor Ativo";
  }
});

ui.simGammaSlider.addEventListener("input", function (event) {
  state.simGamma = parseFloat(event.target.value);
  ui.simGammaVal.textContent = state.simGamma.toFixed(1) + "°";
});

ui.simBetaSlider.addEventListener("input", function (event) {
  state.simBeta = parseFloat(event.target.value);
  ui.simBetaVal.textContent = state.simBeta.toFixed(1) + "°";
});

ui.btnSimFlat.addEventListener("click", function () {
  state.simGamma = 0;
  state.simBeta = 0;
  ui.simGammaSlider.value = "0";
  ui.simBetaSlider.value = "0";
  ui.simGammaVal.textContent = "0.0°";
  ui.simBetaVal.textContent = "0.0°";
});

/* =========================================================
   DECORAÇÃO DE TESOURAS E COLHERES EM TODAS AS ETAPAS
   ========================================================= */
function initCardUtensils() {
  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    const corners = document.createElement("div");
    corners.className = "utensil-corners";
    corners.setAttribute("aria-hidden", "true");
    corners.innerHTML =
      '<span class="utensil-corner-left">✂️</span>' +
      '<span class="utensil-corner-right">🥄</span>';
    card.insertBefore(corners, card.firstChild);

    const strip = document.createElement("div");
    strip.className = "utensil-strip";
    strip.setAttribute("aria-hidden", "true");
    strip.innerHTML = "<span>✂️</span><span>🥄</span><span>✂️</span><span>🥄</span><span>✂️</span>";
    card.appendChild(strip);
  });
}

/* =========================================================
   ANIMAÇÃO DE NEVE + TESOURAS E COLHERES (CANVAS)
   ========================================================= */
function initSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  const flakes = [];
  const utensils = [];
  const flakeCount = 50;
  const utensilCount = 14;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFlake() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2.6 + 1,
      speedY: Math.random() * 1.1 + 0.45,
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.65 + 0.25
    };
  }

  function createUtensil(index) {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      emoji: index % 2 === 0 ? "✂️" : "🥄",
      size: Math.random() * 8 + 14,
      speedY: Math.random() * 0.7 + 0.35,
      speedX: (Math.random() - 0.5) * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.3 + 0.25
    };
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  for (let i = 0; i < flakeCount; i++) {
    flakes.push(createFlake());
  }

  for (let i = 0; i < utensilCount; i++) {
    utensils.push(createUtensil(i));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < flakes.length; i++) {
      const flake = flakes[i];
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, " + flake.opacity + ")";
      ctx.fill();

      flake.y += flake.speedY;
      flake.x += flake.speedX;

      if (flake.y > canvas.height + 5) {
        flake.y = -5;
        flake.x = Math.random() * canvas.width;
      }
      if (flake.x > canvas.width + 5) {
        flake.x = -5;
      }
      if (flake.x < -5) {
        flake.x = canvas.width + 5;
      }
    }

    for (let i = 0; i < utensils.length; i++) {
      const item = utensils[i];
      ctx.save();
      ctx.globalAlpha = item.opacity;
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);
      ctx.font = item.size + "px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.emoji, 0, 0);
      ctx.restore();

      item.y += item.speedY;
      item.x += item.speedX;
      item.angle += item.spin;

      if (item.y > canvas.height + 24) {
        item.y = -24;
        item.x = Math.random() * canvas.width;
      }
      if (item.x > canvas.width + 24) {
        item.x = -24;
      }
      if (item.x < -24) {
        item.x = canvas.width + 24;
      }
    }

    requestAnimationFrame(drawSnow);
  }

  drawSnow();
}

/* =========================================================
   MODO MODERADOR (GITHUB.IO) VS JOGADOR (VERCEL)
   ========================================================= */
function isModeratorHost() {
  const host = window.location.hostname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return (
    host.includes("praxe-mod") ||
    host.endsWith("github.io") ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "" ||
    params.get("mod") === "1"
  );
}

function initModeratorMode() {
  if (isModeratorHost()) {
    if (ui.devStepBar) {
      ui.devStepBar.classList.remove("hidden");
    }
    if (ui.testModeWrapper) {
      ui.testModeWrapper.classList.remove("hidden");
    }
    initModeratorTimeline();
    initModeratorVideoInbox();
    initModeratorHelpInbox();
    initModeratorDistractionPanel();
    return;
  }

  state.testMode = false;
  if (ui.devStepBar) {
    ui.devStepBar.remove();
  }
  if (ui.testModeWrapper) {
    ui.testModeWrapper.remove();
  }
  if (ui.modTimelinePanel) {
    ui.modTimelinePanel.remove();
  }
  if (ui.modVideosPanel) {
    ui.modVideosPanel.remove();
  }
  if (ui.modHelpPanel) {
    ui.modHelpPanel.remove();
  }
  if (ui.modDistractionPanel) {
    ui.modDistractionPanel.remove();
  }

  initPlayerDistractionListener();
}

function updateModVideoCardStatus(card, status) {
  card.className = "mod-video-card status-" + status;

  const statusLabel =
    status === "approved"
      ? "Aprovado"
      : status === "rejected"
      ? "Rejeitado"
      : "Pendente";

  const pill = card.querySelector(".mod-status-pill");
  if (pill) {
    pill.className = "mod-status-pill " + status;
    pill.textContent = statusLabel;
  }

  const switchBtns = card.querySelectorAll(".mod-switch-btn");
  switchBtns.forEach(function (btn) {
    const btnStatus = btn.getAttribute("data-switch-status");
    btn.className = "mod-switch-btn";
    if (btnStatus === status) {
      btn.classList.add("is-active-" + status);
    }
  });
}

function createModVideoCard(row) {
  const card = document.createElement("div");
  card.setAttribute("data-submission-id", row.id);

  const top = document.createElement("div");
  top.className = "mod-video-top";

  const name = document.createElement("span");
  name.className = "mod-team-name";
  name.textContent = row.team_name;

  const rightGroup = document.createElement("div");
  rightGroup.className = "mod-video-header-right";

  const pill = document.createElement("span");
  pill.className = "mod-status-pill";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-mod-delete-video";
  deleteBtn.textContent = "🗑️ Eliminar";
  deleteBtn.addEventListener("click", function () {
    deleteSubmission(row, card);
  });

  rightGroup.appendChild(pill);
  rightGroup.appendChild(deleteBtn);

  top.appendChild(name);
  top.appendChild(rightGroup);

  const video = document.createElement("video");
  video.className = "mod-video-player";
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.src = row.video_url;

  const actions = document.createElement("div");
  actions.className = "mod-decision-row";

  const switchOptions = [
    { status: "rejected", text: "❌ Rejeitado" },
    { status: "pending", text: "⏳ Pendente" },
    { status: "approved", text: "✅ Aprovado" }
  ];

  switchOptions.forEach(function (opt) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mod-switch-btn";
    btn.setAttribute("data-switch-status", opt.status);
    btn.textContent = opt.text;
    btn.addEventListener("click", function () {
      updateModVideoCardStatus(card, opt.status);
      moderateSubmission(row.id, opt.status);
    });
    actions.appendChild(btn);
  });

  card.appendChild(top);
  card.appendChild(video);
  card.appendChild(actions);

  updateModVideoCardStatus(card, row.status);
  return card;
}

async function loadModeratorSubmissions() {
  if (!supabaseClient || !ui.modVideosList) {
    return;
  }

  const res = await supabaseClient
    .from(SUPABASE_CONFIG.table)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(25);

  if (res.error) {
    if (ui.modVideosList.children.length === 0) {
      ui.modVideosList.innerHTML =
        '<p class="mod-empty-text">Erro ao carregar vídeos do Supabase.</p>';
    }
    return;
  }

  const rows = res.data || [];
  const pendingCount = rows.filter(function (row) {
    return row.status === "pending";
  }).length;

  if (ui.modPendingBadge) {
    ui.modPendingBadge.textContent = String(pendingCount);
  }

  if (rows.length === 0) {
    ui.modVideosList.innerHTML =
      '<p class="mod-empty-text">Ainda não chegou nenhum vídeo.</p>';
    return;
  }

  const emptyMsg = ui.modVideosList.querySelector(".mod-empty-text");
  if (emptyMsg) {
    emptyMsg.remove();
  }

  // Remove cards que já foram eliminados por outro moderador
  const activeIds = rows.map(function (r) {
    return r.id;
  });
  ui.modVideosList
    .querySelectorAll("[data-submission-id]")
    .forEach(function (card) {
      if (!activeIds.includes(card.getAttribute("data-submission-id"))) {
        card.remove();
      }
    });

  // Atualiza cards existentes sem recriar <video> (evita que o vídeo recomece)
  for (let i = rows.length - 1; i >= 0; i--) {
    const row = rows[i];
    const existingCard = ui.modVideosList.querySelector(
      '[data-submission-id="' + row.id + '"]'
    );
    if (existingCard) {
      updateModVideoCardStatus(existingCard, row.status);
    } else {
      const newCard = createModVideoCard(row);
      ui.modVideosList.insertBefore(newCard, ui.modVideosList.firstChild);
    }
  }
}

async function moderateSubmission(submissionId, newStatus) {
  if (!supabaseClient) {
    return;
  }
  await supabaseClient
    .from(SUPABASE_CONFIG.table)
    .update({ status: newStatus })
    .eq("id", submissionId);

  loadModeratorSubmissions();
}

async function deleteSubmission(row, card) {
  if (!supabaseClient || !row) {
    return;
  }

  if (card) {
    card.remove();
  }

  await supabaseClient
    .from(SUPABASE_CONFIG.table)
    .delete()
    .eq("id", row.id);

  if (row.video_path) {
    await supabaseClient.storage
      .from(SUPABASE_CONFIG.bucket)
      .remove([row.video_path]);
  }

  loadModeratorSubmissions();
}

function initModeratorVideoInbox() {
  if (!ui.btnToggleModPanel || !ui.modVideosPanel) {
    return;
  }

  ui.btnToggleModPanel.addEventListener("click", function () {
    const isHidden = ui.modVideosPanel.classList.toggle("hidden");
    if (!isHidden) {
      loadModeratorSubmissions();
    }
  });

  if (ui.btnRefreshModVideos) {
    ui.btnRefreshModVideos.addEventListener("click", function () {
      loadModeratorSubmissions();
    });
  }

  if (!supabaseClient) {
    if (ui.modVideosList) {
      ui.modVideosList.innerHTML =
        '<p class="mod-empty-text">Sem ligação ao Supabase neste browser. Verifica a internet e recarrega.</p>';
    }
    return;
  }

  loadModeratorSubmissions();

  try {
    state.modRealtimeChannel = supabaseClient
      .channel("mod-inbox")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: SUPABASE_CONFIG.table
        },
        function () {
          loadModeratorSubmissions();
        }
      )
      .subscribe();
  } catch (err) {
    // Fallback de polling abaixo trata das atualizações
  }

  setInterval(function () {
    if (ui.modVideosPanel && !ui.modVideosPanel.classList.contains("hidden")) {
      loadModeratorSubmissions();
    }
  }, 4000);
}

/* =========================================================
   PAINEL DE DISTRAÇÕES (MOD) E POP-UP (JOGADORES)
   ========================================================= */
const MINI_PRESETS_STORAGE_KEY = "praxe_mini_presets_v1";

function saveMiniPresets() {
  try {
    const serializable = state.miniPresets
      .filter(function (p) {
        return !p.file && p.imageUrl && !p.imageUrl.startsWith("blob:");
      })
      .map(function (p) {
        return {
          id: p.id,
          label: p.label,
          text: p.text,
          imageUrl: p.imageUrl
        };
      });
    localStorage.setItem(MINI_PRESETS_STORAGE_KEY, JSON.stringify(serializable));
  } catch (err) {}
}

async function syncMiniPresetsFromSupabase() {
  if (!supabaseClient) {
    return;
  }

  // Migra quaisquer mini pop-ups locais antigos para o Supabase (universais)
  const localCustoms = state.miniPresets.filter(function (p) {
    return (
      p.id &&
      p.id.startsWith("custom-") &&
      !p.file &&
      p.imageUrl &&
      !p.imageUrl.startsWith("blob:")
    );
  });

  if (localCustoms.length > 0) {
    await supabaseClient
      .from(SUPABASE_CONFIG.miniPresetsTable)
      .upsert(
        localCustoms.map(function (p) {
          return {
            id: p.id,
            label: p.label,
            text: p.text || "",
            image_url: p.imageUrl
          };
        }),
        { onConflict: "id", ignoreDuplicates: true }
      );
  }

  const res = await supabaseClient
    .from(SUPABASE_CONFIG.miniPresetsTable)
    .select("*")
    .order("created_at", { ascending: true });

  if (!res.error && Array.isArray(res.data)) {
    state.miniPresets = res.data.map(function (row) {
      return {
        id: row.id,
        label: row.label,
        text: row.text || "",
        imageUrl: row.image_url,
        file: null
      };
    });
    saveMiniPresets();
    renderMiniPresetsList();
  }
}

function loadMiniPresets() {
  try {
    const raw = localStorage.getItem(MINI_PRESETS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.miniPresets = parsed.map(function (p) {
          return {
            id: p.id,
            label: p.label,
            text: p.text || "",
            imageUrl: p.imageUrl,
            file: null
          };
        });
      }
    }
  } catch (err) {}

  syncMiniPresetsFromSupabase();

  if (supabaseClient) {
    try {
      supabaseClient
        .channel("mod-mini-presets")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: SUPABASE_CONFIG.miniPresetsTable
          },
          function () {
            syncMiniPresetsFromSupabase();
          }
        )
        .subscribe();
    } catch (err) {}
  }
}

function openMiniPresetEditor(preset) {
  if (!preset || !ui.miniPresetEditor) {
    return;
  }
  state.editingMiniPresetId = preset.id;
  if (ui.editMiniLabel) {
    ui.editMiniLabel.value = preset.label || "";
  }
  if (ui.editMiniText) {
    ui.editMiniText.value = preset.text || "";
  }
  ui.miniPresetEditor.classList.remove("hidden");
  vibrateDevice([40]);
}

function closeMiniPresetEditor() {
  state.editingMiniPresetId = null;
  if (ui.miniPresetEditor) {
    ui.miniPresetEditor.classList.add("hidden");
  }
}

function renderMiniPresetsList() {
  if (!ui.miniPresetsList) {
    return;
  }

  ui.miniPresetsList.innerHTML = "";

  if (state.miniPresets.length === 0) {
    ui.miniPresetsList.innerHTML =
      '<p class="mod-empty-text">Sem mini pop-ups. Adiciona uma foto abaixo!</p>';
    return;
  }

  state.miniPresets.forEach(function (preset) {
    const item = document.createElement("button");
    item.type = "button";
    item.className =
      "mini-preset-item" +
      (preset.id === state.selectedMiniPresetId ? " active" : "");

    const thumb = document.createElement("img");
    thumb.className = "mini-preset-thumb";
    thumb.src = preset.imageUrl;
    thumb.alt = preset.label;

    const meta = document.createElement("div");
    meta.className = "mini-preset-meta";

    const label = document.createElement("span");
    label.className = "mini-preset-label";
    label.textContent = preset.label;

    const sub = document.createElement("span");
    sub.className = "mini-preset-sub";
    sub.textContent = preset.text || "Toca para mandar";

    meta.appendChild(label);
    meta.appendChild(sub);
    item.appendChild(thumb);
    item.appendChild(meta);

    let pressTimer = null;
    let longPressTriggered = false;

    function startPress() {
      longPressTriggered = false;
      pressTimer = setTimeout(function () {
        longPressTriggered = true;
        openMiniPresetEditor(preset);
      }, 500);
    }

    function cancelPress() {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
    }

    item.addEventListener("touchstart", startPress, { passive: true });
    item.addEventListener("touchend", cancelPress);
    item.addEventListener("touchmove", cancelPress);
    item.addEventListener("touchcancel", cancelPress);
    item.addEventListener("mousedown", startPress);
    item.addEventListener("mouseup", cancelPress);
    item.addEventListener("mouseleave", cancelPress);
    item.addEventListener("contextmenu", function (e) {
      e.preventDefault();
      cancelPress();
      longPressTriggered = true;
      openMiniPresetEditor(preset);
    });

    item.addEventListener("click", function () {
      if (longPressTriggered) {
        longPressTriggered = false;
        return;
      }
      state.selectedMiniPresetId = preset.id;
      renderMiniPresetsList();
      sendMiniPresetPopup(preset);
    });

    ui.miniPresetsList.appendChild(item);
  });
}

function setDistractionMode(mode) {
  state.distractionMode = mode;

  ui.distractionModeTabs.forEach(function (tab) {
    tab.classList.toggle("active", tab.getAttribute("data-d-mode") === mode);
  });

  if (ui.distractionTextGroup) {
    ui.distractionTextGroup.classList.toggle(
      "hidden",
      mode === "photo" || mode === "redirect" || mode === "mini"
    );
  }
  if (ui.distractionPhotoGroup) {
    ui.distractionPhotoGroup.classList.toggle(
      "hidden",
      mode === "text" || mode === "redirect" || mode === "mini"
    );
  }
  if (ui.distractionRedirectGroup) {
    ui.distractionRedirectGroup.classList.toggle("hidden", mode !== "redirect");
  }
  if (ui.distractionMiniGroup) {
    ui.distractionMiniGroup.classList.toggle("hidden", mode !== "mini");
  }
  if (ui.btnSendDistraction) {
    ui.btnSendDistraction.classList.toggle("hidden", mode === "mini");
  }
  if (mode === "mini") {
    renderMiniPresetsList();
  }
  if (ui.modDistractionFeedback) {
    ui.modDistractionFeedback.classList.add("hidden");
  }
}

function initModeratorDistractionPanel() {
  if (!ui.btnToggleDistractionPanel || !ui.modDistractionPanel) {
    return;
  }

  loadMiniPresets();
  setDistractionMode("photo");

  ui.btnToggleDistractionPanel.addEventListener("click", function () {
    ui.modDistractionPanel.classList.remove("hidden");
  });

  if (ui.btnCloseModDistraction) {
    ui.btnCloseModDistraction.addEventListener("click", function () {
      ui.modDistractionPanel.classList.add("hidden");
    });
  }

  ui.modDistractionPanel.addEventListener("click", function (event) {
    if (event.target === ui.modDistractionPanel) {
      ui.modDistractionPanel.classList.add("hidden");
    }
  });

  ui.distractionModeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setDistractionMode(tab.getAttribute("data-d-mode"));
    });
  });

  ui.btnPickDistractionImage.addEventListener("click", function () {
    ui.inputDistractionImage.click();
  });

  ui.inputDistractionImage.addEventListener("change", function (event) {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    if (state.distractionPreviewUrl) {
      URL.revokeObjectURL(state.distractionPreviewUrl);
    }

    state.distractionFile = file;
    state.distractionPreviewUrl = URL.createObjectURL(file);
    ui.modDistractionPreview.src = state.distractionPreviewUrl;
    ui.modDistractionPreview.classList.remove("hidden");
    ui.modDistractionFeedback.classList.add("hidden");
  });

  ui.btnSendDistraction.addEventListener("click", function () {
    sendDistractionPopup();
  });

  if (ui.btnAddMiniPreset && ui.inputMiniPresetImage) {
    ui.btnAddMiniPreset.addEventListener("click", function () {
      ui.inputMiniPresetImage.click();
    });

    ui.inputMiniPresetImage.addEventListener("change", async function (event) {
      const file = event.target.files[0];
      if (!file) {
        return;
      }

      const labelVal = ui.miniPresetLabelInput
        ? ui.miniPresetLabelInput.value.trim()
        : "";
      const textVal = ui.miniPresetTextInput
        ? ui.miniPresetTextInput.value.trim()
        : "";
      const presetLabel =
        labelVal || "Foto #" + String(state.miniPresets.length + 1);
      const presetText = textVal || presetLabel;
      const newId = "custom-" + Date.now();
      const blobUrl = URL.createObjectURL(file);

      const newPreset = {
        id: newId,
        label: presetLabel,
        text: presetText,
        imageUrl: blobUrl,
        file: file
      };

      state.miniPresets.push(newPreset);
      state.selectedMiniPresetId = newId;
      if (ui.miniPresetLabelInput) {
        ui.miniPresetLabelInput.value = "";
      }
      if (ui.miniPresetTextInput) {
        ui.miniPresetTextInput.value = "";
      }
      ui.inputMiniPresetImage.value = "";
      renderMiniPresetsList();

      if (!supabaseClient) {
        return;
      }

      ui.btnAddMiniPreset.disabled = true;
      ui.btnAddMiniPreset.textContent = "⏳ A guardar foto...";

      try {
        const extMatch = file.name.match(/\.([a-zA-Z0-9]+)$/);
        const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
        const filePath =
          Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;

        const uploadRes = await supabaseClient.storage
          .from(SUPABASE_CONFIG.distractionsBucket)
          .upload(filePath, file, {
            contentType: file.type || "image/jpeg",
            upsert: false
          });

        if (uploadRes.error) {
          throw uploadRes.error;
        }

        const publicUrlRes = supabaseClient.storage
          .from(SUPABASE_CONFIG.distractionsBucket)
          .getPublicUrl(filePath);

        newPreset.imageUrl = publicUrlRes.data.publicUrl;
        newPreset.file = null;
        URL.revokeObjectURL(blobUrl);

        await supabaseClient.from(SUPABASE_CONFIG.miniPresetsTable).upsert({
          id: newPreset.id,
          label: newPreset.label,
          text: newPreset.text,
          image_url: newPreset.imageUrl
        });

        saveMiniPresets();
        renderMiniPresetsList();
      } catch (err) {
        // Mantém em memória para poder enviar mesmo se falhar o pré-upload
      } finally {
        ui.btnAddMiniPreset.disabled = false;
        ui.btnAddMiniPreset.textContent = "➕ Adicionar Foto à Lista";
      }
    });
  }

  if (ui.btnSaveMiniEdit) {
    ui.btnSaveMiniEdit.addEventListener("click", async function () {
      const target = state.miniPresets.find(function (p) {
        return p.id === state.editingMiniPresetId;
      });
      if (!target) {
        closeMiniPresetEditor();
        return;
      }
      const newLabel = ui.editMiniLabel ? ui.editMiniLabel.value.trim() : "";
      const newText = ui.editMiniText ? ui.editMiniText.value.trim() : "";
      if (newLabel) {
        target.label = newLabel;
      }
      target.text = newText || target.label;
      saveMiniPresets();
      closeMiniPresetEditor();
      renderMiniPresetsList();

      if (supabaseClient) {
        await supabaseClient
          .from(SUPABASE_CONFIG.miniPresetsTable)
          .update({ label: target.label, text: target.text })
          .eq("id", target.id);
      }
    });
  }

  if (ui.btnDeleteMiniPreset) {
    ui.btnDeleteMiniPreset.addEventListener("click", async function () {
      const deletingId = state.editingMiniPresetId;
      state.miniPresets = state.miniPresets.filter(function (p) {
        return p.id !== deletingId;
      });
      if (state.selectedMiniPresetId === deletingId) {
        state.selectedMiniPresetId =
          state.miniPresets.length > 0 ? state.miniPresets[0].id : null;
      }
      saveMiniPresets();
      closeMiniPresetEditor();
      renderMiniPresetsList();

      if (supabaseClient && deletingId) {
        await supabaseClient
          .from(SUPABASE_CONFIG.miniPresetsTable)
          .delete()
          .eq("id", deletingId);
      }
    });
  }

  if (ui.btnCancelMiniEdit) {
    ui.btnCancelMiniEdit.addEventListener("click", function () {
      closeMiniPresetEditor();
    });
  }

  if (ui.btnClearDismissals) {
    ui.btnClearDismissals.addEventListener("click", function () {
      clearModeratorDismissals();
    });
  }

  initModeratorDismissalListener();
}

async function clearModeratorDismissals() {
  if (!supabaseClient) {
    return;
  }

  await supabaseClient
    .from(SUPABASE_CONFIG.dismissalsTable)
    .delete()
    .not("id", "is", null);

  state.lastSeenDismissalId = null;
  if (ui.modDismissalAlert) {
    ui.modDismissalAlert.classList.add("hidden");
  }
  if (ui.modDismissalsList) {
    ui.modDismissalsList.innerHTML =
      '<p class="mod-empty-text">Ainda ninguém fechou um pop-up.</p>';
  }
}

async function loadModeratorDismissals(notifyIfNew) {
  if (!supabaseClient || !ui.modDismissalsList) {
    return;
  }

  const res = await supabaseClient
    .from(SUPABASE_CONFIG.dismissalsTable)
    .select("*")
    .order("dismissed_at", { ascending: false })
    .limit(10);

  if (res.error) {
    return;
  }

  const rows = res.data || [];
  if (rows.length === 0) {
    ui.modDismissalsList.innerHTML =
      '<p class="mod-empty-text">Ainda ninguém fechou um pop-up.</p>';
    return;
  }

  const newest = rows[0];
  if (
    notifyIfNew &&
    state.lastSeenDismissalId &&
    newest.id !== state.lastSeenDismissalId
  ) {
    vibrateDevice([100, 50, 100]);
    playLockTickSound();
    if (ui.modDismissalAlert) {
      const label = newest.distraction_title
        ? ' ("' + newest.distraction_title + '")'
        : "";
      ui.modDismissalAlert.textContent =
        "🔔 Um jogador acabou de fechar o pop-up" + label + "!";
      ui.modDismissalAlert.classList.remove("hidden");
    }
  }
  state.lastSeenDismissalId = newest.id;

  ui.modDismissalsList.innerHTML = "";
  rows.forEach(function (row) {
    const item = document.createElement("div");
    item.className = "mod-dismissal-item";
    const timeStr = new Date(row.dismissed_at).toLocaleTimeString("pt-PT", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const titlePart = row.distraction_title
      ? ' — "' + row.distraction_title + '"'
      : "";
    item.textContent = "✅ Fechado às " + timeStr + titlePart;
    ui.modDismissalsList.appendChild(item);
  });
}

function initModeratorDismissalListener() {
  if (!supabaseClient) {
    return;
  }

  loadModeratorDismissals(false);

  try {
    state.dismissalChannel = supabaseClient
      .channel("mod-dismissals")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: SUPABASE_CONFIG.dismissalsTable
        },
        function () {
          loadModeratorDismissals(true);
        }
      )
      .subscribe();
  } catch (err) {
    // Fallback de polling abaixo
  }

  setInterval(function () {
    loadModeratorDismissals(true);
  }, 4000);
}

async function sendMiniPresetPopup(preset) {
  if (!preset || !supabaseClient) {
    return;
  }

  ui.modDistractionFeedback.textContent =
    "⏳ A mandar " + preset.label + "...";
  ui.modDistractionFeedback.className = "feedback-banner success";
  ui.modDistractionFeedback.classList.remove("hidden");

  try {
    let imageUrl = "";

    if (preset.file) {
      const file = preset.file;
      const extMatch = file.name.match(/\.([a-zA-Z0-9]+)$/);
      const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
      const filePath =
        Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;

      const uploadRes = await supabaseClient.storage
        .from(SUPABASE_CONFIG.distractionsBucket)
        .upload(filePath, file, {
          contentType: file.type || "image/jpeg",
          upsert: false
        });

      if (uploadRes.error) {
        throw uploadRes.error;
      }

      const publicUrlRes = supabaseClient.storage
        .from(SUPABASE_CONFIG.distractionsBucket)
        .getPublicUrl(filePath);
      imageUrl = publicUrlRes.data.publicUrl;
      preset.imageUrl = imageUrl;
      preset.file = null;
      saveMiniPresets();
    } else {
      imageUrl = new URL(preset.imageUrl, window.location.href).href;
    }

    const insertRes = await supabaseClient
      .from(SUPABASE_CONFIG.distractionsTable)
      .insert({
        title: preset.text || preset.label,
        image_url: imageUrl,
        redirect_url: "",
        popup_style: "mini"
      });

    if (insertRes.error) {
      throw insertRes.error;
    }

    ui.modDistractionFeedback.textContent =
      "🫧 " + preset.label + " enviado!";
  } catch (err) {
    ui.modDistractionFeedback.textContent =
      "❌ Erro ao enviar " + preset.label + ". Tenta novamente!";
    ui.modDistractionFeedback.className = "feedback-banner error";
  }
}

async function sendDistractionPopup() {
  if (state.distractionSending || !supabaseClient) {
    return;
  }

  const mode = state.distractionMode;
  const title =
    mode === "photo" || mode === "redirect"
      ? ""
      : ui.modDistractionTitle.value.trim();
  const redirectUrl =
    mode === "redirect" && ui.modDistractionRedirectUrl
      ? ui.modDistractionRedirectUrl.value.trim()
      : "";
  const needsPhoto = mode === "photo" || mode === "both";
  const needsText = mode === "text" || mode === "both" || mode === "mini";
  const needsRedirect = mode === "redirect";
  const isMini = mode === "mini";
  const selectedMiniPreset = isMini
    ? state.miniPresets.find(function (p) {
        return p.id === state.selectedMiniPresetId;
      })
    : null;

  if (needsPhoto && !state.distractionFile) {
    ui.modDistractionFeedback.textContent = "🖼️ Escolhe primeiro uma foto!";
    ui.modDistractionFeedback.className = "feedback-banner error";
    ui.modDistractionFeedback.classList.remove("hidden");
    return;
  }

  if (isMini && !selectedMiniPreset) {
    ui.modDistractionFeedback.textContent = "🫧 Escolhe uma foto da lista!";
    ui.modDistractionFeedback.className = "feedback-banner error";
    ui.modDistractionFeedback.classList.remove("hidden");
    return;
  }

  if (needsText && !title) {
    ui.modDistractionFeedback.textContent = "💬 Escreve primeiro o texto do pop-up!";
    ui.modDistractionFeedback.className = "feedback-banner error";
    ui.modDistractionFeedback.classList.remove("hidden");
    return;
  }

  if (needsRedirect && !/^https?:\/\//i.test(redirectUrl)) {
    ui.modDistractionFeedback.textContent =
      "🔗 Cola um link válido a começar por https:// ou http://";
    ui.modDistractionFeedback.className = "feedback-banner error";
    ui.modDistractionFeedback.classList.remove("hidden");
    return;
  }

  state.distractionSending = true;
  ui.btnSendDistraction.disabled = true;
  ui.btnSendDistraction.textContent = "⏳ A enviar...";
  ui.modDistractionFeedback.classList.add("hidden");

  try {
    let imageUrl = "";
    const fileToUpload = needsPhoto
      ? state.distractionFile
      : isMini && selectedMiniPreset
      ? selectedMiniPreset.file
      : null;

    if (fileToUpload) {
      const extMatch = fileToUpload.name.match(/\.([a-zA-Z0-9]+)$/);
      const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
      const filePath =
        Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;

      const uploadRes = await supabaseClient.storage
        .from(SUPABASE_CONFIG.distractionsBucket)
        .upload(filePath, fileToUpload, {
          contentType: fileToUpload.type || "image/jpeg",
          upsert: false
        });

      if (uploadRes.error) {
        throw uploadRes.error;
      }

      const publicUrlRes = supabaseClient.storage
        .from(SUPABASE_CONFIG.distractionsBucket)
        .getPublicUrl(filePath);
      imageUrl = publicUrlRes.data.publicUrl;
    } else if (isMini && selectedMiniPreset) {
      imageUrl = new URL(selectedMiniPreset.imageUrl, window.location.href).href;
      selectedMiniPreset.text = title;
    }

    const insertRes = await supabaseClient
      .from(SUPABASE_CONFIG.distractionsTable)
      .insert({
        title: title,
        image_url: imageUrl,
        redirect_url: redirectUrl,
        popup_style: isMini ? "mini" : "modal"
      });

    if (insertRes.error) {
      throw insertRes.error;
    }

    state.distractionSending = false;
    ui.btnSendDistraction.disabled = false;
    ui.btnSendDistraction.textContent = "💥 Mandar Pop-Up Agora!";
    ui.modDistractionFeedback.textContent = needsRedirect
      ? "🔗 Redirect enviado! Os jogadores foram redirecionados!"
      : "🎭 Pop-up enviado! Apareceu nos telemóveis dos jogadores!";
    ui.modDistractionFeedback.className = "feedback-banner success";
    ui.modDistractionFeedback.classList.remove("hidden");
  } catch (err) {
    state.distractionSending = false;
    ui.btnSendDistraction.disabled = false;
    ui.btnSendDistraction.textContent = "💥 Mandar Pop-Up Agora!";
    ui.modDistractionFeedback.textContent =
      "❌ Erro ao enviar distração. Tenta novamente!";
    ui.modDistractionFeedback.className = "feedback-banner error";
    ui.modDistractionFeedback.classList.remove("hidden");
  }
}

function spawnStackableMiniToast(row) {
  const toast = document.createElement("div");
  toast.className = "mini-distraction-toast";
  toast.setAttribute("role", "dialog");
  toast.setAttribute("aria-label", "Notificação");
  state.miniToastZIndex += 1;
  toast.style.zIndex = String(state.miniToastZIndex);

  if (row.image_url) {
    const img = document.createElement("img");
    img.className = "mini-toast-img";
    img.src = row.image_url;
    img.alt = "Avatar";
    toast.appendChild(img);
  }

  const text = document.createElement("span");
  text.className = "mini-toast-text";
  text.textContent = row.title ? row.title.trim() : "";
  toast.appendChild(text);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "mini-toast-close";
  closeBtn.setAttribute("aria-label", "Fechar");
  closeBtn.textContent = "✕";

  const rowId = row.id;
  const rowTitle = row.title ? row.title.trim() : "";
  closeBtn.addEventListener("click", async function () {
    toast.remove();
    if (supabaseClient && rowId) {
      await supabaseClient.from(SUPABASE_CONFIG.dismissalsTable).insert({
        distraction_id: rowId,
        distraction_title: rowTitle
      });
    }
  });

  toast.appendChild(closeBtn);
  document.body.appendChild(toast);

  const padLeft = 34;
  const padRight = 14;
  const padY = 32;
  const toastW = toast.offsetWidth || 260;
  const toastH = toast.offsetHeight || 66;
  const maxLeft = Math.max(padLeft, window.innerWidth - toastW - padRight);
  const maxTop = Math.max(padY, window.innerHeight - toastH - padY);
  const randomLeft = Math.floor(padLeft + Math.random() * (maxLeft - padLeft));
  const randomTop = Math.floor(padY + Math.random() * (maxTop - padY));

  toast.style.left = randomLeft + "px";
  toast.style.top = randomTop + "px";
}

function showPlayerDistractionPopup(row) {
  if (!row || row.id === state.lastSeenDistractionId) {
    return;
  }

  if (row.redirect_url && /^https?:\/\//i.test(row.redirect_url)) {
    state.lastSeenDistractionId = row.id;
    saveProgress();
    try {
      sessionStorage.setItem("praxe_last_redirect_id", row.id);
    } catch (err) {}
    window.location.href = row.redirect_url;
    return;
  }

  if (!row.image_url && (!row.title || !row.title.trim())) {
    return;
  }

  state.lastSeenDistractionId = row.id;
  state.lastSeenDistractionTitle = row.title ? row.title.trim() : "";
  vibrateDevice([120, 60, 120, 60, 180]);
  playLockTickSound();

  if (row.popup_style === "mini") {
    spawnStackableMiniToast(row);
    return;
  }

  if (row.title && row.title.trim()) {
    ui.distractionPopupTitle.textContent = row.title.trim();
    ui.distractionPopupTitle.classList.remove("hidden");
  } else {
    ui.distractionPopupTitle.classList.add("hidden");
  }

  if (row.image_url) {
    ui.distractionPopupImg.src = row.image_url;
    ui.distractionPopupImg.classList.remove("hidden");
  } else {
    ui.distractionPopupImg.removeAttribute("src");
    ui.distractionPopupImg.classList.add("hidden");
  }

  ui.distractionPopupOverlay.classList.remove("hidden");
}

async function initPlayerDistractionListener() {
  if (!supabaseClient || !ui.distractionPopupOverlay) {
    return;
  }

  if (ui.btnCloseDistractionPopup) {
    ui.btnCloseDistractionPopup.addEventListener("click", async function () {
      ui.distractionPopupOverlay.classList.add("hidden");
      if (supabaseClient && state.lastSeenDistractionId) {
        await supabaseClient.from(SUPABASE_CONFIG.dismissalsTable).insert({
          distraction_id: state.lastSeenDistractionId,
          distraction_title: state.lastSeenDistractionTitle
        });
      }
    });
  }

  if (ui.btnCloseMiniToast) {
    ui.btnCloseMiniToast.addEventListener("click", async function () {
      ui.miniDistractionToast.classList.add("hidden");
      if (supabaseClient && state.lastSeenDistractionId) {
        await supabaseClient.from(SUPABASE_CONFIG.dismissalsTable).insert({
          distraction_id: state.lastSeenDistractionId,
          distraction_title: state.lastSeenDistractionTitle
        });
      }
    });
  }

  // Guarda o último ID existente ao abrir a página para não mostrar distrações antigas
  const latestRes = await supabaseClient
    .from(SUPABASE_CONFIG.distractionsTable)
    .select("id")
    .order("created_at", { ascending: false })
    .limit(1);

  if (!latestRes.error && latestRes.data && latestRes.data.length > 0) {
    state.lastSeenDistractionId = latestRes.data[0].id;
  }

  state.distractionChannel = supabaseClient
    .channel("player-distractions")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: SUPABASE_CONFIG.distractionsTable
      },
      function (payload) {
        if (payload.new) {
          showPlayerDistractionPopup(payload.new);
        }
      }
    )
    .subscribe();

  state.distractionPollTimer = setInterval(async function () {
    const res = await supabaseClient
      .from(SUPABASE_CONFIG.distractionsTable)
      .select("id, title, image_url, redirect_url, popup_style")
      .order("created_at", { ascending: false })
      .limit(1);

    if (!res.error && res.data && res.data.length > 0) {
      showPlayerDistractionPopup(res.data[0]);
    }
  }, 4000);
}

/* =========================================================
   PERSISTÊNCIA DE PROGRESSO (LOCALSTORAGE)
   ========================================================= */
const PROGRESS_STORAGE_KEY = "praxe_enigmas_progress_v1";

function saveProgress() {
  try {
    const payload = {
      currentScreen: state.currentScreen,
      teamId: state.teamId,
      teamName: state.teamName,
      enigma1Solved: state.enigma1Solved,
      enigma2Solved: state.enigma2Solved,
      enigma3Solved: state.enigma3Solved,
      enigma2SubmissionId: state.enigma2SubmissionId,
      enigma2SubmissionIds: state.enigma2SubmissionIds,
      enigma2TeamName: ui.enigma2TeamName ? ui.enigma2TeamName.value : state.teamName
    };
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {}
}

function restoreProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return;
    }

    const saved = JSON.parse(raw);
    if (!saved || !saved.currentScreen || !screens[saved.currentScreen]) {
      return;
    }

    state.teamId = saved.teamId || null;
    state.teamName = saved.teamName || saved.enigma2TeamName || "";
    state.enigma1Solved = Boolean(saved.enigma1Solved);
    state.enigma2Solved = Boolean(saved.enigma2Solved);
    state.enigma3Solved = Boolean(saved.enigma3Solved);

    if (ui.introTeamName && state.teamName) {
      ui.introTeamName.value = state.teamName;
    }
    if (ui.enigma2TeamName && state.teamName) {
      ui.enigma2TeamName.value = state.teamName;
    }
    if (ui.helpTeamName && state.teamName) {
      ui.helpTeamName.value = state.teamName;
    }

    if (saved.currentScreen === "enigma1") {
      resetEnigma1();
      showScreen("enigma1");
      startEnigma1Loop();
      return;
    }

    if (saved.currentScreen === "enigma2") {
      resetEnigma2();
      if (saved.enigma2TeamName && ui.enigma2TeamName) {
        ui.enigma2TeamName.value = saved.enigma2TeamName;
      }
      if (Array.isArray(saved.enigma2SubmissionIds)) {
        state.enigma2SubmissionIds = saved.enigma2SubmissionIds;
      } else if (saved.enigma2SubmissionId) {
        state.enigma2SubmissionIds = [saved.enigma2SubmissionId];
      }
      if (saved.enigma2SubmissionId && !state.enigma2Solved) {
        state.enigma2SubmissionId = saved.enigma2SubmissionId;
        ui.enigma2TeamName.disabled = true;
        ui.enigma2UploadActions.classList.add("hidden");
        ui.videoPreviewBox.classList.add("hidden");
        ui.enigma2WaitingBox.classList.remove("hidden");
        ui.enigma2StatusPill.textContent = "Aguarda Moderador";
        showScreen("enigma2");
        listenForEnigma2Approval();
        return;
      }
      showScreen("enigma2");
      listenForEnigma2Approval();
      return;
    }

    if (saved.currentScreen === "enigma3") {
      resetEnigma3();
      showScreen("enigma3");
      return;
    }

    if (saved.currentScreen === "enigma4") {
      resetEnigma4();
      showScreen("enigma4");
      return;
    }

    showScreen(saved.currentScreen);
  } catch (err) {}
}

window.addEventListener("pagehide", saveProgress);
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "hidden") {
    saveProgress();
  }
});

/* =========================================================
   PEDIDO DE AJUDA COM FOTO DA VERGONHA (JOGADOR + MOD)
   ========================================================= */
function getCurrentEnigmaLabel() {
  const map = {
    enigma1: "Enigma #01 (Giroscópio)",
    enigma2: "Desafio #02 (Vídeo Shot)",
    enigma3: "Enigma #03 (QR Code)",
    enigma4: "Enigma #04 (Mensagem)",
    enigma5: "Enigma #05 (Pica-pau Amarelo)"
  };
  return map[state.currentScreen] || "Atividade";
}

function pickRandomHelpPose() {
  const idx = Math.floor(Math.random() * HELP_REFERENCE_POSES.length);
  const relPath = HELP_REFERENCE_POSES[idx];
  return new URL(relPath, window.location.href).href;
}

function stopHelpWaitListeners() {
  if (state.helpWaitChannel && supabaseClient) {
    supabaseClient.removeChannel(state.helpWaitChannel);
    state.helpWaitChannel = null;
  }
  if (state.helpPollTimer) {
    clearInterval(state.helpPollTimer);
    state.helpPollTimer = null;
  }
}

function resetPlayerHelpModal(keepPose) {
  stopHelpWaitListeners();
  state.helpRequestId = null;
  state.helpSubmitting = false;
  state.helpPhotoFile = null;

  if (state.helpPhotoPreviewUrl) {
    URL.revokeObjectURL(state.helpPhotoPreviewUrl);
    state.helpPhotoPreviewUrl = null;
  }

  if (!keepPose || !state.helpRefUrl) {
    state.helpRefUrl = pickRandomHelpPose();
  }

  if (ui.helpRefImg) {
    ui.helpRefImg.src = state.helpRefUrl;
  }
  if (ui.helpModalEnigmaTag) {
    ui.helpModalEnigmaTag.textContent = "🆘 DICA • " + getCurrentEnigmaLabel();
  }
  if (ui.helpTeamName && ui.enigma2TeamName && ui.enigma2TeamName.value.trim() && !ui.helpTeamName.value.trim()) {
    ui.helpTeamName.value = ui.enigma2TeamName.value.trim();
  }

  ui.helpFormGroup.classList.remove("hidden");
  ui.helpPhotoPreview.classList.add("hidden");
  ui.btnSubmitHelp.classList.add("hidden");
  ui.btnSubmitHelp.disabled = false;
  ui.btnSubmitHelp.textContent = "📤 Enviar Foto e Pedir Dica";
  ui.helpWaitingBox.classList.add("hidden");
  ui.helpHintBox.classList.add("hidden");
  ui.helpFeedback.classList.add("hidden");
  ui.inputHelpPhoto.value = "";
  if (ui.inputHelpPhotoCamera) {
    ui.inputHelpPhotoCamera.value = "";
  }
}

function handleHelpRequestUpdate(row) {
  if (!row) {
    return;
  }

  if (row.status === "approved") {
    stopHelpWaitListeners();
    playSuccessSound();
    vibrateDevice([80, 50, 80, 50, 180]);
    ui.helpWaitingBox.classList.add("hidden");
    ui.helpFormGroup.classList.add("hidden");
    ui.helpFeedback.classList.add("hidden");
    ui.helpHintText.textContent =
      row.hint_text && row.hint_text.trim()
        ? row.hint_text.trim()
        : "Pose aprovada! Perguntem ao moderador.";
    ui.helpHintBox.classList.remove("hidden");
    ui.playerHelpModal.classList.remove("hidden");
    return;
  }

  if (row.status === "rejected") {
    stopHelpWaitListeners();
    playErrorSound();
    vibrateDevice([140, 60, 140]);
    resetPlayerHelpModal(true);
    ui.helpFeedback.textContent =
      "❌ O moderador rejeitou a pose! Caprichem mais e mandem outra foto igual à referência.";
    ui.helpFeedback.className = "feedback-banner error";
    ui.helpFeedback.classList.remove("hidden");
    ui.playerHelpModal.classList.remove("hidden");
  }
}

function listenForHelpApproval(helpId) {
  stopHelpWaitListeners();
  if (!supabaseClient || !helpId) {
    return;
  }

  async function checkHelpStatus() {
    const res = await supabaseClient
      .from(SUPABASE_CONFIG.helpTable)
      .select("id, status, hint_text")
      .eq("id", helpId)
      .single();

    if (!res.error && res.data) {
      handleHelpRequestUpdate(res.data);
    }
  }

  state.helpWaitChannel = supabaseClient
    .channel("help-req-" + helpId)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: SUPABASE_CONFIG.helpTable,
        filter: "id=eq." + helpId
      },
      function (payload) {
        if (payload.new) {
          handleHelpRequestUpdate(payload.new);
        }
      }
    )
    .subscribe();

  state.helpPollTimer = setInterval(checkHelpStatus, 3000);
}

async function submitHelpRequest() {
  if (state.helpSubmitting || !state.helpPhotoFile || !supabaseClient) {
    return;
  }

  state.helpSubmitting = true;
  ui.btnSubmitHelp.disabled = true;
  ui.btnSubmitHelp.textContent = "⏳ A enviar foto...";
  ui.helpFeedback.classList.add("hidden");

  try {
    const file = state.helpPhotoFile;
    const teamName = ui.helpTeamName
      ? ui.helpTeamName.value.trim() || "Equipa sem nome"
      : "Equipa";
    const extMatch = file.name.match(/\.([a-zA-Z0-9]+)$/);
    const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
    const filePath =
      Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;

    const uploadRes = await supabaseClient.storage
      .from(SUPABASE_CONFIG.helpBucket)
      .upload(filePath, file, {
        contentType: file.type || "image/jpeg",
        upsert: false
      });

    if (uploadRes.error) {
      throw uploadRes.error;
    }

    const publicUrlRes = supabaseClient.storage
      .from(SUPABASE_CONFIG.helpBucket)
      .getPublicUrl(filePath);

    const insertRes = await supabaseClient
      .from(SUPABASE_CONFIG.helpTable)
      .insert({
        enigma_label: getCurrentEnigmaLabel(),
        team_name: teamName,
        reference_image_url: state.helpRefUrl,
        photo_url: publicUrlRes.data.publicUrl,
        status: "pending"
      })
      .select("id")
      .single();

    if (insertRes.error) {
      throw insertRes.error;
    }

    state.helpRequestId = insertRes.data.id;
    state.helpSubmitting = false;

    ui.helpFormGroup.classList.add("hidden");
    ui.helpWaitingBox.classList.remove("hidden");
    listenForHelpApproval(state.helpRequestId);
  } catch (err) {
    state.helpSubmitting = false;
    ui.btnSubmitHelp.disabled = false;
    ui.btnSubmitHelp.textContent = "📤 Enviar Foto e Pedir Dica";
    playErrorSound();
    ui.helpFeedback.textContent =
      "❌ Erro ao enviar foto. Tenta novamente!";
    ui.helpFeedback.className = "feedback-banner error";
    ui.helpFeedback.classList.remove("hidden");
  }
}

function initPlayerHelpModal() {
  if (!ui.btnOpenHelpModal || !ui.playerHelpModal) {
    return;
  }

  ui.btnOpenHelpModal.addEventListener("click", function () {
    ensureAudioContext();
    if (!state.helpRequestId && ui.helpHintBox.classList.contains("hidden")) {
      resetPlayerHelpModal(false);
    }
    ui.playerHelpModal.classList.remove("hidden");
  });

  if (ui.btnCloseHelpModal) {
    ui.btnCloseHelpModal.addEventListener("click", function () {
      ui.playerHelpModal.classList.add("hidden");
    });
  }

  ui.playerHelpModal.addEventListener("click", function (event) {
    if (event.target === ui.playerHelpModal) {
      ui.playerHelpModal.classList.add("hidden");
    }
  });

  function handleHelpPhotoSelected(file) {
    if (!file) {
      return;
    }
    if (state.helpPhotoPreviewUrl) {
      URL.revokeObjectURL(state.helpPhotoPreviewUrl);
    }
    state.helpPhotoFile = file;
    state.helpPhotoPreviewUrl = URL.createObjectURL(file);
    ui.helpPhotoPreview.src = state.helpPhotoPreviewUrl;
    ui.helpPhotoPreview.classList.remove("hidden");
    ui.btnSubmitHelp.classList.remove("hidden");
    ui.helpFeedback.classList.add("hidden");
  }

  if (ui.btnCaptureHelpPhoto && ui.inputHelpPhotoCamera) {
    ui.btnCaptureHelpPhoto.addEventListener("click", function () {
      ui.inputHelpPhotoCamera.click();
    });
    ui.inputHelpPhotoCamera.addEventListener("change", function (event) {
      handleHelpPhotoSelected(event.target.files[0]);
    });
  }

  if (ui.btnPickHelpPhoto && ui.inputHelpPhoto) {
    ui.btnPickHelpPhoto.addEventListener("click", function () {
      ui.inputHelpPhoto.click();
    });

    ui.inputHelpPhoto.addEventListener("change", function (event) {
      handleHelpPhotoSelected(event.target.files[0]);
    });
  }

  if (ui.btnSubmitHelp) {
    ui.btnSubmitHelp.addEventListener("click", function () {
      submitHelpRequest();
    });
  }
}

async function loadModeratorHelpRequests() {
  if (!supabaseClient || !ui.modHelpList) {
    return;
  }

  const res = await supabaseClient
    .from(SUPABASE_CONFIG.helpTable)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);

  if (res.error) {
    return;
  }

  const rows = res.data || [];
  const pendingCount = rows.filter(function (r) {
    return r.status === "pending";
  }).length;

  if (ui.modHelpBadge) {
    ui.modHelpBadge.textContent = String(pendingCount);
  }

  if (rows.length === 0) {
    ui.modHelpList.innerHTML =
      '<p class="mod-empty-text">Ainda ninguém pediu ajuda.</p>';
    return;
  }

  ui.modHelpList.innerHTML = "";
  rows.forEach(function (row) {
    const card = document.createElement("div");
    card.className = "mod-video-card status-" + row.status;

    const top = document.createElement("div");
    top.className = "mod-video-top";

    const name = document.createElement("span");
    name.className = "mod-team-name";
    name.textContent = row.team_name + " • " + row.enigma_label;

    const rightGroup = document.createElement("div");
    rightGroup.className = "mod-video-header-right";

    const pill = document.createElement("span");
    pill.className = "mod-status-pill " + row.status;
    pill.textContent =
      row.status === "approved"
        ? "Aprovado"
        : row.status === "rejected"
        ? "Rejeitado"
        : "Pendente";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-mod-delete-video";
    delBtn.textContent = "🗑️";
    delBtn.addEventListener("click", async function () {
      await supabaseClient
        .from(SUPABASE_CONFIG.helpTable)
        .delete()
        .eq("id", row.id);
      loadModeratorHelpRequests();
    });

    rightGroup.appendChild(pill);
    rightGroup.appendChild(delBtn);
    top.appendChild(name);
    top.appendChild(rightGroup);

    const compare = document.createElement("div");
    compare.className = "help-compare-grid";

    const colRef = document.createElement("div");
    colRef.className = "help-compare-col";
    colRef.innerHTML = '<span class="help-compare-label">Referência</span>';
    const refImg = document.createElement("img");
    refImg.className = "help-compare-img";
    refImg.src = row.reference_image_url;
    refImg.alt = "Referência";
    colRef.appendChild(refImg);

    const colPhoto = document.createElement("div");
    colPhoto.className = "help-compare-col";
    colPhoto.innerHTML = '<span class="help-compare-label">Foto deles</span>';
    const userImg = document.createElement("img");
    userImg.className = "help-compare-img";
    userImg.src = row.photo_url;
    userImg.alt = "Foto da equipa";
    colPhoto.appendChild(userImg);

    compare.appendChild(colRef);
    compare.appendChild(colPhoto);

    const hintInput = document.createElement("input");
    hintInput.type = "text";
    hintInput.className = "text-answer-input";
    hintInput.placeholder = "Escreve a dica para eles...";
    hintInput.value = row.hint_text || "";

    const btnRow = document.createElement("div");
    btnRow.className = "mini-editor-actions";

    const approveBtn = document.createElement("button");
    approveBtn.type = "button";
    approveBtn.className = "btn-mod-approve";
    approveBtn.textContent = "✅ Aprovar e Dar Dica";
    approveBtn.addEventListener("click", async function () {
      await supabaseClient
        .from(SUPABASE_CONFIG.helpTable)
        .update({
          status: "approved",
          hint_text: hintInput.value.trim()
        })
        .eq("id", row.id);
      loadModeratorHelpRequests();
    });

    const rejectBtn = document.createElement("button");
    rejectBtn.type = "button";
    rejectBtn.className = "btn-mod-reject";
    rejectBtn.textContent = "❌ Rejeitar Pose";
    rejectBtn.addEventListener("click", async function () {
      await supabaseClient
        .from(SUPABASE_CONFIG.helpTable)
        .update({ status: "rejected" })
        .eq("id", row.id);
      loadModeratorHelpRequests();
    });

    btnRow.appendChild(approveBtn);
    btnRow.appendChild(rejectBtn);

    card.appendChild(top);
    card.appendChild(compare);
    card.appendChild(hintInput);
    card.appendChild(btnRow);
    ui.modHelpList.appendChild(card);
  });
}

function initModeratorHelpInbox() {
  if (!ui.btnToggleHelpPanel || !ui.modHelpPanel) {
    return;
  }

  ui.btnToggleHelpPanel.addEventListener("click", function () {
    const isHidden = ui.modHelpPanel.classList.toggle("hidden");
    if (!isHidden) {
      loadModeratorHelpRequests();
    }
  });

  if (ui.btnRefreshModHelp) {
    ui.btnRefreshModHelp.addEventListener("click", function () {
      loadModeratorHelpRequests();
    });
  }

  if (!supabaseClient) {
    return;
  }

  loadModeratorHelpRequests();

  try {
    state.modHelpChannel = supabaseClient
      .channel("mod-help-inbox")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: SUPABASE_CONFIG.helpTable
        },
        function () {
          loadModeratorHelpRequests();
        }
      )
      .subscribe();
  } catch (err) {}

  setInterval(function () {
    loadModeratorHelpRequests();
  }, 5000);
}

/* =========================================================
   TIMELINE DE PROGRESSO DAS EQUIPAS (SUPABASE)
   ========================================================= */
const TIMELINE_STAGES = [
  { key: "enigma1", step: 1, label: "1. Enigma #01 — Giroscópio" },
  { key: "clue1", step: 2, label: "1B. Pista #01 — Link Moovit" },
  { key: "enigma2", step: 3, label: "2. Desafio #02 — Vídeo do Shot" },
  { key: "clue2", step: 4, label: "2B. Pista #02 — Áudio em Russo" },
  { key: "enigma3", step: 5, label: "3. Enigma #03 — Scanner QR Code" },
  { key: "clue3", step: 6, label: "3B. Pista #03 — Spot da Bola" },
  { key: "enigma4", step: 7, label: "4. Enigma #04 — Mensagem + Almofariz" },
  { key: "enigma5", step: 9, label: "5. Enigma #05 — Pica-Pau Amarelo" }
];

async function syncTeamProgress(screenKey) {
  if (!supabaseClient || isModeratorHost() || !state.teamId || !state.teamName) {
    return;
  }

  const meta = STAGE_META[screenKey] || STAGE_META.enigma1;
  try {
    await supabaseClient.from(SUPABASE_CONFIG.teamProgressTable).upsert({
      id: state.teamId,
      team_name: state.teamName,
      current_screen: screenKey,
      stage_label: meta.label,
      stage_step: meta.step,
      updated_at: new Date().toISOString()
    });
  } catch (err) {}
}

async function loadModeratorTimeline() {
  if (!supabaseClient || !ui.modTimelineList) {
    return;
  }

  const res = await supabaseClient
    .from(SUPABASE_CONFIG.teamProgressTable)
    .select("*")
    .order("stage_step", { ascending: false })
    .order("updated_at", { ascending: false })
    .limit(30);

  if (res.error) {
    return;
  }

  const rows = res.data || [];
  if (ui.modTeamsBadge) {
    ui.modTeamsBadge.textContent = String(rows.length);
  }

  if (rows.length === 0) {
    ui.modTimelineList.innerHTML =
      '<p class="mod-empty-text">Ainda nenhuma equipa começou.</p>';
    return;
  }

  ui.modTimelineList.innerHTML = "";
  rows.forEach(function (row) {
    const card = document.createElement("div");
    card.className = "mod-video-card status-pending";

    const top = document.createElement("div");
    top.className = "mod-video-top";

    const name = document.createElement("span");
    name.className = "mod-team-name";
    name.textContent = "🏷️ " + row.team_name;

    const rightGroup = document.createElement("div");
    rightGroup.className = "mod-video-header-right";

    const timeStr = new Date(row.updated_at).toLocaleTimeString("pt-PT", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const pill = document.createElement("span");
    pill.className = "mod-status-pill approved";
    pill.textContent = timeStr;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-mod-delete-video";
    delBtn.textContent = "🗑️";
    delBtn.addEventListener("click", async function () {
      await supabaseClient
        .from(SUPABASE_CONFIG.teamProgressTable)
        .delete()
        .eq("id", row.id);
      loadModeratorTimeline();
    });

    rightGroup.appendChild(pill);
    rightGroup.appendChild(delBtn);
    top.appendChild(name);
    top.appendChild(rightGroup);

    const metaRow = document.createElement("div");
    metaRow.className = "timeline-meta-row";
    metaRow.textContent = row.stage_label || "Enigma #01";

    const meta = STAGE_META[row.current_screen] || { step: row.stage_step || 1, enigmaNum: 1 };
    const track = document.createElement("div");
    track.className = "timeline-track";

    for (let n = 1; n <= 5; n++) {
      const node = document.createElement("span");
      node.className = "timeline-node";
      node.textContent = String(n);

      if (n < meta.enigmaNum) {
        node.classList.add("is-done");
      } else if (n === meta.enigmaNum) {
        node.classList.add("is-current");
      }

      track.appendChild(node);
    }

    card.appendChild(top);
    card.appendChild(metaRow);
    card.appendChild(track);

    const isExpanded =
      state.timelineExpandAll || Boolean(state.expandedTeamIds[row.id]);

    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.className = "btn-expand-team";
    expandBtn.textContent = isExpanded
      ? "🔼 Esconder etapas"
      : "🔽 Ver etapas / página atual";
    expandBtn.addEventListener("click", function () {
      if (state.timelineExpandAll) {
        state.timelineExpandAll = false;
        if (ui.btnExpandAllTimeline) {
          ui.btnExpandAllTimeline.textContent = "🔎 Expandir";
        }
        state.expandedTeamIds = {};
      } else {
        state.expandedTeamIds[row.id] = !state.expandedTeamIds[row.id];
      }
      loadModeratorTimeline();
    });
    card.appendChild(expandBtn);

    if (isExpanded) {
      const stagesList = document.createElement("div");
      stagesList.className = "timeline-stages-list";
      const currentStep = typeof row.stage_step === "number" ? row.stage_step : meta.step;

      TIMELINE_STAGES.forEach(function (st) {
        const stRow = document.createElement("div");
        stRow.className = "timeline-stage-row";

        const isCurrent =
          row.current_screen === st.key || currentStep === st.step;
        const isDone = currentStep > st.step;

        const icon = isDone ? "✅ " : isCurrent ? "📍 " : "○ ";
        const textSpan = document.createElement("span");
        textSpan.textContent = icon + st.label;
        stRow.appendChild(textSpan);

        if (isDone) {
          stRow.classList.add("is-done");
        } else if (isCurrent) {
          stRow.classList.add("is-current");
          const herePill = document.createElement("span");
          herePill.className = "timeline-here-pill";
          herePill.textContent = "ESTÃO AQUI";
          stRow.appendChild(herePill);
        }

        stagesList.appendChild(stRow);
      });

      card.appendChild(stagesList);
    }

    ui.modTimelineList.appendChild(card);
  });
}

function initModeratorTimeline() {
  if (!ui.btnToggleTimelinePanel || !ui.modTimelinePanel) {
    return;
  }

  ui.btnToggleTimelinePanel.addEventListener("click", function () {
    const isHidden = ui.modTimelinePanel.classList.toggle("hidden");
    if (!isHidden) {
      loadModeratorTimeline();
    }
  });

  if (ui.btnExpandAllTimeline) {
    ui.btnExpandAllTimeline.addEventListener("click", function () {
      state.timelineExpandAll = !state.timelineExpandAll;
      ui.btnExpandAllTimeline.textContent = state.timelineExpandAll
        ? "🔼 Recolher"
        : "🔎 Expandir";
      loadModeratorTimeline();
    });
  }

  if (ui.btnRefreshModTimeline) {
    ui.btnRefreshModTimeline.addEventListener("click", function () {
      loadModeratorTimeline();
    });
  }

  if (!supabaseClient) {
    return;
  }

  loadModeratorTimeline();

  try {
    state.modTimelineChannel = supabaseClient
      .channel("mod-team-timeline")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: SUPABASE_CONFIG.teamProgressTable
        },
        function () {
          loadModeratorTimeline();
        }
      )
      .subscribe();
  } catch (err) {}

  setInterval(function () {
    loadModeratorTimeline();
  }, 4000);
}

initModeratorMode();
initPlayerHelpModal();
restoreProgress();
initCardUtensils();
initSnowfall();
