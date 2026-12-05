import type { Content } from "../types";
import { contact } from "./contact";
import { facts, projects } from "./projects";
import { fun } from "./fun";
import { mottos } from "./mottos";
import { site } from "./site";
import { ui } from "./ui";

export const content: Content = { site, facts, fun, projects, contact, ui, mottos };
