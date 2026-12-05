export type PageView = 'home' | 'events';
export type EventCategoryFilter = 'all' | 'event' | 'trip' | 'hangout';

export interface FeeTier {
  label: string;
  amount: string;
  tone: 'neutral' | 'secondary' | 'primary';
}

export interface FeaturedEvent {
  id: string;
  title: string;
  scheduleHome: string;
  scheduleEvents: string;
  locationHome: string;
  locationEvents: string;
  image: string;
  alt: string;
  descriptionHome: string;
  descriptionEvents: string;
  detailLeftLabel: string;
  detailLeftValue: string;
  detailRightLabel: string;
  detailRightValue: string;
  fees: FeeTier[];
  footerNoteHome: string;
  footerNoteEvents: string;
  ctaLabel: string;
  prefillValue: string;
}

export interface CrewCategoryCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  prefillValue: string;
}

export interface UpcomingTripCard {
  id: string;
  title: string;
  description: string;
  category: 'trip' | 'hangout';
  image: string;
  alt: string;
  prefillValue: string;
}

export const BRAND = {
  name: 'Iconic Safaris',
  fullName: 'Iconic Safaris Tours & Travel',
  handle: '@wefoundurhappinesstravel',
  tagline: 'Short trips, hangouts, friendly matches & seasonal events in Uganda',
  phones: [
    { display: '0744 223 167', href: 'tel:0744223167' },
    { display: '0748 487 979', href: 'tel:0748487979' },
  ],
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAG-kRy6jlDlEoXFsb7gR0kh_Qaxf9puJ16sJr_-hKg9fCad4A3TZQWhyfgTQ1MKpiKcrdmZytOHgvjbl8EZ5P_RVxha2aIbnhlfUSGPvOTttgrvhncWWwqScgdfTs17psPlKtwYY1Sm3T6B4ZQf2KkvFAnXtzn9SjXT3NeXCsqq5ui07rG6f5YdgD4734Ava59e5Euvrja1Ac1oJ3dwzhzgcw_0XYumEDVa0Ny49zHrI8U6mq_ZheIZlg',
  heroImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBaC7o3WynZeViJjLKKgSkBUit3c7Be4jEpFFBFEq523F46AugytJGBKXa2dTXFJ-CEcTBYuk4JpelE9BE0fNlDulvHMKSqTglMYub8BRwzQ7h9b6UY8q-_aeNb1R9UAvc982HW4G_hC7jfW0f93dINupKjbPR6TPMFoLcBuA5vjSDivlIQvdqzs2vW-1f8IYR3ANKDYo8sdE5p8Z4dBGZbZxuqTLmGSrVkiuF_nAyLjBnKiqcHRpvK9kQ',
  heroImageAlt:
    'Lively golden-hour outdoor garden party and hangout in Kampala with warm string lights',
};

