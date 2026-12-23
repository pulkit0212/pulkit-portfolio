/**
 * Experience data from PORTFOLIO_PLAN.md — do not invent bullets.
 */

export type ExperienceRole = {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: ExperienceRole[] = [
  {
    id: "ginesys",
    title: "SDE-II",
    company: "Ginesys One",
    location: "Gurgaon",
    period: "May 2024–Present",
    highlights: [
      "Owns Android dev lifecycle for POS product line (retail ERP)",
      "Developed Android inventory modules using MVVM, Kotlin, Room and offline workflows",
      "Team Lead for Android — mentors 2 juniors",
      "Introduced Kotlin incrementally while maintaining legacy Java modules",
      "Shipped to Play Store w/ tablet + landscape support",
      "Implemented CI/CD for automated builds and unit tests",
    ],
  },
  {
    id: "appentus",
    title: "Senior Android Developer",
    company: "Appentus Technologies",
    location: "Jaipur",
    period: "Aug 2021–Apr 2024",
    highlights: [
      "Built 12+ apps across E-commerce, Fintech, Healthcare; Android and Flutter",
      "Migrated legacy Java apps to Kotlin, modular architecture",
      "Led small dev teams, mentored on clean code + testing",
    ],
  },
  {
    id: "kamakhya",
    title: "Android Developer",
    company: "Kamakhya IT Solutions",
    location: "Jaipur",
    period: "Jan 2020–Apr 2021",
    highlights: [
      "Wireframes → functional prototypes",
      "Room DB, SQLite, custom local caching",
    ],
  },
];
