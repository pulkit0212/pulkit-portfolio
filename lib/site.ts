/**
 * Site constants sourced from PORTFOLIO_PLAN.md.
 * Do not invent metrics or content beyond that file.
 */

export const site = {
  name: "Pulkit Sharma",
  role: "Senior Android Application Developer (5+ yrs)",
  email: "pulkit.sharma88548@gmail.com",
  phone: "+91-7014586715",
  github: "https://github.com/pulkit0212",
  linkedin: "https://www.linkedin.com/in/pulkit-sharma-137861126",
  locationPreference: "Gurgaon & Pune",
  resumePath: "/resume.pdf",
  ogImagePath: "/og-image.png",
  title: "Pulkit Sharma — Senior Android Developer",
  description:
    "Senior Android Developer (5+ yrs) specializing in Kotlin, Jetpack Compose, MVVM/Clean Architecture, and shipping production apps across Fintech, E-commerce, and Healthcare. Open to Gurgaon & Pune.",
  keywords: [
    "Pulkit Sharma",
    "Senior Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "Android Engineer",
    "Gurgaon",
    "Pune",
  ],
} as const;

export const navLinks = [
  { href: "/#experience", label: "Experience" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Senior Android Engineer · 5+ Years · SDE-II",
  headline:
    "I build Android apps that go from zero to production — and stay there.",
  support:
    "12+ apps shipped from scratch across Fintech, E-commerce & Healthcare. Promoted to Team Lead within 3 months at Ginesys One — owning Android for a nationwide retail POS platform, mentoring juniors, and shipping Kotlin + Jetpack Compose with MVVM / Clean Architecture that holds up in production.",
} as const;