export const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    id: 'boxing-day-bonanza',
    title: 'Boxing Day Bonanza',
    scheduleHome: 'December 26 · Daytime',
    scheduleEvents: 'December 26 · 9:30 AM',
    locationHome: 'Entebbe',
    locationEvents: 'Entebbe Lakeside',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDluas6X94jy83NUefZDzzHb1xlESHtmW2yV1bQBorOFYQ1-MA3WxjvY0Qzwh0S7nNF40CAf1CatSuH_U8WiBZpAMGN70g8_-zZ6qHSo32EuLFtu6w5hBejW0YOLfsMES7z1iB5g4G0HwsyKK6ZzD5T_lHFEnSgdUM74zj58jk_MQ5cVLCkEhBtWl-GMPGUzqCpSPCMMGwSCIs-sLGznKazSAFO6U3l3eC9rgaubjagvZ0fA40blDhWUbk',
    alt: 'Sunny lakeside daytime hangout in Entebbe with wooden tables under green trees',
    descriptionHome:
      'A full-day lakeside hangout with good music, Nyama Choma, cold drinks, and group games. Return shuttle pickups run from Kampala CBD and Ntinda.',
    descriptionEvents:
      'Full-day lakeside gathering with Nyama Choma, DJ sets, board games, and beach volleyball. Return shuttles depart Kampala CBD (9:30 AM) and Ntinda (9:45 AM).',
    detailLeftLabel: 'Departure',
    detailLeftValue: '9:30 AM from Kampala',
    detailRightLabel: 'Vibe',
    detailRightValue: 'Lakeside · Food & Games',
    fees: [
      { label: 'Standard', amount: 'UGX 50,000', tone: 'neutral' },
      { label: 'Early', amount: 'UGX 35,000', tone: 'secondary' },
      { label: 'Couples', amount: 'UGX 85,000', tone: 'primary' },
    ],
    footerNoteHome: 'Group tables & solo passes',
    footerNoteEvents: 'Includes entry & games',
    ctaLabel: 'Inquire for Boxing Day',
    prefillValue: 'Boxing Day Bonanza',
  },
  {
    id: 'mada-madness',
    title: 'Mada Madness',
    scheduleHome: 'Seasonal Edition · Evening',
    scheduleEvents: 'Seasonal Edition · 4:00 PM',
    locationHome: 'Kampala',
    locationEvents: 'Kampala Courtyard',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCFKhoMYbYxvMv89rARUe7nX7NGqUSfDMVxvqF7HcnzMx_Qyggpbps7veWWrfLA7b_6GQ49x9jW3KTWNj5VioObZkc5nw33PDxQuPd8nhV_PJ7Jdtx4rNORgSZWzkF-3HJ6cmhZ8oV_mqC1IZKMNXknHZhzJn20xE1rNmXtb91-e5VvaF1zZDu_BR0UuPCAhqcfkxfrtY2SEGeoSQx6sqx4amRi_4_EuIwyAswcnsbOqnKnou7aMUYl3rMX',
    alt: 'Evening open-air courtyard party in Kampala lit with warm amber string lights',
    descriptionHome:
      'An open-air courtyard session built around live DJ sets, friendly banter, and a relaxed crowd. Show up early for warm food and stay till late.',
    descriptionEvents:
      'Open-air courtyard party with curated DJ sets, grill platters, and an easygoing crowd. Gates open at 4:00 PM; early passes hold priority entry before 7:00 PM.',
    detailLeftLabel: 'Gates Open',
    detailLeftValue: '4:00 PM till late',
    detailRightLabel: 'Vibe',
    detailRightValue: 'Courtyard Party · DJs',
    fees: [
      { label: 'Standard', amount: 'UGX 40,000', tone: 'neutral' },
      { label: 'Early', amount: 'UGX 25,000', tone: 'secondary' },
      { label: 'Couples', amount: 'UGX 70,000', tone: 'primary' },
    ],
    footerNoteHome: 'Early list & crew bookings',
    footerNoteEvents: 'Early list & crew tables',
    ctaLabel: 'Inquire for Mada Madness',
    prefillValue: 'Mada Madness',
  },
];

export const CREW_CATEGORIES: CrewCategoryCard[] = [
  {
    id: 'parties-hangouts',
    title: 'Parties & Hangouts',
    subtitle: 'Kampala & Entebbe weekend spots',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBIIalLJ4_qIL_CDw4fbHX0mpQ1ImO6mrAfBPYTRiMh6g8rSFWmR3fhMwE184tI2HGGZVIHvnes10BG9RcKASrDSNo17RzdicMebHxFA7ldbXiiZX_Vm43-UCegqRPdRVdY9fMveOqJmqY-7DJxlU6som9jQYwRYSdKv9Nbh_PxkgdzM_T-0l8Xx2VfgC_Hf4fTwgbCE6rTpUxYU1d1sgj2lJT7RPUrmkWSYEadwhKhf_hzALUCII6JIs7LCqbE',
    alt: 'Friends laughing and sharing drinks at an outdoor Kampala garden hangout',
    prefillValue: 'Parties & Hangouts',
  },
  {
    id: 'short-road-trips',
    title: 'Short Road & Day Trips',
    subtitle: 'Jinja, Mabira & Lake Mburo runs',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAN_CPbEKo2NQs15MMFHq4J6nIlr40ec_avCaGCFG1IKhyaUUPaPZaM14sK9hSBKun_D6-HAb8zOXPlhFGvDpATwk9Fgj06xvMClFRJ5-IFU-vhWhXDdUi0abFHv6lnDGES1ynwHyRmJoiPsLvD8Twul3yuEef6FgeGjeog5gOq7zvT_JHacsecB06_IjqauRL-wZhmOKi6OSCBhsCOt3w9y841zeVr06WKyZaPitSYA4_DOz6HEytt',
    alt: 'Scenic green Ugandan road overlooking the Nile river near Jinja',
    prefillValue: 'Short Road / Day Trip',
  },
  {
    id: 'group-linkups',
    title: 'Group & Custom Linkups',
    subtitle: 'Birthdays, offices & squad retreats',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQGhLfK6wK6i4WY4F88f-Vaa0aSZ2DKUbKy8wxxqUs8IcwolIrODpsW95wTc44m2Bi2K8Ei6DbvmUtUKHX2TfjVI1QMaBw5HvtdlBepXPpfTbXMSEC7mSE2r1q93rmVpeNIS_rKkKKDZ3RQBn11pOgQs5suL0wbcbH8G4A1iGFupnGPz8Jf5SoARFg9QZDKayrjY6EQBVHTvXr5AO3odbrmSCu0e7maIOXeDLJWmll04u1778CouweFQ8T',
    alt: 'Group of Ugandan friends enjoying an outdoor weekend retreat on green grass',
    prefillValue: 'Group & Custom Linkup',
  },
];

