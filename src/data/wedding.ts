export interface OpeningTile {
  id: string;
  src: string;
  alt: string;
  desktopHiddenOnMobile?: boolean;
  delay: number;
  className: string;
}

export interface DayEvent {
  id: string;
  title: string;
  venue: string;
  dayLine: string;
  note: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  brightness?: number;
}

export interface DetailItem {
  id: string;
  title: string;
  body: string;
}

export interface ReelPhoto {
  id: string;
  src: string;
  alt: string;
  className: string;
}

export interface MenuLinkItem {
  label: string;
  href: string;
  previewSrc: string;
  previewAlt: string;
}

export interface FooterPhoto {
  src: string;
  alt: string;
  className: string;
}

export const SITE_METADATA = {
  title: "Wildwood — Wedding Invitation & RSVP Template",
  description:
    "A one-page wedding invitation template for Framer: a film-led opening, the weekend in stacking event cards, practical details and a built-in RSVP form.",
  notFoundTitle: "Page not found — Wildwood",
  notFoundDescription: "This page does not exist. Return to the invitation.",
};

export const MENU_LINKS: MenuLinkItem[] = [
  {
    label: "The Invitation",
    href: "/#invitation",
    previewSrc: "/media/pwql-firstlight.jpg",
    previewAlt: "Walking at first light",
  },
  {
    label: "The Ceremony",
    href: "/#ceremony",
    previewSrc: "/media/lczj-tree.jpg",
    previewAlt: "Under the tree",
  },
  {
    label: "The Reception",
    href: "/#reception",
    previewSrc: "/media/lawv-field.jpg",
    previewAlt: "In the field",
  },
  {
    label: "The Morning After",
    href: "/#morning-after",
    previewSrc: "/media/nyia-meadow.jpg",
    previewAlt: "Hand in hand in the meadow",
  },
  {
    label: "Registry",
    href: "/#details",
    previewSrc: "/media/y4me-rings.jpg",
    previewAlt: "The rings",
  },
];

export const OPENING_TILES: OpeningTile[] = [
  {
    id: "tile-1",
    src: "/media/hero-tile-1.jpg",
    alt: "Laptop showcasing mathematics learning website on an orange armchair",
    desktopHiddenOnMobile: true,
    delay: 0.05,
    className: "tile-1",
  },
  {
    id: "tile-2",
    src: "/media/y4me-rings.jpg",
    alt: "The rings",
    desktopHiddenOnMobile: true,
    delay: 0.12,
    className: "tile-2",
  },
  {
    id: "tile-3",
    src: "/media/40t9-field.jpg",
    alt: "In the field",
    desktopHiddenOnMobile: false,
    delay: 0.19,
    className: "tile-3",
  },
  {
    id: "tile-4",
    src: "/media/ylsh-lake.jpg",
    alt: "By the lake",
    desktopHiddenOnMobile: true,
    delay: 0.26,
    className: "tile-4",
  },
  {
    id: "tile-5",
    src: "/media/xebc-walking.jpg",
    alt: "Walking together",
    desktopHiddenOnMobile: false,
    delay: 0.33,
    className: "tile-5",
  },
];

