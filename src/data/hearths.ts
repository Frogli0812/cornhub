export interface AgriculturalHearth {
  id: string;
  name: string;
  region: string;
  period: string;
  crops: string[];
  animals: string[];
  explanation: string;
  /** Approximate SVG map coordinates (viewBox 0 0 1000 500) */
  x: number;
  y: number;
}

export const agriculturalHearths: AgriculturalHearth[] = [
  {
    id: 'fertile-crescent',
    name: 'Fertile Crescent',
    region: 'Southwest Asia (Near East)',
    period: 'Around 11,000 BC',
    crops: ['Wheat', 'Barley', 'Lentils', 'Peas'],
    animals: ['Sheep', 'Goats', 'Cattle', 'Pigs'],
    explanation:
      'One of the earliest and best-documented agricultural hearths. Around 11,000 BC, communities in the Fertile Crescent domesticated wheat, barley, sheep, and goats. Domestication was gradual—farmers selected plants and animals with useful traits across many generations, transforming wild species into reliable food sources.',
    x: 580,
    y: 195,
  },
  {
    id: 'mesoamerica',
    name: 'Mesoamerica',
    region: 'Central Mexico and surrounding areas',
    period: 'Around 8,000 BC',
    crops: ['Maize (corn)', 'Beans', 'Squash', 'Chili peppers'],
    animals: ['Turkeys', 'Dogs'],
    explanation:
      'An independent New World hearth. Around 8,000 BC, maize and beans were domesticated in Mesoamerica. Together with squash, these crops formed the foundation of many Mesoamerican agricultural systems. This hearth developed separately from Old World agriculture.',
    x: 220,
    y: 245,
  },
  {
    id: 'east-asia',
    name: 'East Asia',
    region: 'Yangtze and Yellow River basins, China',
    period: 'Approximately 8,000–7,000 BC',
    crops: ['Rice', 'Millet', 'Soybeans'],
    animals: ['Pigs', 'Chickens'],
    explanation:
      'Agriculture developed independently in East Asia. Rice became especially important in wetter southern environments, while millet was significant in northern regions. Domestication here shows that farming arose in multiple places, not from a single origin.',
    x: 780,
    y: 210,
  },
  {
    id: 'south-asia',
    name: 'South Asia',
    region: 'Indus Valley and surrounding regions',
    period: 'Approximately 7,000–5,000 BC',
    crops: ['Wheat', 'Barley', 'Cotton', 'Sesame'],
    animals: ['Cattle', 'Water buffalo', 'Chickens'],
    explanation:
      'Early farming communities in South Asia domesticated crops suited to local environments and also participated in wider networks of agricultural exchange. Cattle and water buffalo became important for both food and draft power.',
    x: 680,
    y: 250,
  },
  {
    id: 'africa',
    name: 'Sub-Saharan Africa',
    region: 'Sahel, West Africa, and highland East Africa',
    period: 'Approximately 5,000–3,000 BC (varies by crop)',
    crops: ['Sorghum', 'Millet', 'Yams', 'Oil palm'],
    animals: ['Cattle (in suitable regions)'],
    explanation:
      'Agriculture developed independently in parts of Africa with crops adapted to local climates. Sorghum and millet thrived in drier savanna environments, while yams and oil palm were important in wetter zones. Timing and crops varied across regions.',
    x: 530,
    y: 300,
  },
  {
    id: 'andes',
    name: 'Andean Highlands',
    region: 'Western South America',
    period: 'Approximately 5,000–3,000 BC',
    crops: ['Potato', 'Quinoa', 'Beans'],
    animals: ['Llamas', 'Alpacas', 'Guinea pigs'],
    explanation:
      'High-altitude Andean communities domesticated potatoes and other crops suited to cool mountain environments, along with camelids used for transport and wool. This hearth later contributed staple foods—especially the potato—to the Columbian Exchange.',
    x: 280,
    y: 360,
  },
];

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  region: string;
  detail: string;
}

export const domesticationTimeline: TimelineEvent[] = [
  {
    id: 't1',
    year: '~11,000 BC',
    title: 'Fertile Crescent beginnings',
    region: 'Southwest Asia',
    detail:
      'Wheat, barley, sheep, and goats were domesticated. Farming communities gradually replaced reliance on purely wild resources.',
  },
  {
    id: 't2',
    year: '~8,000 BC',
    title: 'Mesoamerican domestication',
    region: 'Mesoamerica',
    detail:
      'Maize and beans were domesticated. Independent New World agriculture emerged alongside Old World farming systems.',
  },
  {
    id: 't3',
    year: '~8,000–7,000 BC',
    title: 'East Asian rice and millet',
    region: 'East Asia',
    detail:
      'Rice and millet systems developed in different environmental zones of China, showing regional adaptation within an independent hearth.',
  },
  {
    id: 't4',
    year: '~7,000–5,000 BC',
    title: 'South Asian farming communities',
    region: 'South Asia',
    detail:
      'Crops and livestock suited to South Asian environments were domesticated and integrated into settled agricultural life.',
  },
  {
    id: 't5',
    year: '~5,000–3,000 BC',
    title: 'African and Andean hearths',
    region: 'Africa & Andes',
    detail:
      'Sorghum, millet, yams, potatoes, and camelids reflect how local environments shaped independent agricultural pathways.',
  },
  {
    id: 't6',
    year: 'After 1492',
    title: 'Columbian Exchange',
    region: 'Global',
    detail:
      'Crops and animals moved between the Old and New Worlds, transforming diets, farming systems, and population patterns worldwide.',
  },
];

export interface ExchangeItem {
  id: string;
  name: string;
  direction: 'new-to-old' | 'old-to-new';
  category: 'crop' | 'animal';
  note: string;
}

export const columbianExchangeItems: ExchangeItem[] = [
  { id: 'potato', name: 'Potato', direction: 'new-to-old', category: 'crop', note: 'Became a calorie-dense staple across much of Europe.' },
  { id: 'maize', name: 'Maize', direction: 'new-to-old', category: 'crop', note: 'Spread widely as food and animal feed.' },
  { id: 'tomato', name: 'Tomato', direction: 'new-to-old', category: 'crop', note: 'Transformed Mediterranean and other regional cuisines.' },
  { id: 'cacao', name: 'Cacao', direction: 'new-to-old', category: 'crop', note: 'Became the basis of chocolate and a major trade crop.' },
  { id: 'beans', name: 'Beans', direction: 'new-to-old', category: 'crop', note: 'Added protein-rich legumes to Old World diets.' },
  { id: 'wheat', name: 'Wheat', direction: 'old-to-new', category: 'crop', note: 'Became a foundational grain in many New World farming systems.' },
  { id: 'rice', name: 'Rice', direction: 'old-to-new', category: 'crop', note: 'Expanded wet-rice cultivation in suitable New World climates.' },
  { id: 'sugarcane', name: 'Sugarcane', direction: 'old-to-new', category: 'crop', note: 'Drove plantation agriculture and reshaped colonial economies.' },
  { id: 'cattle', name: 'Cattle', direction: 'old-to-new', category: 'animal', note: 'Provided meat, dairy, hides, and draft power.' },
  { id: 'horses', name: 'Horses', direction: 'old-to-new', category: 'animal', note: 'Transformed transport, hunting, and pastoral mobility.' },
];