export const UPCOMING_TRIPS: UpcomingTripCard[] = [
  {
    id: 'jinja-nile',
    title: 'Jinja Nile Day Trip',
    description:
      'Round-trip van from Kampala, Source of the Nile boat stop, and riverside lunch.',
    category: 'trip',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB1PXpDbfUJC1KkAE0XWY3QfyQ_SlKZUCS-7qMybkJpHIjM1thIjEcQZhjiKk7q-rGaWXAcGViOQ0rwRZDHbyjgkrRDY_ADZvKWP_MS6_hW6KyIR1pEAI-eMW9InzNVD7HR3fF3S9yexlllsnxo1QOmvXY8Cg-X8GxAtoqXYwuEADROBr26QWhNIGqB4UcMLE5sTCLAAKcZOCvSa595iutd9IyUx6QFtbbg_vE-UaBvr2-POaX8X7Ckrg',
    alt: 'Nile river in Jinja Uganda with lush green banks',
    prefillValue: 'Jinja Nile Day Trip',
  },
  {
    id: 'mabira-falls',
    title: 'Mabira & Griffin Falls',
    description:
      'Guided forest walk, optional zip-lining, and a relaxed roadside roast.',
    category: 'trip',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCLEXYHm4BtTqbcQPmGmFcRJ0RxPniMwshzbSGI3EcGevAAebsQMXzR36LQmaZoigR4VPrG2QSnfkfavoZGFDeC_GullIk-VV1fmbqjs5hKPDdRhJujnvk63P9sjoUDz3GV8ezx4sR9qGaD1ZSLnoAYhC9pjZuUje9lmkXljCRTwLB5aCZj8yD6pgLY-JGwZVnTWZZhdOAkL0WA890JST0Tabj_RTfTmI3rSbFffDhwWt7auW_NenUqFMON',
    alt: 'Forest trail and waterfall in Mabira Forest Uganda',
    prefillValue: 'Mabira & Griffin Falls',
  },
  {
    id: 'five-aside-chill',
    title: '5-Aside & Sunset Chill',
    description:
      'Friendly 5-aside football kickabout followed by drinks and music by the lake.',
    category: 'hangout',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBOEH-Er98DNopS7IA6RGEvRPzR2Gh34TeV17x45wC_9Xaw1wrNEJWDMirO04YSxdEI7a6DziDawAMPeB2aXnyo9wYtuO6-4VOW_9ZV1kQ5KPlrQ046tvijlW_2EVC1muU2MQeF0FAj-itwRlAlfQ7_NoqbElE9HWkSfIpa9TDKnqZwSZkarHyUWw_sHtxRFhZii0gO_K6ZNsFSl3_C20Obad-zOiX-K51IuhdlongmosNO_9Wy8XorkxYK',
    alt: 'Friendly outdoor football match near Lake Victoria in Entebbe',
    prefillValue: '5-Aside & Sunset Chill',
  },
  {
    id: 'lake-mburo',
    title: 'Lake Mburo Weekend Escape',
    description:
      'Two-day safari van run with game drive, campfire dinner, and boat safari.',
    category: 'trip',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA4RJFUgJV8dJN8GxmVuCksvBAKJjeouWS_C2Yh2w5IRhqopDPvO-dSVeB85QMXwqVYf7t1gZIIit4LVP7jcxPTOFXAGTMuyJ_xUBuFrGCPZzlURzptkHuqE3XvpZ6_-giK2DFsnXPcPmdOdTyc2Dp02Vv8EHHDXSEmB929zcXuvxQHkFuVh_IgaAmJS9i1ahmXUJbqOMUGZ9ECCBiNbkevy_fWJi41SMVhJTbWPXnwEZZEnSyQEgzLUw',
    alt: 'Safari Land Cruiser on a savannah track in Lake Mburo National Park',
    prefillValue: 'Lake Mburo Weekend Escape',
  },
  {
    id: 'sipi-falls',
    title: 'Sipi Falls Day Hike',
    description:
      'Waterfall ridge hike, local coffee tour, and scenic highland views.',
    category: 'trip',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBR9TnnqR633CyZc3npG-bHMTJ7YVZtPDGKhQXsJME5gwwJzsPLWzSLuHXY__GD4Se6zyw50fUwVQ8fZmkHopq1ihz5ILNjR1CPDrqrrGvEmjT5wEaz0SVviZVCWnyVKkUgEJ3YzisfveRPbUnfDXBrInkvWHvTsZnHv7SuazXTQeRDVGW0yHHJBhew4uwTz6EmzvSsI-q-Jc3yStoI-lOC4VDhj8cqgnuAIekEZ9K1iczhvULZO4Aq4A',
    alt: 'Sipi Falls cascading down green cliffs in eastern Uganda',
    prefillValue: 'Sipi Falls Day Hike',
  },
  {
    id: 'kampala-games',
    title: 'Kampala Sunday Games',
    description:
      'Afternoon board games, grilled platters, and easygoing music in Kololo.',
    category: 'hangout',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAySYVGboRffKUaIy36DiyyT7ebqMPBEss5gPGV8kgmZFFO4za8pVc24SpJiAAfPeVA539NPw4K4jkZBehHJCJHgFAB-ZTGa-mUfoScpoXjHWaSAk8Gn03TGU0tVTKZskKaVHNxxFKVqsguJE6NQUvK6_qmRBH7_Oqtdqa_AyGgAIOmcbSo6FtbwGHuvN-AJqfSiqpcyqWk3VmiF1Ezci1ZnoxEcNFm3aqGcs9ibALy8N561GfE9QiJGIgF1g',
    alt: 'Friends playing board games and sharing food on a Kampala garden lawn',
    prefillValue: 'Kampala Sunday Games',
  },
];

export const HOME_INQUIRY_OPTIONS = [
  { value: 'Boxing Day Bonanza', label: 'Boxing Day Bonanza' },
  { value: 'Mada Madness', label: 'Mada Madness' },
  { value: 'Parties & Hangouts', label: 'Parties & Hangouts' },
  { value: 'Short Road / Day Trip', label: 'Short Road & Day Trip' },
  { value: 'Group & Custom Linkup', label: 'Group & Custom Linkup' },
];

export const EVENTS_INQUIRY_OPTIONS = [
  { value: 'Boxing Day Bonanza', label: 'Boxing Day Bonanza' },
  { value: 'Mada Madness', label: 'Mada Madness' },
  { value: 'Jinja Nile Day Trip', label: 'Jinja Nile Day Trip' },
  { value: 'Mabira & Griffin Falls', label: 'Mabira & Griffin Falls' },
  { value: '5-Aside & Sunset Chill', label: '5-Aside & Sunset Chill' },
  { value: 'Lake Mburo Weekend Escape', label: 'Lake Mburo Weekend Escape' },
  { value: 'Sipi Falls Day Hike', label: 'Sipi Falls Day Hike' },
  { value: 'Kampala Sunday Games', label: 'Kampala Sunday Games' },
];
