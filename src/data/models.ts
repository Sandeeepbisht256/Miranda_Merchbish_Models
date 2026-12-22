import { Division, PlateTone, Region, TalentProfile } from '../types/talent';
import photoManifest from './photoManifest.json';

type PhotoEntry = { src: string; sourcePage: string };
const PHOTO_MAP = photoManifest as Record<string, PhotoEntry>;

const TONES: PlateTone[] = ['obsidian', 'alabaster', 'silver', 'stone', 'slate', 'graphite'];
const PATTERNS: TalentProfile['platePattern'][] = [
  'arch',
  'frame',
  'crosshair',
  'split',
  'column',
  'horizon',
];

function cmToFeetInches(cm: number): string {
  const totalInches = cm / 2.54;
  let feet = Math.floor(totalInches / 12);
  let inches = Math.round(totalInches - feet * 12);
  if (inches === 12) {
    feet += 1;
    inches = 0;
  }
  return `${cm} cm / ${feet}'${inches}"`;
}

function makeMonogram(name: string): string {
  const cleaned = name
    .replace(/•/g, ' ')
    .replace(/Author\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function withPhoto(profile: TalentProfile): TalentProfile {
  const entry = PHOTO_MAP[profile.id];
  if (!entry) return profile;
  return {
    ...profile,
    photoUrl: entry.src,
    photoSourceUrl: entry.sourcePage,
  };
}

const RAW_FEATURED_PROFILES: TalentProfile[] = [
  {
    id: 'sandeep-bisht',
    archiveNumber: '001',
    name: 'Author Sandeep Bisht',
    monogram: 'SB',
    roleLabel: 'Author / Public Profile',
    division: 'Authors & Creators',
    nationality: 'Indian',
    origin: 'Delhi, India · Uttarakhand',
    region: 'Asia-Pacific',
    heightCm: null,
    heightLabel: 'Author Profile',
    hair: 'Black',
    eyes: 'Dark Brown',
    representation: 'Miranda Merchbish Cultural Desk · Public Profile',
    featured: true,
    externalUrl: 'https://share.google/4ODGIFuA8ctGeWuIq',
    externalLabel: 'View Author Profile',
    instagramUrl: 'https://www.instagram.com/sandy41bisht/',
    handle: '@sandy41bisht',
    photoUrl: '/assets/aistudio/Sandeep_Bisht_Paramount2_2_7e3b52b4.jpg',
    plateTone: 'obsidian',
    platePattern: 'frame',
    bio: 'Indian author, artist, and multidisciplinary writer born March 12, 1999 in Delhi with roots in Uttarakhand. His published catalogue spans cosmology, ancient time philosophy, astrophysics, and technical programming guides.',
    highlights: [
      'The Endless Universe Time & Gods',
      'The Inter Galactic Ancient',
      'Astronomy With Reality',
      'Nuclear Radiation & Fission',
      'Galaxy Structure and Evolution',
      'React.js & Java: Programming Guide',
    ],
    bookingMarkets: ['Speaking', 'Brand Collaborations', 'Editorial Features', 'Literary Events'],
  },
  {
    id: 'valentina-sampaio',
    archiveNumber: '002',
    name: 'Valentina Sampaio',
    monogram: 'VS',
    roleLabel: 'Supermodel & Actress',
    division: 'Editorial',
    nationality: 'Brazilian',
    origin: 'Aquiraz, Ceará, Brazil',
    region: 'Americas',
    heightCm: 177,
    heightLabel: `177 cm / 5'9½"`,
    hair: 'Brown',
    eyes: 'Green / Hazel',
    representation: 'The Lions (NY) · Women (Paris) · Elite Milan · Premier London',
    featured: true,
    externalUrl: 'https://share.google/3GT2RaS9dEe1EAR6f',
    externalLabel: 'View Model Profile',
    handle: '@valentts',
    photoUrl: '/assets/models/valentina-sampaio.jpg',
    plateTone: 'alabaster',
    platePattern: 'arch',
    bio: 'Trailblazing Brazilian supermodel and actress (born December 10, 1996) who reshaped global fashion representation. First openly transgender model to cover Vogue Paris, appear in the Sports Illustrated Swimsuit Issue, and walk the Victoria’s Secret Fashion Show.',
    highlights: [
      'Vogue Paris Cover (2017)',
      'Victoria’s Secret Fashion Show (2024)',
      'Sports Illustrated Swimsuit (2020)',
      'L’Oréal Paris Spokesperson',
      'Dior, Balmain, Giorgio Armani',
      'Moschino & Marc Jacobs Campaigns',
    ],
    bookingMarkets: ['Paris', 'New York', 'Milan', 'London', 'São Paulo'],
  },
  {
    id: 'liv-pocket-rocket',
    archiveNumber: '003',
    name: 'Liv • Pocket Rocket',
    monogram: 'LP',
    roleLabel: 'Petite Model & Presenter',
    division: 'Petite',
    nationality: 'International',
    origin: 'Digital Fashion, Beauty & Fitness',
    region: 'Global',
    heightCm: 147,
    heightLabel: `147 cm / 4'10"`,
    hair: 'Blonde',
    eyes: 'Blue',
    representation: 'Digital Partnerships · linktr.ee/livpocketrocket',
    featured: true,
    externalUrl: 'https://www.instagram.com/liv_pocketrocket/',
    externalLabel: 'Open Instagram',
    handle: '@liv_pocketrocket',
    photoUrl: '/assets/models/liv-pocket-rocket.jpg',
    plateTone: 'slate',
    platePattern: 'split',
    bio: 'High-energy 4\'10" petite model, presenter, and creator covering fashion, fitness, beauty, and behind-the-scenes modeling culture. Published editorial talent featured on Malvie and Uncover magazine covers.',
    highlights: [
      '4\'10" Petite Model & Presenter',
      'Malvie Magazine — Rêve en Équilibre',
      'Uncover Magazine Cover Feature',
      'Fashion, Fitness, Beauty & BTS',
    ],
    bookingMarkets: ['Digital Campaigns', 'Petite Lookbooks', 'Activewear', 'Social Reels'],
  },
  {
    id: 'naomi-campbell',
    archiveNumber: '004',
    name: 'Naomi Campbell',
    monogram: 'NC',
    roleLabel: 'Global Supermodel Icon',
    division: 'Icons',
    nationality: 'British',
    origin: 'Streatham, London, United Kingdom',
    region: 'Europe',
    heightCm: 178,
    heightLabel: `178 cm / 5'10"`,
    hair: 'Black',
    eyes: 'Dark Brown',
    representation: 'International Icon Booking · London / Paris / New York',
    featured: true,
    externalUrl: 'https://share.google/GysLJewxFBuHEUbYY',
    externalLabel: 'View Model Profile',
    plateTone: 'graphite',
    platePattern: 'column',
    bio: 'One of the original "Big Six" supermodels and a towering cultural figure across four decades of couture. First Black model to cover French Vogue and Time magazine, honored with a solo retrospective at London’s Victoria and Albert Museum.',
    highlights: [
      'First Black Model on French Vogue (1988)',
      'Time Magazine Cover (1991)',
      'V&A Retrospective: Naomi: In Fashion',
      'Versace, Chanel, Yves Saint Laurent',
      'Ralph Lauren & Alexander McQueen',
      'Producer & Host, The Face',
    ],
    bookingMarkets: ['London', 'Paris', 'Milan', 'New York', 'Global Campaigns'],
  },
  {
    id: 'andreja-pejic',
    archiveNumber: '005',
    name: 'Andreja Pejić',
    monogram: 'AP',
    roleLabel: 'Runway Model & Actress',
    division: 'Runway',
    nationality: 'Australian',
    origin: 'Tuzla, Bosnia · Melbourne, Australia',
    region: 'Asia-Pacific',
    heightCm: 185,
    heightLabel: `185 cm / 6'1"`,
    hair: 'Blonde',
    eyes: 'Green',
    representation: 'New York · Paris · Melbourne',
    featured: true,
    externalUrl: 'https://share.google/A0gWt18kyWkhLUa0q',
    externalLabel: 'View Model Profile',
    plateTone: 'silver',
    platePattern: 'crosshair',
    bio: 'Pioneering Australian fashion model and actress celebrated for breaking gender boundaries on Paris couture runways. Walked both menswear and womenswear shows for Jean-Paul Gaultier and became the first openly transgender model profiled by American Vogue.',
    highlights: [
      'Jean-Paul Gaultier Menswear & Couture (2011)',
      'Marc Jacobs Paris Runway',
      'American Vogue Feature Profile (2014)',
      'Elle, Harper’s Bazaar, L’Officiel, GQ',
      'David Bowie: The Stars (Are Out Tonight)',
    ],
    bookingMarkets: ['Paris', 'New York', 'London', 'Sydney', 'Melbourne'],
  },
  {
    id: 'hunter-schafer',
    archiveNumber: '006',
    name: 'Hunter Schafer',
    monogram: 'HS',
    roleLabel: 'Editorial Model, Actress & Artist',
    division: 'Editorial',
    nationality: 'American',
    origin: 'Trenton, NJ · Raleigh, NC, USA',
    region: 'Americas',
    heightCm: 178,
    heightLabel: `178 cm / 5'10"`,
    hair: 'Blonde',
    eyes: 'Blue',
    representation: 'Elite Model Management · New York / Los Angeles',
    featured: true,
    externalUrl: 'https://share.google/mFJ6CUGX3HIUNjNY7',
    externalLabel: 'View Model Profile',
    plateTone: 'stone',
    platePattern: 'horizon',
    bio: 'American fashion model, actress, visual artist, and activist. A defining high-fashion face for Prada, Dior, Miu Miu, and Mugler alongside acclaimed leading performances in HBO’s Euphoria, Cuckoo, and Kinds of Kindness.',
    highlights: [
      'Prada, Dior, Gucci & Miu Miu Runways',
      'Mugler Angel Fragrance Campaign',
      'Shiseido Makeup Global Ambassador',
      'Rick Owens & Maison Margiela',
      'HBO Euphoria — Lead & Co-Writer',
      'The Hunger Games & Kinds of Kindness',
    ],
    bookingMarkets: ['New York', 'Los Angeles', 'Paris', 'Milan', 'Tokyo'],
  },
];

// Compact tuple for 100 additional genuine global fashion models
type ModelTuple = [
  name: string,
  nationality: string,
  origin: string,
  region: Region,
  division: Division,
  heightCm: number,
  hair: string,
  eyes: string,
  roleLabel: string,
  highlights: string[],
  agency: string
];

const ADDITIONAL_MODELS_DATA: ModelTuple[] = [
  // Icons & Supermodels (30)
  ['Kate Moss', 'British', 'Croydon, London, UK', 'Europe', 'Icons', 170, 'Blonde', 'Hazel', 'Supermodel Icon', ['Calvin Klein', 'Burberry', 'British Vogue (40+ covers)', 'Alexander McQueen'], 'Kate Moss Agency · London'],
  ['Cindy Crawford', 'American', 'DeKalb, Illinois, USA', 'Americas', 'Icons', 175, 'Brown', 'Brown', 'Supermodel Icon', ['Pepsi Campaign', 'Omega Watches', 'Revlon', 'Versace'], 'IMG Models · New York'],
  ['Linda Evangelista', 'Canadian', 'St. Catharines, Ontario', 'Americas', 'Icons', 177, 'Brown', 'Green', 'Supermodel Icon', ['Vogue Italia', 'Versace', 'Chanel', 'Prada'], 'DNA Model Management'],
  ['Christy Turlington', 'American', 'Walnut Creek, California', 'Americas', 'Icons', 178, 'Brown', 'Hazel', 'Supermodel Icon', ['Calvin Klein Eternity', 'Maybelline', 'Metropolitan Museum', 'Chanel'], 'Ford Models · New York'],
  ['Claudia Schiffer', 'German', 'Rheinberg, Germany', 'Europe', 'Icons', 180, 'Blonde', 'Blue', 'Supermodel Icon', ['Chanel Muse', 'Guess', 'Dolce & Gabbana', 'Versace'], 'd’management · London'],
  ['Gisele Bündchen', 'Brazilian', 'Horizontina, Rio Grande do Sul', 'Americas', 'Icons', 180, 'Light Brown', 'Blue', 'Supermodel Icon', ['Chanel No. 5', 'Dolce & Gabbana', 'Balenciaga', 'Louis Vuitton'], 'IMG Models · New York'],
  ['Adriana Lima', 'Brazilian', 'Salvador, Bahia, Brazil', 'Americas', 'Icons', 178, 'Dark Brown', 'Blue', 'Supermodel & Campaign Face', ['Victoria’s Secret', 'Maybelline', 'Versace', 'Marc Jacobs'], 'The Society Management'],
  ['Alessandra Ambrosio', 'Brazilian', 'Erechim, Brazil', 'Americas', 'Commercial', 176, 'Brown', 'Brown', 'Campaign & Runway Model', ['Victoria’s Secret', 'Balmain', 'Bvlgari', 'Omega'], 'CAA Fashion'],
  ['Heidi Klum', 'German-American', 'Bergisch Gladbach, Germany', 'Europe', 'Icons', 176, 'Blonde', 'Hazel', 'Supermodel & Host', ['Sports Illustrated Swimsuit', 'Victoria’s Secret', 'Germany’s Next Topmodel'], 'IMG Models'],
  ['Tyra Banks', 'American', 'Inglewood, California', 'Americas', 'Icons', 178, 'Brown', 'Green', 'Supermodel & Producer', ['Sports Illustrated Cover (1997)', 'GQ Cover', 'Chanel', 'Dior'], 'IMG Models · Los Angeles'],
  ['Iman', 'Somali-American', 'Mogadishu, Somalia', 'Africa & ME', 'Icons', 177, 'Black', 'Brown', 'Supermodel & Founder', ['Yves Saint Laurent Muse', 'Halston', 'Gianni Versace', 'Iman Cosmetics'], 'IMG Models · New York'],
  ['Beverly Johnson', 'American', 'Buffalo, New York', 'Americas', 'Icons', 175, 'Black', 'Brown', 'Trailblazing Supermodel', ['First Black Model on American Vogue (1974)', 'French Elle', 'Halston'], 'New York Archive'],
  ['Twiggy', 'British', 'Neasden, London, UK', 'Europe', 'Icons', 168, 'Blonde', 'Blue', 'Cultural Fashion Icon', ['Face of 1966', 'British Vogue', 'Vogue Paris', 'Marks & Spencer'], 'London Archive'],
  ['Jean Shrimpton', 'British', 'High Wycombe, UK', 'Europe', 'Icons', 172, 'Brown', 'Blue', 'Editorial Icon', ['Swinging London Muse', 'British Vogue', 'Harper’s Bazaar'], 'London Archive'],
  ['Veronica Webb', 'American', 'Detroit, Michigan', 'Americas', 'Icons', 177, 'Black', 'Brown', 'Supermodel & Writer', ['First Black Model Revlon Contract', 'Chanel', 'Azzedine Alaïa'], 'New York'],
  ['Shalom Harlow', 'Canadian', 'Oshawa, Ontario', 'Americas', 'Runway', 178, 'Brown', 'Hazel', 'Runway & Couture Icon', ['Alexander McQueen Spray Dress', 'Chanel', 'Versace', 'Dior'], 'The Lions · New York'],
  ['Amber Valletta', 'American', 'Phoenix, Arizona', 'Americas', 'Icons', 175, 'Blonde', 'Hazel', 'Supermodel & Actress', ['Versace Jungle Dress', 'Prada', 'Louis Vuitton', 'Stella McCartney'], 'DNA Model Management'],
  ['Carolyn Murphy', 'American', 'Panama City, Florida', 'Americas', 'Editorial', 175, 'Blonde', 'Blue', 'Editorial & Beauty Icon', ['Estée Lauder', 'Prada', 'Gucci', 'Calvin Klein'], 'IMG Models'],
  ['Eva Herzigová', 'Czech', 'Litvínov, Czech Republic', 'Europe', 'Icons', 180, 'Blonde', 'Blue', 'Supermodel Icon', ['Wonderbra Campaign', 'Dior', 'Louis Vuitton', 'Dolce & Gabbana'], 'Storm Management · London'],
  ['Helena Christensen', 'Danish', 'Copenhagen, Denmark', 'Europe', 'Icons', 178, 'Brown', 'Green', 'Supermodel & Photographer', ['Gianni Versace', 'Chanel', 'Prada', 'Chris Isaak Video'], 'The Lions · New York'],
  ['Nadja Auermann', 'German', 'West Berlin, Germany', 'Europe', 'Icons', 180, 'Blonde', 'Blue', 'Runway Supermodel', ['Versace', 'Valentino', 'Prada', 'Gianfranco Ferré'], 'Viva Model Management'],
  ['Stella Tennant', 'Scottish', 'London / Scottish Borders', 'Europe', 'Icons', 180, 'Brown', 'Brown', 'Aristocratic Runway Icon', ['Chanel Muse', 'Burberry', 'Balenciaga', 'Calvin Klein'], 'DNA Archive'],
  ['Carla Bruni', 'Italian-French', 'Turin, Italy', 'Europe', 'Icons', 175, 'Brown', 'Blue', 'Supermodel & Musician', ['Dior', 'Givenchy', 'Yves Saint Laurent', 'Versace'], 'Paris Representation'],
  ['Laetitia Casta', 'French', 'Pont-Audemer, France', 'Europe', 'Icons', 169, 'Brown', 'Blue', 'French Icon & Actress', ['Yves Saint Laurent', 'Jean-Paul Gaultier', 'L’Oréal Paris', 'Dior'], 'Artmedia Paris'],
  ['Karen Mulder', 'Dutch', 'Vlaardingen, Netherlands', 'Europe', 'Icons', 178, 'Blonde', 'Blue', 'Supermodel Icon', ['Versace', 'Chanel', 'Dior', 'Yves Saint Laurent'], 'Paris Archive'],
  ['Tatjana Patitz', 'German', 'Hamburg, Germany', 'Europe', 'Icons', 180, 'Light Brown', 'Blue-Green', 'Supermodel Icon', ['Peter Lindbergh Muse', 'Freedom! ’90', 'Jil Sander', 'Chanel'], 'Archive Icon'],
  ['Stephanie Seymour', 'American', 'San Diego, California', 'Americas', 'Icons', 178, 'Brown', 'Green', 'Supermodel Icon', ['Azzedine Alaïa', 'Versace', 'Chanel', 'Sports Illustrated'], 'IMG Models'],
  ['Yasmeen Ghauri', 'Canadian', 'Montreal, Quebec', 'Americas', 'Icons', 178, 'Dark Brown', 'Brown', 'Runway Icon', ['Gianni Versace', 'Christian Dior', 'Valentino', 'Chanel'], 'Archive Icon'],
  ['Pat Cleveland', 'American', 'New York City, USA', 'Americas', 'Icons', 175, 'Black', 'Brown', 'Runway Pioneer', ['Battle of Versailles (1973)', 'Halston', 'Yves Saint Laurent'], 'New York'],
  ['Grace Jones', 'Jamaican-American', 'Spanish Town, Jamaica', 'Americas', 'Icons', 179, 'Black', 'Brown', 'Icon & Performer', ['Azzedine Alaïa', 'Kenzo', 'Yves Saint Laurent', 'Issey Miyake'], 'London / Paris'],

  // High-Fashion & Runway Leaders 2000s–2010s (40)
  ['Natalia Vodianova', 'Russian', 'Nizhny Novgorod, Russia', 'Europe', 'Editorial', 176, 'Light Brown', 'Blue', 'Supermodel & Philanthropist', ['Guerlain', 'Calvin Klein', 'Stella McCartney', 'Louis Vuitton'], 'DNA Model Management'],
  ['Karolina Kurkova', 'Czech', 'Děčín, Czech Republic', 'Europe', 'Runway', 180, 'Blonde', 'Green', 'Supermodel', ['Vogue Covers (40+)', 'Victoria’s Secret', 'Chanel', 'Valentino'], 'IMG Models'],
  ['Daria Werbowy', 'Canadian-Ukrainian', 'Kraków / Mississauga', 'Americas', 'Editorial', 180, 'Brown', 'Blue-Green', 'Editorial Supermodel', ['Lancôme', 'Celine', 'Gucci', 'Prada'], 'IMG Models'],
  ['Gemma Ward', 'Australian', 'Perth, Western Australia', 'Asia-Pacific', 'Editorial', 178, 'Blonde', 'Blue', 'Editorial & Film', ['Prada', 'Dolce & Gabbana', 'Yves Saint Laurent', 'Burberry'], 'IMG Models · Sydney'],
  ['Lily Cole', 'British', 'Torquay, Devon, UK', 'Europe', 'Editorial', 179, 'Red', 'Blue', 'Model & Actress', ['Chanel', 'Dior', 'Alexander McQueen', 'Hermès'], 'Storm Management'],
  ['Sasha Pivovarova', 'Russian', 'Moscow, Russia', 'Europe', 'Editorial', 174, 'Blonde', 'Blue', 'Campaign & Artist', ['Prada (6 consecutive seasons)', 'Dior', 'Giorgio Armani', 'Vogue'], 'IMG Models'],
  ['Natasha Poly', 'Russian', 'Perm, Russia', 'Europe', 'Runway', 178, 'Blonde', 'Green', 'Runway Powerhouse', ['Givenchy', 'Gucci', 'Balmain', 'Versace'], 'Women Management'],
  ['Anja Rubik', 'Polish', 'Rzeszów, Poland', 'Europe', 'Editorial', 179, 'Blonde', 'Blue', 'Editorial Model & Editor', ['Saint Laurent', 'Balmain', 'Chloé', '25 Magazine'], 'Next Management'],
  ['Freja Beha Erichsen', 'Danish', 'Roskilde, Denmark', 'Europe', 'Editorial', 178, 'Dark Brown', 'Brown', 'Editorial Icon', ['Chanel', 'Saint Laurent', 'Prada', 'Louis Vuitton'], 'IMG Models'],
  ['Raquel Zimmermann', 'Brazilian', 'Bom Retiro do Sul, Brazil', 'Americas', 'Editorial', 178, 'Blonde', 'Blue', 'High-Fashion Icon', ['Gucci', 'Alexander McQueen', 'Valentino', 'Fendi'], 'DNA Model Management'],
  ['Lara Stone', 'Dutch', 'Geldrop, Netherlands', 'Europe', 'Editorial', 178, 'Blonde', 'Brown', 'High-Fashion Icon', ['Calvin Klein', 'Tom Ford', 'Louis Vuitton', 'L’Oréal Paris'], 'IMG Models'],
  ['Doutzen Kroes', 'Dutch', 'Eastermar, Netherlands', 'Europe', 'Commercial', 179, 'Blonde', 'Blue', 'Campaign Supermodel', ['L’Oréal Paris', 'Victoria’s Secret', 'Calvin Klein', 'Tiffany & Co.'], 'DNA Model Management'],
  ['Candice Swanepoel', 'South African', 'Mooi River, South Africa', 'Africa & ME', 'Commercial', 177, 'Blonde', 'Blue', 'Campaign & Runway Model', ['Victoria’s Secret', 'Versace', 'Givenchy', 'Juicy Couture'], 'IMG Models'],
  ['Behati Prinsloo', 'Namibian', 'Vanderbijlpark / Grootfontein', 'Africa & ME', 'Commercial', 180, 'Brown', 'Hazel', 'Runway & Campaign Model', ['Victoria’s Secret', 'Chanel', 'Alexander Wang', 'Prada'], 'Storm Management'],
  ['Joan Smalls', 'Puerto Rican', 'Hatillo, Puerto Rico', 'Americas', 'Runway', 179, 'Dark Brown', 'Brown', 'Supermodel', ['Estée Lauder', 'Givenchy', 'Chanel', 'Gucci'], 'IMG Models'],
  ['Liu Wen', 'Chinese', 'Yongzhou, Hunan, China', 'Asia-Pacific', 'Icons', 179, 'Black', 'Brown', 'Supermodel', ['Estée Lauder (first Asian face)', 'Chanel', 'Prada', 'Louis Vuitton'], 'The Society Management'],
  ['Fei Fei Sun', 'Chinese', 'Weifang, Shandong, China', 'Asia-Pacific', 'Editorial', 179, 'Black', 'Brown', 'Editorial Model', ['Vogue Italia Cover', 'Dior', 'Valentino', 'Estée Lauder'], 'Women Management'],
  ['Du Juan', 'Chinese', 'Shanghai, China', 'Asia-Pacific', 'Editorial', 179, 'Black', 'Brown', 'Model & Actress', ['Vogue Paris Cover', 'Louis Vuitton', 'Giorgio Armani', 'YSL'], 'IMG Models'],
  ['Sui He', 'Chinese', 'Wenzhou, Zhejiang, China', 'Asia-Pacific', 'Runway', 178, 'Black', 'Brown', 'Runway Model', ['Ralph Lauren', 'Shiseido', 'Victoria’s Secret', 'Dior'], 'New York Model Mgmt'],
  ['Jourdan Dunn', 'British', 'Greenford, London, UK', 'Europe', 'Runway', 178, 'Dark Brown', 'Brown', 'Supermodel', ['Prada Runway (2008)', 'Maybelline', 'Burberry', 'Balmain'], 'Storm Management'],
  ['Chanel Iman', 'American', 'Atlanta, Georgia', 'Americas', 'Runway', 178, 'Black', 'Brown', 'Runway & Campaign Model', ['Bottega Veneta', 'Victoria’s Secret', 'Ralph Lauren', 'Dior'], 'IMG Models'],
  ['Sessilee Lopez', 'American', 'Philadelphia, Pennsylvania', 'Americas', 'Editorial', 178, 'Black', 'Brown', 'Editorial Model', ['Vogue Italia Black Issue', 'Hermès', 'Dior', 'Givenchy'], 'New York'],
  ['Liya Kebede', 'Ethiopian', 'Addis Ababa, Ethiopia', 'Africa & ME', 'Icons', 178, 'Black', 'Brown', 'Supermodel & Designer', ['Estée Lauder', 'Louis Vuitton', 'Gucci', 'Founder of lemlem'], 'IMG Models'],
  ['Alek Wek', 'South Sudanese-British', 'Wau, South Sudan', 'Africa & ME', 'Icons', 180, 'Black', 'Brown', 'Supermodel & Designer', ['Elle Cover (1997)', 'Chanel', 'Issey Miyake', 'Moschino'], 'IMG Models · London'],
  ['Mariacarla Boscono', 'Italian', 'Rome, Italy', 'Europe', 'Runway', 177, 'Black', 'Brown', 'Couture & Runway Muse', ['Givenchy Muse', 'Riccardo Tisci', 'Jean-Paul Gaultier', 'Prada'], 'Women Management'],
  ['Vittoria Ceretti', 'Italian', 'Brescia, Italy', 'Europe', 'Editorial', 176, 'Brown', 'Green', 'Supermodel', ['Chanel Beauty', 'Prada', 'Valentino', 'Dolce & Gabbana'], 'Elite Model Management'],
  ['Bianca Balti', 'Italian', 'Lodi, Lombardy, Italy', 'Europe', 'Commercial', 176, 'Brown', 'Blue', 'Campaign Model', ['Dolce & Gabbana', 'L’Oréal Paris', 'Victoria’s Secret'], 'Brave Model Mgmt'],
  ['Coco Rocha', 'Canadian', 'Toronto, Ontario', 'Americas', 'Editorial', 178, 'Brown', 'Blue', 'Posing Icon & Coach', ['Jean-Paul Gaultier', 'Balenciaga', 'Dior', 'Study of Pose Author'], 'Nomad Management'],
  ['Erin Wasson', 'American', 'Irving, Texas', 'Americas', 'Editorial', 178, 'Light Brown', 'Blue', 'Model & Designer', ['Maybelline', 'Alexander Wang', 'Karl Lagerfeld', 'Gucci'], 'IMG Models'],
  ['Arizona Muse', 'American', 'Tucson, Arizona', 'Americas', 'Editorial', 178, 'Brown', 'Green', 'Editorial Model', ['Yves Saint Laurent', 'Louis Vuitton', 'Prada', 'Estée Lauder'], 'Next Management'],
  ['Karlie Kloss', 'American', 'Chicago, Illinois', 'Americas', 'Icons', 188, 'Light Brown', 'Hazel', 'Supermodel & Entrepreneur', ['Dior', 'Adidas', 'Carolina Herrera', 'Kode With Klossy'], 'IMG Models'],
  ['Cara Delevingne', 'British', 'Hammersmith, London, UK', 'Europe', 'Editorial', 173, 'Blonde', 'Blue', 'Supermodel & Actress', ['Burberry', 'Chanel', 'Dior Beauty', 'Mulberry'], 'Storm Management'],
  ['Suki Waterhouse', 'British', 'Hammersmith, London, UK', 'Europe', 'Editorial', 173, 'Blonde', 'Brown', 'Model, Singer & Actress', ['Burberry', 'Redken', 'Tommy Hilfiger', 'Fendi'], 'Next Management'],
  ['Edie Campbell', 'British', 'London, UK', 'Europe', 'Editorial', 178, 'Brown', 'Brown', 'Editorial Model', ['Alexander McQueen', 'Saint Laurent', 'Burberry', 'Lanvin'], 'Viva Model Management'],
  ['Adwoa Aboah', 'British', 'Westminster, London, UK', 'Europe', 'Editorial', 173, 'Dark Brown', 'Brown', 'Model & Activist', ['British Vogue Cover', 'Marc Jacobs', 'Burberry', 'Gurls Talk'], 'DNA Model Management'],
  ['Rianne Van Rompaey', 'Dutch', 'Hoofddorp, Netherlands', 'Europe', 'Editorial', 178, 'Red', 'Green', 'High-Fashion Leader', ['Louis Vuitton', 'Chanel', 'Bottega Veneta', 'Saint Laurent'], 'DNA Model Management'],
  ['Mica Argañaraz', 'Argentine', 'Buenos Aires, Argentina', 'Americas', 'Runway', 178, 'Dark Brown', 'Brown', 'Runway & Campaign Icon', ['Prada', 'Chanel', 'Louis Vuitton', 'Saint Laurent'], 'DNA Model Management'],
  ['Binx Walton', 'American', 'Gainesville, Florida', 'Americas', 'Runway', 178, 'Black', 'Brown', 'Runway Model', ['Celine', 'Chanel', 'Balmain', 'Fenty'], 'Next Management'],
  ['Imaan Hammam', 'Dutch', 'Amsterdam, Netherlands', 'Europe', 'Icons', 179, 'Black', 'Brown', 'Supermodel', ['Givenchy', 'Chanel', 'Versace', 'Tiffany & Co.'], 'DNA Model Management'],
  ['Grace Elizabeth', 'American', 'Lake City, Florida', 'Americas', 'Commercial', 178, 'Brown', 'Green', 'Campaign Model', ['Estée Lauder', 'Chanel', 'Versace', 'Victoria’s Secret'], 'Next Management'],

  // Contemporary, Curve, Petite, Menswear & Global Voices (30)
  ['Gigi Hadid', 'American', 'Los Angeles, California', 'Americas', 'Icons', 179, 'Blonde', 'Blue-Green', 'Supermodel & Designer', ['Versace', 'Maybelline', 'Tommy Hilfiger', 'Guest In Residence'], 'IMG Models'],
  ['Bella Hadid', 'American', 'Washington, D.C., USA', 'Americas', 'Icons', 175, 'Dark Brown', 'Green', 'Supermodel & Founder', ['Dior Beauty', 'Coperni Spray Dress', 'Balenciaga', 'Saint Laurent'], 'IMG Models'],
  ['Kendall Jenner', 'American', 'Los Angeles, California', 'Americas', 'Commercial', 179, 'Dark Brown', 'Brown', 'Supermodel & Media Figure', ['Calvin Klein', 'L’Oréal Paris', 'Jacquemus', 'Marc Jacobs'], 'The Society Management'],
  ['Kaia Gerber', 'American', 'Los Angeles, California', 'Americas', 'Runway', 175, 'Brown', 'Brown', 'Model & Actress', ['Celine', 'Valentino', 'Saint Laurent', 'Omega'], 'IMG Models'],
  ['Anok Yai', 'South Sudanese-American', 'Cairo / Manchester, NH', 'Africa & ME', 'Icons', 178, 'Black', 'Brown', 'Supermodel', ['Prada Show Opener (2018)', 'Mugler', 'Versace', 'Estée Lauder'], 'Next Management'],
  ['Adut Akech', 'South Sudanese-Australian', 'South Sudan / Adelaide', 'Africa & ME', 'Icons', 178, 'Black', 'Brown', 'Model of the Year', ['Chanel Couture Bride', 'Valentino', 'Saint Laurent', 'Fendi'], 'The Society Management'],
  ['Mona Tougaard', 'Danish', 'Aarhus, Denmark', 'Europe', 'Editorial', 178, 'Dark Brown', 'Green', 'Runway & Editorial Star', ['Prada', 'Louis Vuitton', 'Versace', 'British Vogue'], 'The Society Management'],
  ['Sora Choi', 'South Korean', 'Bucheon, South Korea', 'Asia-Pacific', 'Runway', 179, 'Black', 'Brown', 'Runway Leader', ['Louis Vuitton', 'Prada', 'Alexander McQueen', 'Saint Laurent'], 'Wilhelmina Models'],
  ['Hoyeon Jung', 'South Korean', 'Seoul, South Korea', 'Asia-Pacific', 'Editorial', 176, 'Black', 'Brown', 'Model & Actress', ['Louis Vuitton Ambassador', 'Vogue US Solo Cover', 'Squid Game'], 'The Society Management'],
  ['Paloma Elsesser', 'American', 'London / Los Angeles', 'Americas', 'Curve', 175, 'Dark Brown', 'Brown', 'Curve Supermodel', ['Fenty Beauty', 'Vogue Cover', 'Ferragamo', 'Model of the Year'], 'IMG Models'],
  ['Ashley Graham', 'American', 'Lincoln, Nebraska', 'Americas', 'Curve', 175, 'Brown', 'Brown', 'Curve Supermodel & Advocate', ['Sports Illustrated Cover (2016)', 'Vogue', 'Revlon', 'H&M'], 'IMG Models'],
  ['Precious Lee', 'American', 'Atlanta, Georgia', 'Americas', 'Curve', 175, 'Black', 'Brown', 'Curve Runway Icon', ['Versace', 'Fendi', 'Miu Miu', 'Sports Illustrated'], 'IMG Models'],
  ['Jill Kortleve', 'Dutch', 'Meerssen, Netherlands', 'Europe', 'Curve', 175, 'Brown', 'Brown', 'Curve Runway Model', ['Chanel', 'Alexander McQueen', 'Jacquemus', 'Fenty'], 'The Lions'],
  ['Alex Consani', 'American', 'Petaluma, California', 'Americas', 'Runway', 178, 'Blonde', 'Blue', 'Model of the Year (2024)', ['Victoria’s Secret Fashion Show', 'Jean-Paul Gaultier', 'Chanel', 'Alexander McQueen'], 'IMG Models'],
  ['Hari Nef', 'American', 'Philadelphia, Pennsylvania', 'Americas', 'Editorial', 175, 'Brown', 'Blue', 'Model, Actress & Writer', ['Gucci', 'IMG Models First Trans Signing', 'Barbie', 'Vogue'], 'IMG Models'],
  ['Indya Moore', 'American', 'Bronx, New York', 'Americas', 'Editorial', 178, 'Dark Brown', 'Brown', 'Model & Actress', ['Louis Vuitton', 'Elle US Cover', 'Dior', 'Pose'], 'IMG Models'],
  ['Teddy Quinlivan', 'American', 'Boston, Massachusetts', 'Americas', 'Editorial', 178, 'Blonde', 'Brown', 'Editorial Model', ['Chanel Beauty First Openly Trans Face', 'Louis Vuitton', 'Dior'], 'Women Management'],
  ['Leyna Bloom', 'American', 'Chicago, Illinois', 'Americas', 'Editorial', 173, 'Black', 'Brown', 'Model & Actress', ['Sports Illustrated Swimsuit Cover (2021)', 'Tommy Hilfiger', 'Cannes Film Festival'], 'New York'],
  ['Halima Aden', 'Somali-American', 'Kakuma / St. Cloud, MN', 'Africa & ME', 'Commercial', 166, 'Black', 'Brown', 'Petite Trailblazer', ['First Hijab-Wearing SI Swimsuit Model', 'Yeezy', 'Max Mara'], 'IMG Models'],
  ['Ugbad Abdi', 'Somali-American', 'Kismayo / Des Moines, IA', 'Africa & ME', 'Runway', 177, 'Black', 'Brown', 'Runway Model', ['Valentino', 'Fendi', 'Burberry', 'Marc Jacobs'], 'The Society Management'],
  ['Winnie Harlow', 'Canadian', 'Mississauga, Ontario', 'Americas', 'Commercial', 175, 'Black', 'Brown', 'Model & Founder', ['Desigual', 'Victoria’s Secret', 'Cay Skin', 'Puma'], 'Women Management'],
  ['Devon Aoki', 'American', 'New York City, USA', 'Americas', 'Petite', 165, 'Dark Brown', 'Brown', 'Petite Fashion Icon', ['Versace Face at 16', 'Chanel Couture', 'Balenciaga', 'Sin City'], 'One Management'],
  ['Lakshmi Menon', 'Indian', 'Bengaluru, India', 'Asia-Pacific', 'Editorial', 178, 'Black', 'Dark Brown', 'Indian High-Fashion Icon', ['Hermès', 'Givenchy', 'Jean-Paul Gaultier', 'Pirelli Calendar'], 'Ford / Elite'],
  ['Ujjwala Raut', 'Indian', 'Mumbai, India', 'Asia-Pacific', 'Runway', 178, 'Black', 'Dark Brown', 'International Runway Icon', ['Yves Saint Laurent', 'Roberto Cavalli', 'Victoria’s Secret', 'Dolce & Gabbana'], 'Mumbai / New York'],
  ['Loli Bahia', 'French', 'Lyon, France', 'Europe', 'Runway', 178, 'Brown', 'Brown', 'Runway Leader', ['Saint Laurent', 'Chanel', 'Prada', 'Louis Vuitton'], 'Women Management'],
  ['Maty Fall', 'Senegalese-Italian', 'Senegal / Chiampo, Italy', 'Europe', 'Runway', 180, 'Black', 'Brown', 'Runway & Editorial', ['Dior', 'Saint Laurent', 'Fendi', 'Vogue Italia'], 'IMG Models'],
  ['Alton Mason', 'American', 'Omaha, Nebraska', 'Americas', 'Menswear', 190, 'Black', 'Brown', 'Menswear Runway Star', ['First Black Male Model for Chanel', 'Gucci', 'Louis Vuitton', 'Versace'], 'IMG Models'],
  ['Lucky Blue Smith', 'American', 'Spanish Fork, Utah', 'Americas', 'Menswear', 189, 'Blonde', 'Blue', 'Menswear Model & Musician', ['Tom Ford', 'Philipp Plein', 'Fendi', 'Calvin Klein'], 'IMG Models'],
  ['David Gandy', 'British', 'Billericay, Essex, UK', 'Europe', 'Menswear', 188, 'Dark Brown', 'Blue', 'Menswear Icon', ['Dolce & Gabbana Light Blue', 'Marks & Spencer', 'British GQ'], 'Select Model Mgmt'],
  ['Sean O’Pry', 'American', 'Kennesaw, Georgia', 'Americas', 'Menswear', 185, 'Brown', 'Blue', 'Menswear Campaign Icon', ['Calvin Klein', 'Giorgio Armani', 'Versace', 'Viktor & Rolf'], 'VNY Models'],
];

const ADDITIONAL_PROFILES: TalentProfile[] = ADDITIONAL_MODELS_DATA.map((item, idx) => {
  const [
    name,
    nationality,
    origin,
    region,
    division,
    heightCm,
    hair,
    eyes,
    roleLabel,
    highlights,
    representation,
  ] = item;

  const num = String(idx + 7).padStart(3, '0');
  const id = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const primaryMarkets =
    region === 'Americas'
      ? ['New York', 'Paris', 'Los Angeles', 'Milan']
      : region === 'Europe'
      ? ['Paris', 'Milan', 'London', 'New York']
      : region === 'Asia-Pacific'
      ? ['Tokyo', 'Paris', 'Sydney', 'New York']
      : ['London', 'Paris', 'New York', 'Milan'];

  return {
    id,
    archiveNumber: num,
    name,
    monogram: makeMonogram(name),
    roleLabel,
    division,
    nationality,
    origin,
    region,
    heightCm,
    heightLabel: cmToFeetInches(heightCm),
    hair,
    eyes,
    representation,
    featured: false,
    plateTone: TONES[(idx + 2) % TONES.length],
    platePattern: PATTERNS[(idx + 1) % PATTERNS.length],
    bio: `${nationality} ${roleLabel.toLowerCase()} from ${origin}, recognized across international ${division.toLowerCase()} runways and global print campaigns for ${highlights.slice(0, 3).join(', ')}.`,
    highlights,
    bookingMarkets: primaryMarkets,
  };
});

export const FEATURED_PROFILES: TalentProfile[] = RAW_FEATURED_PROFILES.map(withPhoto);

export const ALL_PROFILES: TalentProfile[] = [
  ...FEATURED_PROFILES,
  ...ADDITIONAL_PROFILES.map(withPhoto),
];
