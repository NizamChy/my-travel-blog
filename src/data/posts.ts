// Travel posts from my Facebook, the same ones as in the Moments section of my
// portfolio. PLACES are drawn on the map and must stay sorted north to south.
// ELSEWHERE holds the posts that do not say clearly where they were taken.
const FB = "https://www.facebook.com/nizam.chowdhury.cs/posts";

type Photo = { file: string; width: number; height: number; alt: string };

export type Post = {
  id: string;
  url: string;
  posted: string; // YYYY-MM-DD
  /** The words of the post itself. */
  caption?: string;
  /** What a Bangla caption says, in English. */
  english?: string;
  photo: Photo;
};

export type Place = Post & {
  name: string;
  bangla: string;
  area: string;
  about: string;
  lat: number;
  lon: number;
  video?: boolean;
  /** Other posts from the same place, shown under the first. */
  more?: Post[];
};

const PHOTO = "https://www.facebook.com/photo/?fbid=";

const photo = (file: string, alt: string, width = 800, height = 600): Photo => ({
  file: `${file}.webp`,
  width,
  height,
  alt,
});

export const PLACES: Place[] = [
  {
    id: "barek-tila",
    name: "Barek Tila",
    bangla: "বারেক টিলা",
    area: "Tahirpur, Sunamganj",
    lat: 25.192,
    lon: 91.251,
    url: `${PHOTO}1145254979456761`,
    posted: "2022-11-07",
    caption: "Okay! Peraa naii!!🤞🏻",
    english: "Okay! No stress!",
    about: "A low hill right on the Indian border. The red sign says that Bangladesh ends here.",
    photo: photo(
      "barek-tila",
      "Nizam beside a red sign in Bangla that marks the border, hills behind",
      800,
      506,
    ),
  },
  {
    id: "sada-pathor",
    name: "Sada Pathor",
    bangla: "সাদা পাথর",
    area: "Bholaganj, Sylhet",
    lat: 25.17,
    lon: 91.75,
    url: `${FB}/961707307811530/`,
    posted: "2022-01-26",
    caption: "Sada Pathor, Bholaganj ~ Malnicherra Tea Estate ~ SUST ~ Sylhet Stadium (Day 2/3) Jan 4",
    about: "The name means white stones. They lie in a clear, shallow river right beside the Indian border.",
    photo: photo("sada-pathor", "Rubber tubes and people in the shallow river at Sada Pathor, hills behind"),
  },
  {
    id: "jaflong",
    name: "Jaflong",
    bangla: "জাফলং",
    area: "Gowainghat, Sylhet",
    lat: 25.163,
    lon: 92.018,
    url: `${FB}/1015012522481008/`,
    posted: "2022-04-26",
    caption: "🥰 জাফলং 🏖️",
    english: "Jaflong",
    about:
      "The Piyain river comes out of the Meghalaya hills here and leaves its banks covered in round stones.",
    photo: photo("jaflong", "Sun over the river at Jaflong, with a boat and a bank of round stones"),
  },
  {
    id: "shreepur",
    name: "Shreepur",
    bangla: "শ্রীপুর চা বাগান",
    area: "Jaintiapur, Sylhet",
    lat: 25.155,
    lon: 92.08,
    url: `${PHOTO}953717721943822`,
    posted: "2022-01-12",
    caption: "এই ব্যস্ত শহর আর হতাশার ভীড় থেকে একটু দূরে, নিরবতা আর শান্তির খুঁজে ছুটে চলা নতুন কোন প্রান্তরে🚣🏻‍♂️🏕️",
    english:
      "A little away from this busy city and its crowd of disappointments, running to some new open land in search of quiet and peace",
    about: "A tea garden near the road from Sylhet to Jaflong, with a long line of green hills behind it.",
    photo: photo("shreepur", "Nizam from behind with arms wide open, facing tea bushes and green hills"),
  },
  {
    id: "tanguar-haor",
    name: "Tanguar Haor",
    bangla: "টাঙ্গুয়ার হাওর",
    area: "Sunamganj",
    lat: 25.15,
    lon: 91.067,
    url: "https://www.facebook.com/reel/651986403088559/",
    posted: "2022-11-11",
    caption: "টাঙ্গুয়ার হাওর - Tanguar Haor Tour",
    english: "Tanguar Haor tour",
    about: "A wide wetland below the hills, protected as a Ramsar site. The post is a video of the tour.",
    video: true,
    photo: photo("tanguar-haor", "Green fields below cloudy hills near Tanguar Haor", 800, 450),
    more: [
      {
        id: "tanguar-haor-swim",
        url: `${PHOTO}1127737684541824`,
        posted: "2022-10-13",
        photo: photo(
          "tanguar-haor-swim",
          "Nizam in an orange life jacket in the water between trees",
          700,
          801,
        ),
      },
    ],
  },
  {
    id: "lalakhal",
    name: "Lalakhal",
    bangla: "লালাখাল",
    area: "Jaintiapur, Sylhet",
    lat: 25.107,
    lon: 92.179,
    url: `${FB}/1014378492544411/`,
    posted: "2022-04-24",
    caption: "আগুন পাহাড় ~ লালাখাল ~ শ্রীপুর চা বাগান 🌄🏞️🍂",
    english: "Agun Pahar (fire hill), Lalakhal and Sripur tea garden",
    about:
      "Three stops in one post: a hill, a river and a tea garden, all near the road from Sylhet to Jaflong.",
    photo: photo("lalakhal", "Nizam on a dry hilltop with tea bushes and green hills behind"),
  },
  {
    id: "ratargul",
    name: "Ratargul",
    bangla: "রাতারগুল",
    area: "Gowainghat, Sylhet",
    lat: 25.003,
    lon: 91.925,
    url: `${FB}/pfbid0sUA7Add1ADZnW9mQHw34HFothc5HS88ajKc5hhESb79RzjGhsG4KPoerU7iyApL2l`,
    posted: "2022-04-11",
    caption: "রাতারগুল সোয়াম্প ফরেস্ট 🌿🌳",
    english: "Ratargul Swamp Forest",
    about:
      "A freshwater swamp forest. In the rains the trees stand in water; in the dry months you can walk in.",
    photo: photo("ratargul", "Nizam sitting on a low, thick branch in Ratargul Swamp Forest"),
  },
  {
    id: "lawachara",
    name: "Lawachara",
    bangla: "লাউয়াছড়া জাতীয় উদ্যান",
    area: "Kamalganj, Moulvibazar",
    lat: 24.329,
    lon: 91.788,
    url: `${PHOTO}1020549085260685`,
    posted: "2022-05-04",
    caption: "I am not lazy, I am on energy saving mode! 🤭",
    about: "A national park in the forest near Srimongol, known for its hoolock gibbons.",
    photo: photo(
      "lawachara",
      "Nizam under a gate of palm leaves decorated with stars and paper flowers",
      600,
      800,
    ),
  },
  {
    id: "srimongol",
    name: "Srimongol",
    bangla: "শ্রীমঙ্গল",
    area: "Moulvibazar",
    lat: 24.31,
    lon: 91.73,
    url: `${FB}/954890955159832/`,
    posted: "2022-01-14",
    caption:
      "Hum Hum Waterfall ~ Madhabpur Lake ~ Nurjahan Tea Estate ~ Lawachara National Park ~ Baikka Beel (Day 1/3, Srimongol) Jan 3",
    about: "Tea country. This was the first day of the trip that went on to Sada Pathor the next morning.",
    photo: photo("srimongol-day-1", "Sunlight falling through a bamboo forest onto a stream"),
  },
  {
    id: "kanchan-nagar",
    name: "Kanchan Nagar",
    bangla: "কাঞ্চন নগর",
    area: "Fatikchhari, Chattogram",
    lat: 22.739,
    lon: 91.844,
    url: `${FB}/893935531255375/`,
    posted: "2021-10-02",
    caption: "কাঞ্চন নগর 🐞🌳🍁🌞",
    english: "Kanchan Nagar",
    about: "A quiet pond, tall trees and very green grass.",
    photo: photo(
      "kanchan-nagar",
      "A pond among tall trees and bright green grass in Kanchan Nagar",
      720,
      540,
    ),
  },
  {
    id: "sundarpur",
    name: "Sundarpur",
    bangla: "সুন্দরপুর",
    area: "Fatikchhari, Chattogram",
    lat: 22.689,
    lon: 91.775,
    url: `${FB}/929296944385900/`,
    posted: "2021-12-01",
    caption: "🌿🍃সুন্দরপুর🍂🦜",
    english: "Sundarpur",
    about: "The name means beautiful town. The river was low enough to show all its rocks.",
    photo: photo("sundarpur", "A shallow river full of rocks between green trees in Sundarpur"),
  },
  {
    id: "chandranath-hill",
    name: "Chandranath Hill",
    bangla: "চন্দ্রনাথ পাহাড়",
    area: "Sitakunda, Chattogram",
    lat: 22.634,
    lon: 91.684,
    url: `${FB}/897351680913760/`,
    posted: "2021-10-08",
    caption:
      "চট্টগ্রামের সর্বোচ্চ উঁচু জায়গা সীতাকুন্ড চন্দ্রনাথ পাহাড়। পাহাড় থেকে পশ্চিমে তাকালে চোখে পড়বে সুবিশাল সমুদ্র এবং তারপরে সন্দ্বীপ চ্যানেল। কাছে যে মন্দির দেখা যাচ্ছে সেটা বিরুপাক্ষ মন্দির। যার উচ্চতা প্রায় ৮৫০ ফুটের মতো।",
    english:
      "Chandranath Hill in Sitakunda, the highest place in Chattogram. Look west from the hill and you see the vast sea, and then the Sandwip Channel. The temple you can see nearby is Birupaksha temple, at about 850 feet.",
    about: "Hills on one side and the sea on the other. The way up is a long climb on steps.",
    photo: photo("chandranath-hill", "Forested hills fading into haze, seen from Chandranath Hill", 720, 540),
  },
  {
    id: "akilpur-beach",
    name: "Akilpur Beach",
    bangla: "আকিলপুর সমুদ্রসৈকত",
    area: "Sitakunda, Chattogram",
    lat: 22.54,
    lon: 91.68,
    url: `${FB}/940867446562183/`,
    posted: "2021-12-21",
    caption: "The gang - return 49; 🤘🏻 Monday, December 20, 2021 🌌",
    about: "A small beach in Banshbaria, visited with a full table of friends.",
    photo: photo("the-gang", "Nizam and a group of friends around a wooden table near Akilpur Beach"),
  },
  {
    id: "panorama-jhum",
    name: "Panorama Jhum",
    bangla: "প্যানোরমা জুম রিজোর্ট",
    area: "Kaptai, Rangamati",
    lat: 22.508,
    lon: 92.145,
    url: `${FB}/881142395868022/`,
    posted: "2021-09-11",
    caption: "🌼🍂🌿🌞",
    about:
      "A riverside place to eat and picnic on the Chattogram–Kaptai road, with green hills across the water.",
    photo: photo("autumn-sun", "The bow of a wooden boat on calm water below green hills at Panorama Jhum"),
  },
  {
    id: "iiuc",
    name: "IIUC campus",
    bangla: "আইআইইউসি",
    area: "Kumira, Chattogram",
    lat: 22.498,
    lon: 91.72,
    url: `${FB}/1198060467509545/`,
    posted: "2023-01-24",
    caption: "Found some moments 🥀💚",
    about: "My own university, the International Islamic University Chittagong. This is its mosque.",
    photo: photo("found-some-moments", "Nizam in front of the pink and white mosque at IIUC", 600, 800),
  },
  {
    id: "chittagong-university",
    name: "University of Chittagong",
    bangla: "চট্টগ্রাম বিশ্ববিদ্যালয়",
    area: "Hathazari, Chattogram",
    lat: 22.47,
    lon: 91.79,
    url: `${FB}/1411071236208466/`,
    posted: "2024-03-08",
    caption: "চট্টগ্রাম বিশ্ববিদ্যালয়",
    english: "University of Chittagong",
    about: "A campus among hills. The photo shows the mosque on it.",
    photo: photo("chittagong-university", "The grey and white mosque at the University of Chittagong"),
  },
  {
    id: "chattogram-zoo",
    name: "Chattogram Zoo",
    bangla: "চট্টগ্রাম চিড়িয়াখানা",
    area: "Khulshi, Chattogram",
    lat: 22.367,
    lon: 91.796,
    url: `${PHOTO}291716744810593`,
    posted: "2018-12-07",
    about: "The oldest post here: a day at the city zoo, where the zebras were busy eating.",
    photo: photo("chattogram-zoo", "Three zebras eating from a tiled trough at Chattogram Zoo"),
  },
  {
    id: "patenga",
    name: "Patenga Sea Beach",
    bangla: "পতেঙ্গা সমুদ্র সৈকত",
    area: "Chattogram",
    lat: 22.234,
    lon: 91.792,
    url: `${PHOTO}1021411981841062`,
    posted: "2022-05-05",
    about: "The city’s own beach, close to where the Karnaphuli river meets the sea.",
    photo: photo("patenga", "Nizam as a dark shape against the sunset on Patenga beach", 600, 800),
  },
  {
    id: "coxs-bazar",
    name: "Cox’s Bazar",
    bangla: "কক্সবাজার",
    area: "Cox’s Bazar",
    lat: 21.427,
    lon: 91.97,
    url: `${FB}/1100345093947750/`,
    posted: "2022-09-05",
    caption: "Nothing is as precious as peace of mind. 🕊️ A very relaxing tour. . .🌌",
    about: "The land ends here, in one of the longest natural sea beaches in the world.",
    photo: photo("peace-of-mind", "Nizam on the wide beach at Cox’s Bazar under a deep blue sky", 749, 600),
  },
];

