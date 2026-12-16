// ArcLens mock data — HK/Asia-Pacific art market focus
// All prices in HKD unless noted

export type Gallery = {
  id: string;
  name: string;
  city: string;
  country: string;
  region: "hk" | "asia" | "global";
  tier: 1 | 2 | 3; // 1 = mega-gallery, 2 = established, 3 = emerging
  website: string;
  artistIds: string[];
  founded: number;
  description: string;
};

export type AuctionResult = {
  date: string;
  house: string;
  title: string;
  estimate_low: number;
  estimate_high: number;
  hammer_price: number;
  currency: string;
};

export type NewsItem = {
  date: string;
  source: string;
  headline: string;
  sentiment: "positive" | "neutral" | "negative";
  url: string;
};

export type Artist = {
  id: string;
  name: string;
  nameZh?: string;
  nationality: string;
  born: number;
  died?: number;
  medium: string[];
  galleryIds: string[];
  primaryGalleryId: string;
  heatScore: number; // 0–100
  heatTrend: "rising" | "stable" | "cooling";
  bio: string;
  imageColor: string; // placeholder gradient color
  auctionResults: AuctionResult[];
  recentNews: NewsItem[];
  exhibitionCount2024: number;
  majorCollections: string[];
  priceHistory: { year: number; avgPrice: number }[];
};

export type Artwork = {
  id: string;
  artistId: string;
  title: string;
  titleZh?: string;
  year: number;
  medium: string;
  dimensions: string;
  purchasePrice: number;
  purchaseDate: string;
  purchaseSource: string;
  isPublic: boolean;
  estimatedValue?: number;
  imageColor: string;
  notes?: string;
};

export type Collector = {
  id: string;
  alias: string;
  location: string;
  bio: string;
  artworkIds: string[];
  joinedYear: number;
  focusAreas: string[];
  avatarColor: string;
};

// ─── GALLERIES ────────────────────────────────────────────────────────────────

