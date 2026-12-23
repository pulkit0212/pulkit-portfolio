/**
 * Case studies from PORTFOLIO_PLAN.md.
 */

export type CaseStudy = {
  id: string;
  title: string;
  stack: string[];
  context: string;
  role: string | null;
  keyDecisions: string[] | null;
  challenge: string | null;
  impact: string | null;
  /** Screenshot paths under /public — empty = no media block */
  mediaPaths: string[];
  playStoreUrl: string | null;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "artivaa",
    title: "Artivaa AI",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Retrofit", "Whisper", "Gemini"],
    context:
      "Independent AI-assisted meeting intelligence project: meeting workspace, transcription, summaries and action items.",
    role: "Designed and developed the independent project with AI assistance, including its Compose Android client and supporting web/backend workflows.",
    keyDecisions: [
      "Chose Compose with a state-driven UI → ViewModel → Repository/API flow to separate rendering from business logic and make loading, success and error states explicit.",
      "Used Whisper for transcription and Gemini for meeting summaries and action items.",
    ],
    challenge:
      "Integrating the AI meeting workflow — bot joins/initiates meetings, captures conversation, generates transcript — required managing async state across mobile app, backend, and AI system simultaneously (loading/error/success states, lifecycle-aware coroutine work).",
    impact:
      "Demonstrates end-to-end product design, practical AI integration and asynchronous mobile, backend and AI workflows. Independent project; no user or performance metrics claimed.",
    mediaPaths: [
      "/projects/artivaa.png",
      "/projects/artivaa-2.png",
      "/projects/artivaa-3.png",
      "/projects/artivaa-5.png",
      "/projects/artivaa-6.png",
      "/projects/artivaa-7.png",
      "/projects/artivaa-8.png",
    ],
    playStoreUrl: null,
  },
  {
    id: "warehouse",
    title: "Zwing POS — Warehouse & Inventory",
    stack: ["Kotlin", "MVVM", "Room", "Retrofit", "Hilt"],
    context: "GRN, stock transfer/adjustment, real-time inventory.",
    role: "Modernized an existing Java production codebase — new modules, architecture improvements, incremental migration (not a rewrite)",
    keyDecisions: [
      "Introduced Kotlin for new modules, Coroutines for async ops, and Room for local persistence — while keeping the existing Java codebase stable and shippable throughout.",
    ],
    challenge:
      "Built a scanning module that stays fast and responsive under continuous, repeated barcode scans — handling correct product ID, local data writes, and UI responsiveness without blocking the user. Did this while introducing modern patterns into legacy code without destabilizing existing functionality.",
    impact:
      "Modernized a live production application without downtime — introduced Kotlin, Coroutines, and Room into an active Java codebase while shipping new modules used in real warehouse operations.",
    mediaPaths: [
      "/projects/warehouse.png",
      "/projects/warehouse-2.png",
      "/projects/warehouse-3.png",
      "/projects/warehouse-4.png",
      "/projects/warehouse-5.png",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=in.roxfort.app.zwing.vendor",
  },
  {
    id: "hoofzy",
    title: "Hoofzy",
    stack: ["Kotlin", "Firebase", "Google APIs"],
    context: "Pet training app — clicker/whistle tools, social feed.",
    role: "Built from scratch — screens, APIs, app flows, end-to-end delivery",
    keyDecisions: [
      "Established a clean UI → ViewModel → Repository → API architecture from day one rather than putting business logic in UI components, since I was setting technical direction with no existing codebase to follow.",
    ],
    challenge:
      "Diagnosing whether bugs were architectural or implementation-level, and solving each in a way that stayed maintainable as features were added — while shipping to a fixed timeline.",
    impact:
      "Delivered a full consumer app from scratch to production within project timeline, covering training tools, social feed, and API-driven content — shipped as a complete owner-built product.",
    mediaPaths: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=app.hoofzy",
  },
  {
    id: "teesas",
    title: "Teesas Education",
    stack: ["Android", "Offline learning"],
    context: "Education platform with video lessons, practice tests and quizzes.",
    role: "Contributed to offline-learning workflows at Appentus Technologies, including downloadable lessons and practice content.",
    keyDecisions: ["Designed learning flows to support access to downloaded content when connectivity was unavailable."],
    challenge: "Maintaining access to learning materials across intermittent connectivity and keeping offline learning flows usable.",
    impact: "Supported learning access beyond always-online conditions through downloadable content.",
    mediaPaths: [],
    playStoreUrl: "https://play.google.com/store/apps/details?id=app.teesas",
  },
  {
    id: "ph7",
    title: "PH7",
    stack: ["Kotlin", "Agora Video SDK", "Stripe", "Firebase"],
    context: "Telemedicine — live video consults + pharmacy delivery.",
    role: "Feature development, API integration, Agora real-time calling integration",
    keyDecisions: [
      "Integrated Agora for audio/video calling instead of building a communication layer from scratch — isolated call lifecycle (join/leave, connection state, permissions) from the rest of the app so it could be managed independently.",
    ],
    challenge:
      "Handling real-time call states (connecting, connected, disconnected, permission failures, network drops, lifecycle changes) reliably — problems that don't show up in typical API-driven apps. Also drove performance improvements across the app.",
    impact:
      "Integrated real-time video calling (Agora) as a core part of a telemedicine flow connecting patients and doctors — handled full call lifecycle and reliability across network conditions.",
    mediaPaths: [
      "/projects/ph7.png",
      "/projects/ph7-2.png",
      "/projects/ph7-3.png",
      "/projects/ph7-4.png",
      "/projects/ph7-5.png",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=app.ph7",
  },
];
