// Content for /about.
//
// Anything marked `draft: true` is a prompt for you to rewrite in your own words.
// Drafts show on `npm run dev` with a dashed "draft" outline, and are left out of
// production builds — so nothing half-written ever ships. Delete `draft: true` once
// a block says what you want it to say.

export interface Block {
  text: string;
  draft?: boolean;
}

export const about = {
  title: 'Raleigh and Palestine,',
  em: 'at home in both.',

  intro: [
    {
      text: "I'm Ferras Dahnoun — a Palestinian American software engineer at Bandwidth, and a photographer whenever I can get away with it.",
    },
    {
      text: 'Born and raised in Raleigh, North Carolina. My family is from Aboud, a village in Palestine.',
    },
  ] as Block[],

};