export const galleries: Gallery[] = [
  {
    id: "lehmann-maupin-hk",
    name: "Lehmann Maupin",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 1,
    website: "lehmannmaupin.com",
    artistIds: ["hernan-bas", "tracey-emin", "lee-ufan", "liang-yuanwei"],
    founded: 1996,
    description: "International gallery with strong Asia program; Pedder Building.",
  },
  {
    id: "hauser-wirth-hk",
    name: "Hauser & Wirth",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 1,
    website: "hauserwirth.com",
    artistIds: ["rashid-johnson", "phyllida-barlow", "mark-bradford", "park-seo-bo"],
    founded: 1992,
    description: "Mega-gallery; H Queen's; major institutional footprint in HK.",
  },
  {
    id: "perrotin-hk",
    name: "Perrotin",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 1,
    website: "perrotin.com",
    artistIds: ["takashi-murakami", "jean-michel-othoniel", "kaws", "paola-pivi"],
    founded: 1990,
    description: "French mega-gallery; H Queen's; strong Asian collector base.",
  },
  {
    id: "ora-ora-hk",
    name: "Ora-Ora",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 2,
    website: "ora-ora.com",
    artistIds: ["cheung-yee", "lui-shou-kwan", "antonio-mak", "victor-wang"],
    founded: 2003,
    description: "Leading HK gallery specialising in modern Chinese and HK artists.",
  },
  {
    id: "blindspot-hk",
    name: "Blindspot Gallery",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 2,
    website: "blindspotgallery.com",
    artistIds: ["tang-kwok-hin", "wong-wai-yin", "tsang-kin-wah"],
    founded: 2010,
    description: "Contemporary photography and new media; leading local HK gallery.",
  },
  {
    id: "ben-brown-hk",
    name: "Ben Brown Fine Arts",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 2,
    website: "benbrownfinearts.com",
    artistIds: ["pat-steir", "mandy-el-sayegh", "tal-r"],
    founded: 2007,
    description: "Post-war and contemporary; Central.",
  },
  {
    id: "white-cube-hk",
    name: "White Cube",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 1,
    website: "whitecube.com",
    artistIds: ["damien-hirst", "doris-salcedo", "george-condo", "tracey-emin"],
    founded: 1993,
    description: "London mega-gallery; Pedder Building; second HK location 2024.",
  },
  {
    id: "simon-lee-hk",
    name: "Simon Lee Gallery",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 2,
    website: "simonleegallery.com",
    artistIds: ["flora-yukhnovich", "george-condo", "pae-white"],
    founded: 2002,
    description: "British-rooted gallery with growing Asia program.",
  },
  {
    id: "kukje-seoul",
    name: "Kukje Gallery",
    city: "Seoul",
    country: "South Korea",
    region: "asia",
    tier: 1,
    website: "kukjegallery.com",
    artistIds: ["park-seo-bo", "ha-chong-hyun", "kim-yong-ik", "lee-ufan"],
    founded: 1982,
    description: "Korea's leading contemporary gallery; Frieze Seoul anchor.",
  },
  {
    id: "tina-kim-ny",
    name: "Tina Kim Gallery",
    city: "New York",
    country: "United States",
    region: "global",
    tier: 2,
    website: "tinakimgallery.com",
    artistIds: ["kim-whanki", "yun-hyong-keun", "park-seo-bo", "haegue-yang"],
    founded: 2001,
    description: "Major force in bringing Korean modernism to global market.",
  },
  {
    id: "shugoarts-tokyo",
    name: "ShugoArts",
    city: "Tokyo",
    country: "Japan",
    region: "asia",
    tier: 2,
    website: "shugoarts.com",
    artistIds: ["kishio-suga", "mono-ha", "shimabuku"],
    founded: 2003,
    description: "Tokyo's key gallery for conceptual and Mono-ha practice.",
  },
  {
    id: "ota-fine-arts",
    name: "Ota Fine Arts",
    city: "Tokyo / Singapore / Shanghai",
    country: "Japan",
    region: "asia",
    tier: 2,
    website: "otafinearts.com",
    artistIds: ["yayoi-kusama", "hiroshi-sugimoto", "chiharu-shiota"],
    founded: 1992,
    description: "Primary dealer for Kusama; strong Asia-Pacific institutional relationships.",
  },
  {
    id: "empty-gallery-hk",
    name: "Empty Gallery",
    city: "Hong Kong",
    country: "Hong Kong",
    region: "hk",
    tier: 2,
    website: "emptygallery.com",
    artistIds: ["wade-guyton", "sterling-ruby", "michael-e-smith"],
    founded: 2014,
    description: "Underground HK gallery; rigorous program, loyal collector base.",
  },
  {
    id: "whitestone-hk",
    name: "Whitestone Gallery",
    city: "Hong Kong / Tokyo",
    country: "Japan",
    region: "asia",
    tier: 2,
    website: "whitestone-gallery.com",
    artistIds: ["yoshitomo-nara", "kazuo-shiraga", "shoichi-ida"],
    founded: 1965,
    description: "Tokyo institution; strong Gutai and postwar Japanese coverage.",
  },
  {
    id: "victoria-miro-london",
    name: "Victoria Miro",
    city: "London",
    country: "United Kingdom",
    region: "global",
    tier: 1,
    website: "victoria-miro.com",
    artistIds: ["yayoi-kusama", "chantal-joffe", "alice-neel"],
    founded: 1985,
    description: "London blue-chip; co-represents Kusama with Ota Fine Arts.",
  },
];

// ─── ARTISTS ──────────────────────────────────────────────────────────────────

