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
  title: 'Raleigh and Aboud,',
  em: 'at home in both.',

  intro: [
    {
      text: "I'm Ferras — a Palestinian American software engineer at Bandwidth, and a photographer whenever I can get away with it.",
    },
    {
      text: 'Born and raised in Raleigh, North Carolina. My family is from Aboud, a village in Palestine.',
    },
  ] as Block[],

  // "Off the clock" — the things that make you, you.
  things: [
    { label: 'At the table', text: 'A dish from home you love — e.g. maqluba, musakhan, mansaf.', draft: true },
    { label: 'On repeat', text: 'Music you keep coming back to.', draft: true },
    { label: 'Reading', text: "A book or writer that changed how you see things.", draft: true },
    { label: 'Places', text: 'Grand Teton, and wherever the light is good next.' },
    { label: 'Ritual', text: 'Something you do every week — coffee, a pickup game, a walk with the camera.', draft: true },
  ] as (Block & { label: string })[],
};
