export type CutoutColor = "tomato" | "mustard" | "sage" | "periwinkle" | "bubblegum";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  color: CutoutColor;
  blurb: string;
  role: string;
  problem: string;
  approach: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "pocket-garden",
    title: "Pocket Garden",
    kind: "Plant care app",
    year: "2026",
    color: "sage",
    blurb: "A plant app that nags you gently, like a friend who waters things.",
    role: "Lead product designer",
    problem:
      "Plant apps felt like spreadsheets with guilt attached. People downloaded them, got scolded by a wilting fern, and left.",
    approach: [
      "Replaced schedules with a single daily card: one plant, one small thing to do.",
      "Drew every plant as a little character whose posture shows how it's doing.",
      "Tested paper prototypes on real windowsills before drawing a single screen.",
    ],
    outcome: "People kept coming back after the first month, and far fewer ferns were harmed.",
  },
  {
    slug: "loop",
    title: "Loop",
    kind: "A kinder calendar",
    year: "2025",
    color: "periwinkle",
    blurb: "A calendar that shows your week as a shape, not a wall of boxes.",
    role: "Product designer",
    problem:
      "Calendars are great at showing what's booked and terrible at showing how a week will feel.",
    approach: [
      "Turned each day into a ring that fills up, so busy days look busy at a glance.",
      "Made empty time a thing you can hold on to, drag around and protect.",
      "Built the rings as a physical cardboard model first to find the right sizes.",
    ],
    outcome: "Teams started planning their quiet time first, which was the whole point.",
  },
  {
    slug: "tin-can",
    title: "Tin Can",
    kind: "Voice notes for families",
    year: "2025",
    color: "tomato",
    blurb: "Voice messages for grandparents, with one big squishy button.",
    role: "Design & research",
    problem:
      "Family group chats move too fast for the people who most want to be in them.",
    approach: [
      "One button, press and talk. Everything else got taken out.",
      "Messages arrive as little tins you tap open, in the order they were sent.",
      "Spent afternoons in living rooms watching where thumbs actually landed.",
    ],
    outcome: "Grandparents sent the first message themselves, usually within a minute.",
  },
  {
    slug: "field-kit",
    title: "Field Kit",
    kind: "Design system",
    year: "2024",
    color: "mustard",
    blurb: "A design system that feels like a well-loved box of stamps.",
    role: "Systems designer",
    problem:
      "Four product teams, four slightly different buttons, and nobody sure which one was right.",
    approach: [
      "Started from the things people touch most: buttons, fields, toggles.",
      "Gave every piece a weight and a press, so the whole kit feels related.",
      "Wrote the guidance as short postcards rather than long documents.",
    ],
    outcome: "New screens started looking like family without anyone policing them.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