export const artists: Artist[] = [
  {
    id: "yayoi-kusama",
    name: "Yayoi Kusama",
    nameZh: "草間彌生",
    nationality: "Japanese",
    born: 1929,
    medium: ["Painting", "Sculpture", "Installation"],
    galleryIds: ["ota-fine-arts", "victoria-miro-london"],
    primaryGalleryId: "ota-fine-arts",
    heatScore: 94,
    heatTrend: "stable",
    bio: "Kusama is the world's most visited living artist. Known for Infinity Rooms and polka-dot motifs, her work commands record auction prices. Tokyo-based, represented globally by Ota Fine Arts and Victoria Miro.",
    imageColor: "#ffeb3b",
    exhibitionCount2024: 12,
    majorCollections: ["Tate Modern", "MoMA", "National Museum of Modern Art Tokyo"],
    priceHistory: [
      { year: 2018, avgPrice: 28000000 },
      { year: 2019, avgPrice: 32000000 },
      { year: 2020, avgPrice: 25000000 },
      { year: 2021, avgPrice: 48000000 },
      { year: 2022, avgPrice: 72000000 },
      { year: 2023, avgPrice: 65000000 },
      { year: 2024, avgPrice: 70000000 },
    ],
    auctionResults: [
      {
        date: "2024-11-25",
        house: "Christie's Hong Kong",
        title: "Infinity-Nets (OPQR)",
        estimate_low: 55000000,
        estimate_high: 75000000,
        hammer_price: 82400000,
        currency: "HKD",
      },
      {
        date: "2024-05-31",
        house: "Sotheby's New York",
        title: "Pumpkin (Yellow)",
        estimate_low: 60000000,
        estimate_high: 80000000,
        hammer_price: 91500000,
        currency: "HKD",
      },
      {
        date: "2023-10-07",
        house: "Phillips Hong Kong",
        title: "Dots Obsession",
        estimate_low: 30000000,
        estimate_high: 45000000,
        hammer_price: 52300000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-11-10",
        source: "ArtForum",
        headline: "Kusama's New Infinity Room Debuts in Tokyo to Record Footfall",
        sentiment: "positive",
        url: "#",
      },
      {
        date: "2024-09-15",
        source: "Art Basel",
        headline: "Market Report: Kusama Works Dominate Asian Evening Sales",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "yoshitomo-nara",
    name: "Yoshitomo Nara",
    nameZh: "奈良美智",
    nationality: "Japanese",
    born: 1959,
    medium: ["Painting", "Drawing", "Sculpture"],
    galleryIds: ["whitestone-hk"],
    primaryGalleryId: "whitestone-hk",
    heatScore: 88,
    heatTrend: "rising",
    bio: "One of Japan's most internationally recognised artists. Nara's large-eyed children occupy a strange emotional register between innocence and menace. Market extremely strong in Asia.",
    imageColor: "#b3e5fc",
    exhibitionCount2024: 8,
    majorCollections: ["Guggenheim Bilbao", "San Francisco MoMA", "Benesse Art Site Naoshima"],
    priceHistory: [
      { year: 2018, avgPrice: 18000000 },
      { year: 2019, avgPrice: 22000000 },
      { year: 2020, avgPrice: 30000000 },
      { year: 2021, avgPrice: 55000000 },
      { year: 2022, avgPrice: 48000000 },
      { year: 2023, avgPrice: 52000000 },
      { year: 2024, avgPrice: 61000000 },
    ],
    auctionResults: [
      {
        date: "2024-10-05",
        house: "Sotheby's Hong Kong",
        title: "Miss Moonlight",
        estimate_low: 50000000,
        estimate_high: 70000000,
        hammer_price: 78600000,
        currency: "HKD",
      },
      {
        date: "2024-04-20",
        house: "Ravenel",
        title: "Knife Behind Back",
        estimate_low: 25000000,
        estimate_high: 35000000,
        hammer_price: 41200000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-10-20",
        source: "SCMP Arts",
        headline: "Nara's Late Paintings Reach New Price Ceiling at Sotheby's HK",
        sentiment: "positive",
        url: "#",
      },
      {
        date: "2024-07-01",
        source: "Artnet News",
        headline: "Nara Retrospective Touring Asia Breaks Attendance Records",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "park-seo-bo",
    name: "Park Seo-bo",
    nameZh: "朴栖甫",
    nationality: "Korean",
    born: 1931,
    died: 2023,
    medium: ["Painting"],
    galleryIds: ["kukje-seoul", "hauser-wirth-hk", "tina-kim-ny"],
    primaryGalleryId: "hauser-wirth-hk",
    heatScore: 82,
    heatTrend: "rising",
    bio: "Founder of Korean Dansaekhwa (monochrome painting) movement. Park passed in 2023, triggering significant market revaluation. Estate handled by Hauser & Wirth.",
    imageColor: "#e8e0d8",
    exhibitionCount2024: 15,
    majorCollections: ["National Museum of Modern and Contemporary Art Korea", "Guggenheim"],
    priceHistory: [
      { year: 2018, avgPrice: 2800000 },
      { year: 2019, avgPrice: 3200000 },
      { year: 2020, avgPrice: 3600000 },
      { year: 2021, avgPrice: 5800000 },
      { year: 2022, avgPrice: 7200000 },
      { year: 2023, avgPrice: 12000000 },
      { year: 2024, avgPrice: 18500000 },
    ],
    auctionResults: [
      {
        date: "2024-11-30",
        house: "Seoul Auction",
        title: "Écriture No. 071022",
        estimate_low: 15000000,
        estimate_high: 20000000,
        hammer_price: 24800000,
        currency: "HKD",
      },
      {
        date: "2024-05-18",
        house: "Christie's Hong Kong",
        title: "Écriture No. 230727",
        estimate_low: 12000000,
        estimate_high: 18000000,
        hammer_price: 21300000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-11-05",
        source: "ArtForum",
        headline: "Post-Mortem Market: Dansaekhwa Prices Double After Park Seo-bo Estate Announcement",
        sentiment: "positive",
        url: "#",
      },
      {
        date: "2024-09-20",
        source: "Art Basel",
        headline: "Hauser & Wirth to Mount Career Retrospective of Park Seo-bo in 2025",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "lee-ufan",
    name: "Lee Ufan",
    nameZh: "李禹煥",
    nationality: "Korean / Japanese",
    born: 1936,
    medium: ["Painting", "Sculpture", "Installation"],
    galleryIds: ["lehmann-maupin-hk", "kukje-seoul"],
    primaryGalleryId: "lehmann-maupin-hk",
    heatScore: 76,
    heatTrend: "stable",
    bio: "Philosopher-artist and leader of Japan's Mono-ha movement. Lee Ufan Museum in Naoshima designed by Tadao Ando. Market anchored by institutional validation and rarity.",
    imageColor: "#b0bec5",
    exhibitionCount2024: 6,
    majorCollections: ["Lee Ufan Museum Naoshima", "Guggenheim Bilbao", "Tate Modern"],
    priceHistory: [
      { year: 2018, avgPrice: 5500000 },
      { year: 2019, avgPrice: 6200000 },
      { year: 2020, avgPrice: 5800000 },
      { year: 2021, avgPrice: 8400000 },
      { year: 2022, avgPrice: 9100000 },
      { year: 2023, avgPrice: 8800000 },
      { year: 2024, avgPrice: 9400000 },
    ],
    auctionResults: [
      {
        date: "2024-10-12",
        house: "Poly Auction Hong Kong",
        title: "From Line No. 780107",
        estimate_low: 7000000,
        estimate_high: 10000000,
        hammer_price: 11200000,
        currency: "HKD",
      },
      {
        date: "2024-04-02",
        house: "Sotheby's Hong Kong",
        title: "Dialogue — Silence No. 020901",
        estimate_low: 8000000,
        estimate_high: 12000000,
        hammer_price: 9800000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-08-10",
        source: "ArtForum",
        headline: "Lee Ufan Retrospective Opens at Centre Pompidou-Metz",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "flora-yukhnovich",
    name: "Flora Yukhnovich",
    nationality: "British",
    born: 1990,
    medium: ["Painting"],
    galleryIds: ["simon-lee-hk"],
    primaryGalleryId: "simon-lee-hk",
    heatScore: 71,
    heatTrend: "rising",
    bio: "One of the most discussed painters of her generation. Yukhnovich's rococo-inflected abstractions have broken records for her age cohort. Strong Asian collector interest since 2022.",
    imageColor: "#f8bbd0",
    exhibitionCount2024: 5,
    majorCollections: ["Dallas Museum of Art", "Private EU collections"],
    priceHistory: [
      { year: 2020, avgPrice: 450000 },
      { year: 2021, avgPrice: 1800000 },
      { year: 2022, avgPrice: 5200000 },
      { year: 2023, avgPrice: 6800000 },
      { year: 2024, avgPrice: 7400000 },
    ],
    auctionResults: [
      {
        date: "2024-10-02",
        house: "Phillips London",
        title: "I'll Have What She's Having",
        estimate_low: 5000000,
        estimate_high: 7000000,
        hammer_price: 8900000,
        currency: "HKD",
      },
      {
        date: "2024-02-29",
        house: "Sotheby's London",
        title: "Venus at the Forge",
        estimate_low: 4500000,
        estimate_high: 6500000,
        hammer_price: 7100000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-10-14",
        source: "Artnet News",
        headline: "Flora Yukhnovich's New Paintings Sell Out at Simon Lee Before Opening",
        sentiment: "positive",
        url: "#",
      },
      {
        date: "2024-06-05",
        source: "ArtForum",
        headline: "Simon Lee Expands HK Program, Yukhnovich Show Planned for 2025",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "takashi-murakami",
    name: "Takashi Murakami",
    nameZh: "村上隆",
    nationality: "Japanese",
    born: 1962,
    medium: ["Painting", "Sculpture", "NFT", "Film"],
    galleryIds: ["perrotin-hk"],
    primaryGalleryId: "perrotin-hk",
    heatScore: 85,
    heatTrend: "stable",
    bio: "Creator of Superflat theory; straddles fine art and pop culture. Major collaborations with Louis Vuitton and Billie Eilish. Perrotin Hong Kong key Asian venue.",
    imageColor: "#ff9800",
    exhibitionCount2024: 10,
    majorCollections: ["MoMA", "Broad Foundation", "Louis Vuitton Foundation"],
    priceHistory: [
      { year: 2018, avgPrice: 8000000 },
      { year: 2019, avgPrice: 9500000 },
      { year: 2020, avgPrice: 7200000 },
      { year: 2021, avgPrice: 15000000 },
      { year: 2022, avgPrice: 12000000 },
      { year: 2023, avgPrice: 11500000 },
      { year: 2024, avgPrice: 13200000 },
    ],
    auctionResults: [
      {
        date: "2024-11-15",
        house: "Christie's Hong Kong",
        title: "Tan Tan Bo",
        estimate_low: 10000000,
        estimate_high: 15000000,
        hammer_price: 17800000,
        currency: "HKD",
      },
      {
        date: "2024-05-10",
        house: "Sotheby's New York",
        title: "And Then, And Then And Then And Then And Then (Blue)",
        estimate_low: 8000000,
        estimate_high: 12000000,
        hammer_price: 14500000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-11-01",
        source: "SCMP Arts",
        headline: "Murakami's Retrospective at Perrotin Paris Draws 80,000 Visitors",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "liang-yuanwei",
    name: "Liang Yuanwei",
    nameZh: "梁遠葦",
    nationality: "Chinese",
    born: 1977,
    medium: ["Painting"],
    galleryIds: ["lehmann-maupin-hk"],
    primaryGalleryId: "lehmann-maupin-hk",
    heatScore: 68,
    heatTrend: "rising",
    bio: "Beijing-based painter known for meticulously layered fabric studies. One of China's most critically serious emerging-to-mid-career painters. Gaining traction with international curators.",
    imageColor: "#ce93d8",
    exhibitionCount2024: 4,
    majorCollections: ["M+ Museum Hong Kong", "UCCA Beijing"],
    priceHistory: [
      { year: 2019, avgPrice: 380000 },
      { year: 2020, avgPrice: 420000 },
      { year: 2021, avgPrice: 980000 },
      { year: 2022, avgPrice: 1500000 },
      { year: 2023, avgPrice: 2200000 },
      { year: 2024, avgPrice: 3100000 },
    ],
    auctionResults: [
      {
        date: "2024-09-28",
        house: "Poly Auction Beijing",
        title: "Untitled (Blue Fabric No. 7)",
        estimate_low: 2500000,
        estimate_high: 3500000,
        hammer_price: 4200000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-10-02",
        source: "ArtForum",
        headline: "Liang Yuanwei Included in Venice Biennale China Pavilion 2025 Shortlist",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "tsang-kin-wah",
    name: "Tsang Kin-Wah",
    nameZh: "曾建華",
    nationality: "Hong Kong",
    born: 1976,
    medium: ["Video", "Installation", "Text Art"],
    galleryIds: ["blindspot-hk"],
    primaryGalleryId: "blindspot-hk",
    heatScore: 62,
    heatTrend: "rising",
    bio: "Represented Hong Kong at the 2015 Venice Biennale. Known for dense text-based installations that consume entire gallery spaces with philosophical and spiritual language.",
    imageColor: "#1a237e",
    exhibitionCount2024: 3,
    majorCollections: ["M+ Museum Hong Kong", "Singapore Art Museum"],
    priceHistory: [
      { year: 2018, avgPrice: 120000 },
      { year: 2019, avgPrice: 150000 },
      { year: 2020, avgPrice: 130000 },
      { year: 2021, avgPrice: 280000 },
      { year: 2022, avgPrice: 420000 },
      { year: 2023, avgPrice: 580000 },
      { year: 2024, avgPrice: 720000 },
    ],
    auctionResults: [
      {
        date: "2024-06-15",
        house: "Bonhams Hong Kong",
        title: "The Infinite Nothing — Study",
        estimate_low: 500000,
        estimate_high: 700000,
        hammer_price: 820000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-09-10",
        source: "SCMP Arts",
        headline: "Tsang Kin-Wah New Commission Opens at M+ West Gallery",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "chiharu-shiota",
    name: "Chiharu Shiota",
    nameZh: "塩田千春",
    nationality: "Japanese / German",
    born: 1972,
    medium: ["Installation", "Performance", "Drawing"],
    galleryIds: ["ota-fine-arts"],
    primaryGalleryId: "ota-fine-arts",
    heatScore: 78,
    heatTrend: "rising",
    bio: "Berlin-based artist known for vast thread installations that fill entire museum spaces. Represented Japan at Venice Biennale 2015. Rapidly growing collector base in Asia.",
    imageColor: "#b71c1c",
    exhibitionCount2024: 9,
    majorCollections: ["Mori Art Museum", "Kunstmuseum Wolfsburg"],
    priceHistory: [
      { year: 2019, avgPrice: 350000 },
      { year: 2020, avgPrice: 420000 },
      { year: 2021, avgPrice: 980000 },
      { year: 2022, avgPrice: 1600000 },
      { year: 2023, avgPrice: 2400000 },
      { year: 2024, avgPrice: 3200000 },
    ],
    auctionResults: [
      {
        date: "2024-10-18",
        house: "Sotheby's Hong Kong",
        title: "In Silence (Thread Drawing No. 4)",
        estimate_low: 2000000,
        estimate_high: 3000000,
        hammer_price: 3800000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-11-08",
        source: "ArtForum",
        headline: "Shiota's Solo Retrospective at Mori Art Museum Sells Out All Advance Tickets",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
  {
    id: "mark-bradford",
    name: "Mark Bradford",
    nationality: "American",
    born: 1961,
    medium: ["Painting", "Installation"],
    galleryIds: ["hauser-wirth-hk"],
    primaryGalleryId: "hauser-wirth-hk",
    heatScore: 73,
    heatTrend: "stable",
    bio: "Los Angeles artist known for large-scale works made from reclaimed billboard paper. Represented US at Venice Biennale 2017. Strong secondary market in Asia.",
    imageColor: "#4e342e",
    exhibitionCount2024: 5,
    majorCollections: ["Broad Foundation", "Museum of Contemporary Art LA", "Tate Modern"],
    priceHistory: [
      { year: 2018, avgPrice: 25000000 },
      { year: 2019, avgPrice: 28000000 },
      { year: 2020, avgPrice: 22000000 },
      { year: 2021, avgPrice: 35000000 },
      { year: 2022, avgPrice: 32000000 },
      { year: 2023, avgPrice: 30000000 },
      { year: 2024, avgPrice: 31000000 },
    ],
    auctionResults: [
      {
        date: "2024-05-15",
        house: "Christie's New York",
        title: "Let's Walk to the Middle of the Ocean",
        estimate_low: 25000000,
        estimate_high: 35000000,
        hammer_price: 38200000,
        currency: "HKD",
      },
    ],
    recentNews: [
      {
        date: "2024-04-10",
        source: "ArtForum",
        headline: "Mark Bradford Wins Art21 Award for Social Practice",
        sentiment: "positive",
        url: "#",
      },
    ],
  },
];

// ─── ARTWORKS (Demo collection) ───────────────────────────────────────────────

export const artworks: Artwork[] = [
  {
    id: "aw-001",
    artistId: "park-seo-bo",
    title: "Écriture No. 211130",
    year: 2021,
    medium: "Hanji and pencil on canvas",
    dimensions: "80 × 100 cm",
    purchasePrice: 3200000,
    purchaseDate: "2022-03-15",
    purchaseSource: "Kukje Gallery, Seoul",
    isPublic: true,
    estimatedValue: 7800000,
    imageColor: "#d7ccc8",
    notes: "Acquired at Art Basel Hong Kong 2022. Certificate of authenticity from Kukje.",
  },
  {
    id: "aw-002",
    artistId: "tsang-kin-wah",
    title: "The Sixth Seal (Study)",
    year: 2019,
    medium: "Vinyl text on paper",
    dimensions: "60 × 90 cm",
    purchasePrice: 280000,
    purchaseDate: "2020-07-22",
    purchaseSource: "Blindspot Gallery, Hong Kong",
    isPublic: true,
    estimatedValue: 650000,
    imageColor: "#1a237e",
    notes: "Related to 2015 Venice Biennale installation.",
  },
  {
    id: "aw-003",
    artistId: "flora-yukhnovich",
    title: "Soft Machines",
    year: 2022,
    medium: "Oil on canvas",
    dimensions: "120 × 150 cm",
    purchasePrice: 4800000,
    purchaseDate: "2023-01-10",
    purchaseSource: "Simon Lee Gallery, Hong Kong",
    isPublic: false,
    estimatedValue: 7200000,
    imageColor: "#f8bbd0",
  },
  {
    id: "aw-004",
    artistId: "chiharu-shiota",
    title: "Connected to Life (Drawing No. 12)",
    year: 2020,
    medium: "Thread on canvas",
    dimensions: "50 × 70 cm",
    purchasePrice: 580000,
    purchaseDate: "2021-09-05",
    purchaseSource: "Ota Fine Arts, Tokyo",
    isPublic: true,
    estimatedValue: 2100000,
    imageColor: "#b71c1c",
  },
  {
    id: "aw-005",
    artistId: "liang-yuanwei",
    title: "Unnamed Cloth Study (Grey)",
    year: 2023,
    medium: "Oil on linen",
    dimensions: "90 × 70 cm",
    purchasePrice: 1800000,
    purchaseDate: "2023-11-18",
    purchaseSource: "Lehmann Maupin, Hong Kong",
    isPublic: true,
    estimatedValue: 3100000,
    imageColor: "#ce93d8",
  },
];

// ─── COLLECTORS ───────────────────────────────────────────────────────────────

export const collectors: Collector[] = [
  {
    id: "collector-alpha",
    alias: "Collector A",
    location: "Hong Kong",
    bio: "Focused on Korean Dansaekhwa and emerging HK artists. Collecting since 2018.",
    artworkIds: ["aw-001", "aw-002", "aw-004", "aw-005"],
    joinedYear: 2023,
    focusAreas: ["Korean Dansaekhwa", "Hong Kong Contemporary", "Japanese Thread Art"],
    avatarColor: "#c9a96e",
  },
  {
    id: "collector-beta",
    alias: "Collector B",
    location: "Singapore",
    bio: "Contemporary painting specialist. Strong interest in emerging European painters with Asian market traction.",
    artworkIds: ["aw-003"],
    joinedYear: 2023,
    focusAreas: ["Contemporary Painting", "Emerging European"],
    avatarColor: "#7c6cff",
  },
  {
    id: "collector-gamma",
    alias: "Collector C",
    location: "Hong Kong",
    bio: "Long-term collector of Japanese postwar and Mono-ha. Building out Korean modernism holdings.",
    artworkIds: ["aw-001", "aw-003"],
    joinedYear: 2023,
    focusAreas: ["Japanese Postwar", "Korean Modernism", "Mono-ha"],
    avatarColor: "#4ecdc4",
  },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

export function getArtistById(id: string): Artist | undefined {
  return artists.find((a) => a.id === id);
}

export function getGalleryById(id: string): Gallery | undefined {
  return galleries.find((g) => g.id === id);
}

export function getGalleriesByArtist(artistId: string): Gallery[] {
  return galleries.filter((g) => g.artistIds.includes(artistId));
}

export function getArtistsByGallery(galleryId: string): Artist[] {
  const gallery = getGalleryById(galleryId);
  if (!gallery) return [];
  return artists.filter((a) => gallery.artistIds.includes(a.id));
}

export function getArtworkById(id: string): Artwork | undefined {
  return artworks.find((a) => a.id === id);
}

export function getArtworksByCollector(collectorId: string): Artwork[] {
  const collector = collectors.find((c) => c.id === collectorId);
  if (!collector) return [];
  return artworks.filter((a) => collector.artworkIds.includes(a.id));
}

export function getCollectorById(id: string): Collector | undefined {
  return collectors.find((c) => c.id === id);
}

export function formatHKD(amount: number): string {
  if (amount >= 1000000) {
    return `HKD ${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `HKD ${(amount / 1000).toFixed(0)}K`;
  }
  return `HKD ${amount.toLocaleString()}`;
}

export function getHeatColor(score: number): string {
  if (score >= 85) return "#ff6b35";
  if (score >= 70) return "#f59e0b";
  if (score >= 55) return "#10b981";
  return "#6b7280";
}

export function getTrendArrow(trend: Artist["heatTrend"]): string {
  if (trend === "rising") return "↑";
  if (trend === "cooling") return "↓";
  return "→";
}

// Graph data for Cytoscape
export function buildGraphData() {
  const nodes: { data: { id: string; label: string; type: string; color: string; score?: number } }[] = [];
  const edges: { data: { id: string; source: string; target: string } }[] = [];

  galleries.forEach((g) => {
    nodes.push({
      data: {
        id: g.id,
        label: g.name,
        type: "gallery",
        color: g.region === "hk" ? "#c9a96e" : g.region === "asia" ? "#7c6cff" : "#4ecdc4",
      },
    });
  });

  artists.forEach((a) => {
    nodes.push({
      data: {
        id: a.id,
        label: a.nameZh ? `${a.name}\n${a.nameZh}` : a.name,
        type: "artist",
        color: a.imageColor,
        score: a.heatScore,
      },
    });
    a.galleryIds.forEach((gid) => {
      edges.push({
        data: {
          id: `${a.id}--${gid}`,
          source: gid,
          target: a.id,
        },
      });
    });
  });

  return { nodes, edges };
}
