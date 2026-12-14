export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  opportunity: string;
  approach: string;
  features: string[];
  visual: "insightflow" | "clipforge" | "autoops" | "pulsetrack";
};

export const projects: Project[] = [
  {
    slug: "insightflow",
    number: "01",
    name: "InsightFlow",
    category: "Data analysis · AI-assisted insights",
    description:
      "A clearer way to read the numbers behind a small business.",
    overview:
      "InsightFlow is a concept for an AI-assisted sales and performance dashboard. It imagines raw business data becoming an easier starting point for understanding what is happening and what to look at next.",
    opportunity:
      "Sales and performance information can be difficult to act on when it is scattered across reports or presented without context. Small businesses need a more approachable view of the signals in their data.",
    approach:
      "Bring key indicators and trends into one considered dashboard, then pair quantitative analysis with plain-language summaries and forecasts. The goal is to support informed decisions, not replace them.",
    features: [
      "At-a-glance sales and performance indicators",
      "Forecasts that make trends easier to explore",
      "AI-assisted summaries to help frame the data",
    ],
    visual: "insightflow",
  },
  {
    slug: "clipforge",
    number: "02",
    name: "ClipForge",
    category: "Video editing · AI-assisted workflows",
    description:
      "Long-form video, reimagined as a set of shareable moments.",
    overview:
      "ClipForge is a concept for a video workflow that turns long-form content into short, captioned clips prepared for social platforms.",
    opportunity:
      "Finding strong moments, editing them into short pieces, and preparing each for publication can make repurposing a time-consuming process for creators.",
    approach:
      "Explore a more direct path from one longer video to a collection of focused short clips, with captions and platform-aware framing as part of the workflow.",
    features: [
      "A workflow for identifying short-form moments",
      "Captioned clip concepts from longer videos",
      "Formats considered for Instagram, TikTok, and YouTube Shorts",
    ],
    visual: "clipforge",
  },
  {
    slug: "autoops",
    number: "03",
    name: "AutoOps",
    category: "AI automation · Workflow design",
    description:
      "Everyday business processes, connected with less busywork.",
    overview:
      "AutoOps is a concept for a low-code automation suite that connects familiar tools—Google Sheets, email, and messaging apps—to help handle repetitive tasks.",
    opportunity:
      "Routine work often crosses spreadsheets, inboxes, and conversations. Repeating the same hand-offs manually creates friction and takes attention away from more valuable work.",
    approach:
      "Map a process from trigger to outcome, connect the tools already in use, and make repetitive steps easier to coordinate. Automation should make a workflow clearer, not harder to understand.",
    features: [
      "Connected steps across spreadsheets and email",
      "Messaging app hand-offs within a workflow",
      "Low-code process concepts for common repetitive tasks",
    ],
    visual: "autoops",
  },
  {
    slug: "pulsetrack",
    number: "04",
    name: "PulseTrack",
    category: "Quantitative analysis · Performance tracking",
    description:
      "A more useful read on what is moving the needle.",
    overview:
      "PulseTrack is a concept for a data analysis system that tracks and visualizes key performance metrics for content creators and small brands.",
    opportunity:
      "Numbers alone do not always reveal what is working. Creators and small brands need a considered way to follow performance over time and spot meaningful patterns.",
    approach:
      "Bring selected metrics together in clear visualizations that make change easier to follow and give performance data more context.",
    features: [
      "A focused view of selected performance metrics",
      "Visualizations designed to surface changes over time",
      "An analysis lens for creators and small brands",
    ],
    visual: "pulsetrack",
  },
];
