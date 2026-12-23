/**
 * Site constants sourced from PORTFOLIO_PLAN.md.
 * Do not invent metrics or content beyond that file.
 */

export const site = {
  name: "Pulkit Sharma",
  role: "Senior Android Application Developer (6+ yrs)",
  email: "pulkit.sharma88548@gmail.com",
  phone: "+91-7014586715",
  github: "https://github.com/pulkit0212",
  linkedin: "https://www.linkedin.com/in/pulkit-sharma-137861126",
  locationPreference: "Gurgaon, Noida, Bengaluru, Pune & Mumbai",
  resumePath: "mailto:pulkit.sharma88548@gmail.com?subject=Resume%20request",
  ogImagePath: "/og-image.png",
  title: "Pulkit Sharma — Senior Android Developer",
  description:
    "Senior Android Developer (6+ yrs) specializing in Kotlin, Jetpack Compose, MVVM/Clean Architecture, and shipping production apps across Fintech, E-commerce, and Healthcare. Open to Gurgaon, Noida, Bengaluru, Pune and Mumbai.",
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
  eyebrow: "Senior Android Engineer · 6+ Years · Available for immediate joining",
  headline:
    "I build Android apps that go from zero to production — and stay there.",
  support:
    "12+ apps shipped from scratch across Fintech, E-commerce & Healthcare. Team Lead at Ginesys One — owning Android for a nationwide retail POS platform, mentoring engineers, and shipping with Kotlin, Jetpack Compose, and MVVM / Clean Architecture that holds up in production.",
} as const;
