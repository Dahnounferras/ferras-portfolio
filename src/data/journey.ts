// The homepage globe: every stop the camera flies to, in story order.
//
// - `at` is [longitude, latitude]. Keep pins at city or region level, never an address.
// - `zoom` is how close the camera gets: ~1 whole earth, 3 a country, 6 a city.
// - `photos` are frames you already have; `slots` is how many empty "unexposed"
//   frames to hold open for photos you'll add later. Drop an image into
//   src/assets/journey/, import it here, add it to `photos` and lower `slots`.
// - `group` ties stops into one trip (the annual hike); the header shows "2 of 5".
// - `state` / `country` highlight that shape on the globe (us-atlas / world-atlas ids).
import type { ImageMetadata } from 'astro';
import aboud from '../assets/aboud.jpg';
import raleighKid from '../assets/raleigh-kid.jpg';
import teton from '../assets/portrait.jpg';
import palestineRoadside from '../assets/journey/palestine-roadside.jpg';
import palestineOliveHills from '../assets/journey/palestine-olive-hills.jpg';
import raleighPortrait from '../assets/journey/raleigh-portrait.jpg';
import raleighSuits from '../assets/journey/raleigh-suits-film.jpg';
import palestineAlAqsa from '../assets/journey/palestine-al-aqsa.jpg';
import chapelHillDorm from '../assets/journey/chapel-hill-dorm.jpg';
import chapelHillFranklin from '../assets/journey/chapel-hill-franklin.jpg';
import chapelHillGraduation from '../assets/journey/chapel-hill-graduation.jpg';
import colorado01 from '../assets/journey/colorado-01.jpg';
import colorado02 from '../assets/journey/colorado-02.jpg';
import colorado03 from '../assets/journey/colorado-03.jpg';
import colorado04 from '../assets/journey/colorado-04.jpg';
import colorado05 from '../assets/journey/colorado-05.jpg';
import utah01 from '../assets/journey/utah-01.jpg';
import utah02 from '../assets/journey/utah-02.jpg';
import utah03 from '../assets/journey/utah-03.jpg';
import utah04 from '../assets/journey/utah-04.jpg';
import utah05 from '../assets/journey/utah-05.jpg';
import utah06 from '../assets/journey/utah-06.jpg';
import seattle01 from '../assets/journey/seattle-01.jpg';
import seattle02 from '../assets/journey/seattle-02.jpg';
import seattle03 from '../assets/journey/seattle-03.jpg';
import seattle04 from '../assets/journey/seattle-04.jpg';
import seattle05 from '../assets/journey/seattle-05.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface Stop {
  id: string;
  place: string;
  region: string;
  /** Arabic name, shown beside the place */
  ar?: string;
  at: [number, number];
  /** camera centre, when it should frame a region rather than sit on the pin */
  view?: [number, number];
  zoom: number;
  kicker: string;
  title: string;
  em?: string;
  body: string[];
  group?: string;
  state?: string;
  country?: string;
  /** Palestine: the land turns olive and the pin is stitched */
  roots?: boolean;
  photos?: Photo[];
  slots?: number;
}

