import type { Fact, SideProjectsText } from "../types";

export const facts: Fact[] = [
  { value: "100% vibecoded", label: "Built with AI coding agents, for fun" },
  { value: "10 mottos", label: "One CV, ten silly ways to tell it" },
  {
    value: "The serious one",
    label: "My actual CV, no jokes",
    link: { label: "cekask.in", url: "https://cekask.in" },
  },
];

/** Things vibecoded for fun. The mottos list them where a price would go. */
export const projects: SideProjectsText = {
  items: [
    {
      title: "The office",
      text: "A walkable 3D office in the browser, built with three.js. Easter eggs included.",
      tag: "playable",
    },
    {
      title: "Whack-a-Vasili",
      text: "20 seconds, tap my face as often as you can. With a paywall and a fake ad.",
      tag: "free*",
    },
    {
      title: "Ten mottos",
      text: "The same facts as a receipt, a tabloid, a wanted poster, a chatbot and more.",
      tag: "10×",
    },
    {
      title: "DIY with AI",
      text: "Dead-simple guides that get your own AI to do real tasks, like building a website.",
      tag: "free",
    },
  ],
};
