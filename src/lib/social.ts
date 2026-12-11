export type SocialNetwork = "facebook" | "x" | "instagram" | "youtube";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
  ariaLabel: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    network: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/consermucaoficial.estadocarabobovenezuela",
    ariaLabel: "Seguir en Facebook",
  },
  {
    network: "x",
    label: "X",
    href: "https://twitter.com/consermucacmc",
    ariaLabel: "Seguir en X",
  },
  {
    network: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/consermucacmc/",
    ariaLabel: "Seguir en Instagram",
  },
  {
    network: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCS7shShELPNUtK3ena7mkZQ",
    ariaLabel: "Seguir en YouTube",
  },
];
