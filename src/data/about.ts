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
  title: 'From two places,',
  em: 'at home in both.',

  intro: [
    {
      text: "I'm Ferras — a Palestinian American software engineer at Bandwidth, and a photographer whenever I can get away with it.",
    },
    {
      text: 'Where my family is from — the city or village, and what growing up between two cultures taught you.',
      draft: true,
    },
    {
      text: "How that shapes the way you build software and the way you take photos — the 'unique perspective' your friend noticed.",
      draft: true,
    },
  ] as Block[],

  // Shown beside the interactive keffiyeh.
  keffiyeh: {
    lede: 'The keffiyeh is the most recognisable symbol of Palestine. Its weave is usually read as three things — tap a band to see which.',
    parts: [
      {
        key: 'olive',
        name: 'Olive leaves',
        meaning:
          'The olive tree: rootedness, resilience and the autumn harvest that families still gather for. Some trees in Palestine are over a thousand years old.',
      },
      {
        key: 'net',
        name: 'Fishnet',
        meaning:
          'The bond between Palestinian fishermen and the Mediterranean — and, for many, between Palestinians themselves.',
      },
      {
        key: 'lines',
        name: 'Bold lines',
        meaning: 'The historic trade routes that ran through Palestine, connecting it to the rest of the region.',
      },
    ],
    note: { text: 'What the keffiyeh means to you, or who in your family wore one.', draft: true } as Block,
  },

  tatreez: {
    lede: 'Tatreez is Palestinian cross-stitch embroidery, handed down mostly from mother to daughter. Each village had its own motifs and colours, so a thobe (dress) could tell you where its wearer was from.',
    try: 'Stitch your own. Every stitch is mirrored eight ways, the way traditional motifs are built.',
  },

  // "Off the clock" — the things that make you, you.
  things: [
    { label: 'At the table', text: 'A dish from home you love — e.g. maqluba, musakhan, mansaf.', draft: true },
    { label: 'On repeat', text: 'Music you keep coming back to.', draft: true },
    { label: 'Reading', text: "A book or writer that changed how you see things.", draft: true },
    { label: 'Places', text: 'Grand Teton, and wherever the light is good next.' },
    { label: 'Ritual', text: 'Something you do every week — coffee, a pickup game, a walk with the camera.', draft: true },
  ] as (Block & { label: string })[],
};