export const DAY_EVENTS: DayEvent[] = [
  {
    id: "ceremony",
    title: "The Ceremony",
    venue: "Wildwood Oak, Sonoma Valley",
    dayLine: "Day One  |  Saturday · June 14 · 2027",
    note: "At four in the afternoon, beneath a hundred-year-old oak, we will say out loud the words we have whispered for years. Bring your softest heart.",
    ctaLabel: "See the day",
    ctaHref: "/#reception",
    image: "/media/tbae-ceremony.jpg",
    imageAlt: "The valley at Wildwood Oak",
    brightness: 0.88,
  },
  {
    id: "reception",
    title: "The Reception",
    venue: "The Orangery, Wildwood Oak",
    dayLine: "Day One  |  Saturday · June 14 · 2027",
    note: "One long table under the string lights, dinner that runs late, toasts from the people who knew us before we knew us, and dancing until the candles give out.",
    ctaLabel: "Come dance with us",
    ctaHref: "/#morning-after",
    image: "/media/scnw-reception.jpg",
    imageAlt: "The reception, set for dinner",
    brightness: 1,
  },
  {
    id: "morning-after",
    title: "The Morning After",
    venue: "The Courtyard, Wildwood Oak",
    dayLine: "Day Two  |  Sunday · June 15 · 2027",
    note: "Coffee in the courtyard, the last of the flowers, and goodbyes we will keep putting off. Come whenever you wake — we will still be here.",
    ctaLabel: "Stay a little longer",
    ctaHref: "/#invitation",
    image: "/media/4y9r-morning.jpg",
    imageAlt: "The courtyard in the morning",
    brightness: 0.9,
  },
];

export const DETAILS_ITEMS: DetailItem[] = [
  {
    id: "dress-code",
    title: "Dress code",
    body: "Black tie optional — long dresses, dark suits. The ceremony is on grass, so heels will sink. We have watched it happen, and we would much rather you danced.",
  },
  {
    id: "where-to-stay",
    title: "Where to stay",
    body: "We are holding rooms at the Wildwood Inn, five minutes from the house, and at the Sonoma Ledge in town. Mention our names when you book, before the first of March.",
  },
  {
    id: "getting-there",
    title: "Getting there",
    body: "Fly into San Francisco or Oakland and drive ninety minutes north. Shuttles run from both hotels on Saturday afternoon, and bring everyone back at midnight.",
  },
  {
    id: "the-children",
    title: "The children",
    body: "We adore yours. This one is for grown-ups all the same, and there is a sitter at the Wildwood Inn if you would like an evening off.",
  },
  {
    id: "gifts",
    title: "Gifts",
    body: "You being in the room is the gift. If you insist on something more, the registry is in the menu — but please do not feel you must.",
  },
  {
    id: "the-weather",
    title: "The weather",
    body: "June in the valley is warm by day and cool the moment the sun drops behind the ridge. Bring something for your shoulders.",
  },
];

export const REEL_PHOTOS: ReelPhoto[] = [
  {
    id: "reel-1",
    src: "/media/o3kl-reel1.jpg",
    alt: "Close, before the day",
    className: "reel-photo-1",
  },
  {
    id: "reel-2",
    src: "/media/n9yw-reel2.jpg",
    alt: "Walking at first light",
    className: "reel-photo-2",
  },
  {
    id: "reel-3",
    src: "/media/1uzu-reel3.jpg",
    alt: "Out west",
    className: "reel-photo-3",
  },
  {
    id: "reel-4",
    src: "/media/ez85-reel4.jpg",
    alt: "In the fields",
    className: "reel-photo-4",
  },
  {
    id: "reel-5",
    src: "/media/e1pb-reel5.jpg",
    alt: "In the park",
    className: "reel-photo-5",
  },
  {
    id: "reel-6",
    src: "/media/zgxz-reel6.jpg",
    alt: "Holding on",
    className: "reel-photo-6",
  },
];

export const FOOTER_STRIP: FooterPhoto[] = [
  { src: "/media/t3yx-boots.jpg", alt: "Boots", className: "strip-frame-1" },
  { src: "/media/hh8v-hand.jpg", alt: "Hand in hand", className: "strip-frame-2" },
  { src: "/media/x7xb-quiet.jpg", alt: "Quiet moment", className: "strip-frame-3" },
  { src: "/media/4nno-sunset.jpg", alt: "Sunset", className: "strip-frame-4" },
  {
    src: "/media/3mys-grass.jpg",
    alt: "Hand in hand on the grass",
    className: "strip-frame-5",
  },
  { src: "/media/lczj-tree.jpg", alt: "Under the tree", className: "strip-frame-6" },
];
