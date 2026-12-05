import type { Profile } from "./types";

/**
 * Personal facts that don't change between languages. Translatable text
 * lives in `content/en` and `content/de`.
 *
 * A `null` URL hides that link everywhere on the site.
 */

/** The serious site: CV, Impressum and Datenschutz (they cover this site too). */
export const CV_URL = "https://cekask.in";

/** DIY with AI: the step-by-step AI guides on another subdomain. */
export const DIY_URL = "https://diywithai.cekask.in";

export const profile: Profile = {
  name: "Vasili Cekaskin",
  url: "https://vibed.cekask.in",

  portrait: { src: "/vasili-portrait.png", width: 800, height: 800 },

  openToWork: true,

  // Placeholder cartoons. Swap in your own pictures later.
  faces: {
    grin: "/faces/grin.svg",
    wink: "/faces/wink.svg",
    shock: "/faces/shock.svg",
  },

  // Your recorded ad for the game, e.g. { src: "/ad.mp4", poster: "/ad.jpg" }.
  // While null, the game shows a built-in animated fake commercial.
  adVideo: null,

  email: "vasili@cekask.in",

  social: {
    github: {
      label: "GitHub",
      url: "https://github.com/VasiliCekaskin",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/vasili-cekaskin-58350a221/",
    },
  },
};
