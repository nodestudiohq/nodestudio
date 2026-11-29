import { CONTACT } from "./constants";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: "Hello NodeStudio, I would like to discuss a software development project.",
  service: (service: string) =>
    `Hello NodeStudio, I am interested in ${service}. I would like to discuss a project.`,
  project: (project: string) =>
    `Hello NodeStudio, I saw the ${project} project and would like to discuss something similar.`,
} as const;

export const mailtoUrl = `mailto:${CONTACT.email}`;