export const journey: Stop[] = [
  {
    id: 'raleigh',
    place: 'Raleigh',
    region: 'North Carolina',
    at: [-78.64, 35.78],
    zoom: 9,
    kicker: 'Home',
    title: 'Born and',
    em: 'raised.',
    body: [
      'Raleigh is home. I grew up going to an Islamic school, then Raleigh Charter High School.',
    ],
    state: '37',
    photos: [
      {
        src: raleighKid,
        alt: 'Ferras as a kid, leaning into the camera with a wide-eyed grin',
        caption: 'Raleigh, North Carolina',
      },
      {
        src: raleighPortrait,
        alt: 'Portrait of a bearded man with curly hair, looking off to the side in warm window light',
        caption: 'Raleigh',
      },
      {
        src: raleighSuits,
        alt: 'Two men in light grey suits standing in front of a tall green hedge, smiling at something out of frame',
        caption: 'Raleigh',
      },
    ],
    slots: 0,
  },
  {
    id: 'palestine',
    place: 'Aboud',
    region: 'Palestine',
    ar: 'عابود',
    at: [35.07, 32.03],
    view: [35.05, 31.42],
    zoom: 24,
    kicker: 'Roots',
    title: 'Where my family',
    em: 'is from.',
    body: [
      "Aboud is my parents' village, in the hills northwest of Ramallah. I've been twice: once when I was very young, and again at about sixteen.",
      "I didn't grow up speaking Arabic, and for a long time I felt disconnected from my parents' roots. Going back as a young adult changed that. It's why I've kept learning the language, harder than I ever had before.",
    ],
    country: '275',
    roots: true,
    photos: [
      {
        src: aboud,
        alt: 'Ferras and family as kids, standing around the stone village sign that reads Aboud in Arabic and English',
        caption: 'Aboud, Palestine',
      },
      {
        src: palestineRoadside,
        alt: 'Two boys and a woman in a green headscarf standing by a silver car on a roadside, with olive trees and hilltop villages behind',
        caption: 'Palestine',
      },
      {
        src: palestineOliveHills,
        alt: 'A man with his arms around two boys on a dirt road, terraced olive hills behind them',
        caption: 'Olive hills, Palestine',
      },
      {
        src: palestineAlAqsa,
        alt: 'A young boy holding a drink in the courtyard of Al-Aqsa, the golden Dome of the Rock and a palm tree behind him',
        caption: 'Al-Aqsa, Jerusalem',
      },
    ],
    slots: 0,
  },
  {
    id: 'chapel-hill',
    place: 'Chapel Hill',
    region: 'North Carolina',
    at: [-79.06, 35.91],
    zoom: 14,
    kicker: 'University',
    title: 'Three years',
    em: 'in Chapel Hill.',
    body: [
      'I studied at the University of North Carolina at Chapel Hill and lived there for three years. I spent a lot of it with the Muslim Student Association.',
    ],
    photos: [
      {
        src: chapelHillDorm,
        alt: 'Two students sitting on desk chairs in an empty dorm room with wooden wardrobes, smiling at the camera',
        caption: 'Move-in',
      },
      {
        src: chapelHillFranklin,
        alt: 'Two friends in Carolina blue shirts, one from the UNC Muslim Students Association, in a celebrating crowd on Franklin Street at night',
        caption: 'Franklin Street',
      },
      {
        src: chapelHillGraduation,
        alt: 'Two graduates in Carolina blue gowns wearing Palestinian flag and keffiyeh stoles, with friends behind them in Kenan Stadium',
        caption: 'Graduation, Kenan Stadium',
      },
    ],
    slots: 0,
  },
  {
    id: 'denver',
    place: 'Denver',
    region: 'Colorado',
    at: [-104.99, 39.74],
    zoom: 6,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Every year since',
    em: 'graduation.',
    body: [
      "Since we finished college, my friends and I have taken a hiking trip together every year. It's how I've seen most of the American West.",
      'The first was summer 2024, starting in Denver and the Colorado mountains.',
    ],
    state: '08',
    photos: [
      {
        src: colorado01,
        alt: 'A selfie with three friends on a red dirt trail at sunset, mountains and a valley behind them',
        caption: 'Colorado, 2024',
      },
      {
        src: colorado02,
        alt: 'Jagged snow-streaked peaks under heavy clouds',
        caption: 'Colorado, 2024',
      },
      {
        src: colorado03,
        alt: 'A selfie with a friend on a rocky slope, a snowy cliff face and an alpine lake behind them',
        caption: 'Colorado, 2024',
      },
      {
        src: colorado04,
        alt: 'A hiker with a backpack and camera looking out over a mountain town in a green valley',
        caption: 'Colorado, 2024',
      },
      {
        src: colorado05,
        alt: 'A Box Canon sign on a rocky outcrop below a forested peak and storm clouds',
        caption: 'Box Canon, Colorado',
      },
    ],
    slots: 0,
  },
  {
    id: 'utah',
    place: 'Utah',
    region: 'United States',
    at: [-109.6, 38.5],
    zoom: 5,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Then west,',
    em: 'into Utah.',
    body: ['Same summer, we kept going into the red rock canyons of Utah.'],
    state: '49',
    photos: [
      {
        src: utah01,
        alt: 'A hiker in a North Face cap photographing a wide desert plain from a red rock ledge',
        caption: 'Utah, 2024',
      },
      {
        src: utah02,
        alt: 'A friend walking across a parking lot toward a canyon overlook under towering clouds, camera in hand',
        caption: 'Utah, 2024',
      },
      {
        src: utah03,
        alt: 'Two friends resting on smooth red sandstone at the edge of a canyon',
        caption: 'Utah, 2024',
      },
      {
        src: utah04,
        alt: 'People sitting along a canyon rim watching the sun set through dark clouds',
        caption: 'Utah, 2024',
      },
      {
        src: utah05,
        alt: 'A hiker in a maroon shirt standing on slickrock above a vast canyon',
        caption: 'Utah, 2024',
      },
      {
        src: utah06,
        alt: 'Two friends silhouetted on a rock ledge at dusk, looking out at the sky',
        caption: 'Utah, 2024',
      },
    ],
    slots: 0,
  },
  {
    id: 'seattle',
    place: 'Seattle',
    region: 'Washington',
    at: [-122.33, 47.61],
    zoom: 6,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Seattle.',
    body: [],
    state: '53',
    photos: [
      {
        src: seattle01,
        alt: 'Four friends silhouetted on a beach at dusk, watching the waves beside a dark headland',
        caption: 'Washington coast',
      },
      {
        src: seattle02,
        alt: 'A hiker in a hood and blue jacket with eyes closed on a rocky ridge at sunrise, mountains behind',
        caption: 'Washington',
      },
      {
        src: seattle03,
        alt: 'Friends sitting by the big windows of a ferry, open water and a distant shoreline outside',
        caption: 'Ferry, Washington',
      },
      {
        src: seattle04,
        alt: 'A hiker in a white cap standing on a ridge above a green alpine valley and a forested peak',
        caption: 'Washington',
      },
      {
        src: seattle05,
        alt: 'Four friends standing by an open car in a parking lot, a snow-covered mountain in the clouds behind',
        caption: 'Washington',
      },
    ],
    slots: 0,
  },
  {
    id: 'wyoming',
    place: 'Grand Teton',
    region: 'Wyoming',
    at: [-110.8, 43.74],
    zoom: 5,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Grand Teton.',
    body: [],
    state: '56',
    photos: [{ src: teton, alt: 'Portrait of Ferras at Grand Teton', caption: 'Grand Teton, 2026' }],
    slots: 1,
  },
  {
    id: 'montana',
    place: 'Montana',
    region: 'United States',
    at: [-110.4, 46.9],
    zoom: 4.5,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Montana.',
    body: [],
    state: '30',
    slots: 2,
  },
  {
    id: 'idaho',
    place: 'Idaho',
    region: 'United States',
    at: [-114.7, 44.1],
    zoom: 4.5,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Idaho.',
    body: [],
    state: '16',
    slots: 2,
  },
  {
    id: 'dc',
    place: 'Washington',
    region: 'D.C.',
    at: [-77.04, 38.9],
    zoom: 10,
    kicker: 'Up the coast',
    title: 'Washington,',
    em: 'D.C.',
    body: [],
    slots: 2,
  },
  {
    id: 'new-york',
    place: 'New York',
    region: 'New York',
    at: [-74.01, 40.71],
    zoom: 10,
    kicker: 'Up the coast',
    title: 'New York.',
    body: [],
    state: '36',
    slots: 2,
  },
  {
    id: 'florida',
    place: 'Orlando',
    region: 'Florida',
    at: [-81.56, 28.39],
    zoom: 5,
    kicker: 'Family trips',
    title: 'Florida, strictly',
    em: 'for Disney.',
    body: ["I've only ever been to Florida for one reason: Disney, with family."],
    state: '12',
    slots: 2,
  },
  {
    id: 'spain',
    place: 'Las Palmas',
    region: 'Gran Canaria, Spain',
    at: [-15.44, 28.12],
    zoom: 9,
    kicker: 'A wedding',
    title: "My brother's",
    em: 'wedding.',
    body: ['I flew out to Las Palmas, on Gran Canaria, for my brother’s wedding.'],
    country: '724',
    slots: 2,
  },
  {
    id: 'umrah',
    place: 'Makkah',
    region: 'Saudi Arabia',
    ar: 'مكة',
    at: [39.83, 21.42],
    zoom: 7,
    kicker: 'Umrah',
    title: 'Umrah, with',
    em: 'friends.',
    body: [
      'I went with a couple of friends to perform Umrah, the optional pilgrimage to Makkah. It was a great experience.',
    ],
    country: '682',
    slots: 2,
  },
  {
    id: 'turkey',
    place: 'Türkiye',
    region: 'Twice',
    at: [32.5, 39.5],
    zoom: 3.6,
    kicker: 'Twice over',
    title: 'Once with family,',
    em: 'once solo.',
    body: ["I've been to Türkiye twice: once with my whole family, and once travelling on my own."],
    country: '792',
    slots: 2,
  },
];
