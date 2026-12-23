/**
 * Skills from PORTFOLIO_PLAN.md — grouped, not a flat tag cloud.
 */

export const skillGroups = [
  {
    id: "core",
    title: "Core",
    items: [
      "Kotlin",
      "Java",
      "Jetpack Compose",
      "MVVM",
      "Clean Architecture",
      "Multi-Module",
      "Flutter / Dart",
    ],
  },
  {
    id: "systems",
    title: "Systems",
    items: [
      "Coroutines",
      "Flow",
      "Offline-first architecture",
      "Unit testing",
      "RxJava",
      "Room",
      "Retrofit",
      "Hilt",
      "CI/CD",
      "Firebase",
    ],
  },
  {
    id: "payments",
    title: "Payments / Integrations",
    items: [
      "Razorpay",
      "Stripe",
      "PayPal",
      "PineLabs",
      "Mswipe",
      "Agora SDK",
    ],
  },
  {
    id: "leadership",
    title: "Leadership",
    items: ["Team Lead", "Mentorship", "Agile/Scrum", "Code Reviews"],
  },
  {
    id: "modern-workflow",
    title: "Modern Workflow",
    items: [
      "AI-assisted development (Claude, Cursor, Copilot)",
      "Code Review Automation",
      "Rapid Prototyping",
    ],
  },
] as const;
