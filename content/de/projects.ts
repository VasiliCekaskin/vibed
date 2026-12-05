import type { Fact, SideProjectsText } from "../types";

export const facts: Fact[] = [
  { value: "100 % vibecoded", label: "Mit KI-Coding-Agenten gebaut, aus Spaß" },
  { value: "10 Mottos", label: "Ein Lebenslauf, zehn alberne Arten, ihn zu erzählen" },
  {
    value: "Die seriöse Seite",
    label: "Mein echter Lebenslauf, ohne Witze",
    link: { label: "cekask.in", url: "https://cekask.in" },
  },
];

/** Aus Spaß vibecodete Dinge. Die Mottos zeigen sie dort, wo sonst ein Preis stünde. */
export const projects: SideProjectsText = {
  items: [
    {
      title: "Das Büro",
      text: "Ein begehbares 3D-Büro im Browser, gebaut mit three.js. Inklusive Easter Eggs.",
      tag: "spielbar",
    },
    {
      title: "Whack-a-Vasili",
      text: "20 Sekunden, tippen Sie so oft wie möglich auf mein Gesicht. Mit Paywall und Fake-Werbung.",
      tag: "gratis*",
    },
    {
      title: "Zehn Mottos",
      text: "Dieselben Fakten als Kassenbon, Boulevardblatt, Steckbrief, Chatbot und mehr.",
      tag: "10×",
    },
    {
      title: "DIY with AI",
      text: "Kinderleichte Anleitungen, mit denen Ihre eigene KI echte Aufgaben erledigt, zum Beispiel eine Website.",
      tag: "gratis",
    },
  ],
};
