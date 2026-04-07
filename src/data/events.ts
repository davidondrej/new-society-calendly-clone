export interface EventType {
  slug: string;
  title: string;
  duration: number;
  description: string;
  color: string;
}

export const eventTypes: EventType[] = [
  {
    slug: "quick-chat",
    title: "Quick Chat",
    duration: 15,
    description: "A brief intro call to see if we're a good fit.",
    color: "#8b5cf6",
  },
  {
    slug: "strategy-session",
    title: "Strategy Session",
    duration: 30,
    description: "Deep dive into your goals and how we can help you achieve them.",
    color: "#06b6d4",
  },
  {
    slug: "consultation",
    title: "Full Consultation",
    duration: 60,
    description: "Comprehensive review with actionable next steps and a roadmap.",
    color: "#ec4899",
  },
];

export function getEvent(slug: string): EventType | undefined {
  return eventTypes.find((e) => e.slug === slug);
}
