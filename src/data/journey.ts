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
import montana01 from '../assets/journey/montana-01.jpg';
import montana02 from '../assets/journey/montana-02.jpg';
import montana03 from '../assets/journey/montana-03.jpg';
import montana04 from '../assets/journey/montana-04.jpg';
import montana05 from '../assets/journey/montana-05.jpg';
import montana06 from '../assets/journey/montana-06.jpg';
import wyoming01 from '../assets/journey/wyoming-01.jpg';
import wyoming02 from '../assets/journey/wyoming-02.jpg';
import wyoming03 from '../assets/journey/wyoming-03.jpg';
import wyoming04 from '../assets/journey/wyoming-04.jpg';
import wyoming05 from '../assets/journey/wyoming-05.jpg';
import wyoming06 from '../assets/journey/wyoming-06.jpg';
import wyoming07 from '../assets/journey/wyoming-07.jpg';
import wyoming08 from '../assets/journey/wyoming-08.jpg';
import wyoming09 from '../assets/journey/wyoming-09.jpg';
import idaho01 from '../assets/journey/idaho-01.jpg';
import dc01 from '../assets/journey/dc-01.jpg';
import dc02 from '../assets/journey/dc-02.jpg';
import spain01 from '../assets/journey/spain-01.jpg';
import spain02 from '../assets/journey/spain-02.jpg';
import spain03 from '../assets/journey/spain-03.jpg';
import spain04 from '../assets/journey/spain-04.jpg';
import umrah01 from '../assets/journey/umrah-01.jpg';
import umrah02 from '../assets/journey/umrah-02.jpg';
import umrah03 from '../assets/journey/umrah-03.jpg';
import umrah04 from '../assets/journey/umrah-04.jpg';
import umrah05 from '../assets/journey/umrah-05.jpg';
import umrah06 from '../assets/journey/umrah-06.jpg';
import umrah07 from '../assets/journey/umrah-07.jpg';
import umrah08 from '../assets/journey/umrah-08.jpg';
import umrah09 from '../assets/journey/umrah-09.jpg';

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
    place: 'Wyoming',
    region: 'United States',
    at: [-110.8, 43.74],
    zoom: 5,
    group: 'The annual hike',
    kicker: 'The annual hike',
    title: 'Wyoming.',
    body: [],
    state: '56',
    photos: [
      {
        src: teton,
        alt: 'Portrait of Ferras at Grand Teton',
        caption: 'Grand Teton, Wyoming',
      },
      {
        src: wyoming01,
        alt: 'An old wooden barn in a field at dawn, jagged peaks silhouetted behind',
        caption: 'Wyoming',
      },
      {
        src: wyoming02,
        alt: 'A friend photographing another in a green field at dusk, the Tetons behind',
        caption: 'Wyoming',
      },
      {
        src: wyoming03,
        alt: 'A smiling selfie in a grassy field, a friend on his phone and the Tetons behind',
        caption: 'Wyoming',
      },
      {
        src: wyoming04,
        alt: 'A portrait in golden light beside a still river, the Tetons reflected in the water',
        caption: 'Wyoming',
      },
      {
        src: wyoming05,
        alt: 'The Teton range reflected in a dark, still river just after sunset',
        caption: 'Wyoming',
      },
      {
        src: wyoming06,
        alt: 'Bison grazing in a wide sagebrush meadow below a dark pine forest',
        caption: 'Yellowstone, Wyoming',
      },
      {
        src: wyoming09,
        alt: 'The Tetons glowing at sunrise above trees and their reflection in a calm river',
        caption: 'Wyoming',
      },
      {
        src: idaho01,
        alt: 'Three friends walking across a black volcanic cinder field toward distant hills',
        caption: 'Wyoming',
      },
    ],
    slots: 0,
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
    photos: [
      {
        src: montana01,
        alt: 'A quiet road running toward a lone mountain under a deep blue sky',
        caption: 'Montana',
      },
      {
        src: montana02,
        alt: 'A long mountain lake at dusk with a small island, framed by steep ridges and dark pines',
        caption: 'Montana',
      },
      {
        src: montana03,
        alt: 'A friend photographing a snow-streaked peak at dusk while others walk a wet trail',
        caption: 'Montana',
      },
      {
        src: montana04,
        alt: 'A turquoise lake below a long ridge, with pale peaks behind and green brush in front',
        caption: 'Montana',
      },
      {
        src: montana05,
        alt: 'A bright turquoise lake beneath a towering cliff face and forested slopes',
        caption: 'Montana',
      },
      {
        src: montana06,
        alt: 'Two friends resting on a warm sandstone slab above a valley with two lakes far below',
        caption: 'Montana',
      },
    ],
    slots: 0,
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
    photos: [
      {
        src: wyoming07,
        alt: 'A tall waterfall pouring into a canyon, framed by a pine branch',
        caption: 'Yellowstone, Idaho',
      },
      {
        src: wyoming08,
        alt: 'The pale yellow walls of a deep canyon under a cloudy sky',
        caption: 'Yellowstone, Idaho',
      },
    ],
    slots: 0,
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
    photos: [
      {
        src: dc01,
        alt: 'Black-and-white photo of a crowded museum rotunda, a friend walking past in the foreground',
        caption: 'Washington, D.C.',
      },
      {
        src: dc02,
        alt: 'Selfie of Ferras on the Metro, a map of the lines on the wall behind',
        caption: 'Metro, Washington, D.C.',
      },
    ],
    slots: 0,
  },
  {
    id: 'spain',
    place: 'Las Palmas',
    region: 'Spain',
    at: [-15.44, 28.12],
    zoom: 9,
    kicker: 'Across the Atlantic',
    title: 'Las Palmas,',
    em: 'Spain.',
    body: [],
    country: '724',
    photos: [
      {
        src: spain01,
        alt: 'Sun breaking through clouds over flowering shrubs and green leaves',
        caption: 'Las Palmas, Spain',
      },
      {
        src: spain02,
        alt: 'Rolling sand dunes under a low sun, a town on the horizon',
        caption: 'Las Palmas, Spain',
      },
      {
        src: spain03,
        alt: 'Ferras holding a film camera up to his face on the sand dunes',
        caption: 'Las Palmas, Spain',
      },
      {
        src: spain04,
        alt: 'Selfie of Ferras in round yellow glasses, a friend sitting against a stone wall behind',
        caption: 'Las Palmas, Spain',
      },
    ],
    slots: 0,
  },
  {
    id: 'umrah',
    place: 'Makkah & Madinah',
    region: 'Saudi Arabia',
    ar: 'مكة والمدينة',
    at: [39.83, 21.42],
    view: [39.7, 22.95],
    zoom: 5.5,
    kicker: 'Umrah',
    title: 'Umrah, with',
    em: 'friends.',
    body: [
      'I went with a couple of friends to perform Umrah, the optional pilgrimage to Makkah, and we visited Madinah too. It was a great experience.',
    ],
    country: '682',
    photos: [
      {
        src: umrah01,
        alt: 'A crowded plaza in front of the Prophet’s Mosque, its minarets rising behind',
        caption: 'Madinah',
      },
      {
        src: umrah02,
        alt: 'The Prophet’s Mosque courtyard at dusk, white domes and a minaret under a pink sky',
        caption: 'Madinah',
      },
      {
        src: umrah03,
        alt: 'Ferras reflected in a patterned window, white domes of the mosque behind',
        caption: 'Madinah',
      },
      {
        src: umrah04,
        alt: 'A tall minaret and a row of domes against an evening sky',
        caption: 'Madinah',
      },
      {
        src: umrah05,
        alt: 'People sitting on carpets inside the Prophet’s Mosque, between striped arches',
        caption: 'Madinah',
      },
      {
        src: umrah06,
        alt: 'The Kaaba from below, the clock tower and a minaret behind it',
        caption: 'Makkah',
      },
      {
        src: umrah07,
        alt: 'Pilgrims walking past a white-domed mosque on a sunny street',
        caption: 'Saudi Arabia',
      },
      {
        src: umrah08,
        alt: 'Two friends looking out of a dark window at a brightly lit view',
        caption: 'Saudi Arabia',
      },
      {
        src: umrah09,
        alt: 'Ferras in white ihram at night, pilgrims around him',
        caption: 'Makkah',
      },
    ],
    slots: 0,
  },
];