export const ELSEWHERE: Post[] = [
  {
    id: "amaro-porano",
    url: `${FB}/1190659351582990/`,
    posted: "2023-01-12",
    caption: "আমারো পরানো যাহা চায়। 🖤",
    english: "A line from a Tagore song: “what my heart longs for”",
    photo: photo("amaro-porano", "A loaded boat moving between trees that stand in water"),
  },
  {
    id: "sea-rocks",
    url: `${FB}/1068821953766731/`,
    posted: "2022-07-17",
    photo: photo("profile-sea-rocks", "Nizam standing on dark rocks with the sea behind", 600, 800),
  },
  {
    id: "keep-calm",
    url: `${FB}/1195644541084471/`,
    posted: "2023-01-20",
    caption: "Keep calm and feel the beauty. 🍂💚",
    photo: photo("keep-calm", "A calm stream between bright green banks, hills behind"),
  },
  {
    id: "river-stones",
    url: `${FB}/951482892167305/`,
    posted: "2022-01-08",
    photo: photo("profile-river-stones", "Nizam sitting among thousands of round river stones", 600, 800),
  },
  {
    id: "thursday-sunset",
    url: `${FB}/901893460459582/`,
    posted: "2021-10-15",
    caption: "🌌 Thursday, 14-10-2021 🌴🌊🌴",
    photo: photo("thursday-sunset", "Sunset over the sea with a line of boats on the horizon"),
  },
  {
    id: "tea-garden",
    url: `${FB}/1128442704471322/`,
    posted: "2022-10-14",
    photo: photo("profile-tea-garden", "Nizam in a turquoise shirt in front of a tea garden"),
  },
  {
    id: "sky-meets-sea",
    url: `${FB}/1089476485034611/`,
    posted: "2022-08-19",
    caption: "There is a time when the sky meets the sea.",
    photo: photo("sky-meets-sea", "Nizam sitting on rocks by the sea under a blue sky", 600, 600),
  },
];
