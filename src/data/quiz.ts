export interface MCQOption {
  id: string;
  text: string;
  correct: boolean;
  whyWrong?: string;
}

export interface MCQQuestion {
  id: string;
  prompt: string;
  stimulus?: string;
  /** Optional identifier for a visual stimulus rendered by the quiz component */
  stimulusVisual?: 'south-asia-map' | 'productivity-chain';
  options: MCQOption[];
  explanation: string;
}

export const module54Check: MCQQuestion[] = [
  {
    id: 'm54-1',
    prompt:
      'Which sequence best summarizes how Second Agricultural Revolution innovations connected to urbanization and industrialization?',
    options: [
      {
        id: 'a',
        text: 'Higher productivity → fewer farm workers needed → rural-to-urban migration → supply of factory labor',
        correct: true,
      },
      {
        id: 'b',
        text: 'HYV seeds → chemical fertilizers → irrigation → higher yields per hectare',
        correct: false,
        whyWrong: 'That sequence describes the Green Revolution input package of the mid-1900s, not the Second Agricultural Revolution.',
      },
      {
        id: 'c',
        text: 'More fallow land → lower output → rising food prices → factory growth',
        correct: false,
        whyWrong: 'The Norfolk rotation reduced fallow land and raised output; cheaper, not pricier, food supported growing cities.',
      },
      {
        id: 'd',
        text: 'Open fields and common grazing → less private control → more investment in machines',
        correct: false,
        whyWrong: 'Enclosure moved in the opposite direction: private control of consolidated land made commercial, mechanized farming easier.',
      },
    ],
    explanation:
      'Innovations such as enclosure, crop rotation, the seed drill, selective breeding, and mechanization raised productivity. More food per worker meant fewer farm workers were needed, people moved to cities, and factories gained a labor supply. The strongest APHG connection is that the Second Agricultural Revolution helped make industrialization possible.',
  },
];

export const module55Check: MCQQuestion[] = [
  {
    id: 'm55-1',
    prompt:
      'A country’s national grain output rises sharply after adopting Green Revolution technology, yet many small farmers in the same country fall into debt. Which statement best explains this pattern?',
    options: [
      {
        id: 'a',
        text: 'Wealthier farmers could afford the full package, while small farmers faced recurring costs for seeds, chemicals, and machinery',
        correct: true,
      },
      {
        id: 'b',
        text: 'HYV seeds only grow on small farms, so large farms produced nothing',
        correct: false,
        whyWrong: 'HYV seeds performed best where irrigation and inputs were available, which usually favored larger, better-capitalized farms.',
      },
      {
        id: 'c',
        text: 'The Green Revolution relied on enclosure acts that fenced off common land',
        correct: false,
        whyWrong: 'Enclosure belongs to the Second Agricultural Revolution in Britain, not the mid-1900s Green Revolution.',
      },
      {
        id: 'd',
        text: 'National output and farmer income always rise together, so the debt must have another cause',
        correct: false,
        whyWrong: 'The handout stresses that a country can show success in national grain output while small farmers still face debt, displacement, or migration.',
      },
    ],
    explanation:
      'Green Revolution benefits were uneven. Wealthier farmers usually benefited most because they could afford the full package; small farmers often took on debt because seeds, chemicals, and machinery had recurring costs, and gains concentrated in irrigated, well-connected regions.',
  },
];

export const apChallengeMCQ: MCQQuestion[] = [
  {
    id: 'ap-1',
    prompt:
      'Before 1700, a British village farmed scattered strips in open fields and grazed animals on common land. By 1820 the same land was divided into large farms bounded by hedges and controlled by individual owners. Which concept does this change illustrate, and what was its most important effect?',
    stimulus:
      'Landscape description (instructional): scattered open-field strips and shared common grazing replaced by consolidated, hedged, privately controlled farms.',
    options: [
      {
        id: 'a',
        text: 'Enclosure; it changed who controlled land and made commercial, mechanized farming easier',
        correct: true,
      },
      {
        id: 'b',
        text: 'Enclosure; the hedges themselves were the main goal, to keep livestock off roads',
        correct: false,
        whyWrong: 'Hedges, fences, walls, and ditches marked enclosed land, but the key idea is private control, not the barriers.',
      },
      {
        id: 'c',
        text: 'Norfolk rotation; it divided the village into four crop fields',
        correct: false,
        whyWrong: 'The Norfolk system is a planting method rotating wheat, turnips, barley, and clover; it did not reorganize ownership.',
      },
      {
        id: 'd',
        text: 'Irrigation; canals and wells replaced common grazing',
        correct: false,
        whyWrong: 'Irrigation from dams, canals, and wells is a Green Revolution technology and is not what the description shows.',
      },
    ],
    explanation:
      'Enclosure consolidated scattered strips and common land into larger, privately controlled farms. Private control let owners adopt new methods, which made commercial and mechanized farming easier.',
  },
  {
    id: 'ap-2',
    prompt:
      'A farmer plants Field 1 with wheat, Field 2 with turnips, Field 3 with barley, and Field 4 with clover, then shifts each crop to the next field the following year. Which outcome best explains why this practice increased output?',
    options: [
      { id: 'a', text: 'It allowed every field to be left fallow at the same time', correct: false, whyWrong: 'The opposite is true: rotation reduced the need to leave land fallow, keeping more land in production.' },
      { id: 'b', text: 'It kept soil fertile and reduced the need to leave land fallow', correct: true },
      { id: 'c', text: 'It separated grain from stalks more quickly', correct: false, whyWrong: 'Separating grain from stalks is the job of the threshing machine, not a crop rotation.' },
      { id: 'd', text: 'It replaced local seed varieties with high-yield varieties', correct: false, whyWrong: 'HYV seeds belong to the Green Revolution; the Norfolk system used ordinary wheat, turnips, barley, and clover.' },
    ],
    explanation:
      'The Norfolk four-course rotation of wheat, turnips, barley, and clover kept soil fertile and reduced the need to leave land fallow, so more land produced food every year.',
  },
  {
    id: 'ap-3',
    prompt:
      'Which Second Agricultural Revolution innovation planted seeds in rows, reducing waste and producing better germination and easier weeding?',
    options: [
      { id: 'a', text: 'Threshing machine', correct: false, whyWrong: 'The threshing machine separated grain from stalks after harvest; it did not plant anything.' },
      { id: 'b', text: 'Reaper', correct: false, whyWrong: 'The reaper cut crops more quickly at harvest; it is not a planting tool.' },
      { id: 'c', text: 'Seed drill', correct: true },
      { id: 'd', text: 'Mouldboard plow', correct: false, whyWrong: 'The mouldboard plow turned soil to prepare it for planting, but it did not place seeds in rows.' },
    ],
    explanation:
      'The seed drill planted seeds in rows instead of scattering them by hand. This reduced waste and resulted in better germination and easier weeding.',
  },
  {
    id: 'ap-4',
    prompt:
      'The map shows agricultural chemical runoff and soil salinization in parts of South Asia. Which agricultural development most directly contributed to these patterns?',
    stimulus:
      'Map (instructional sketch): intensively irrigated grain districts in South Asia show fertilizer runoff entering rivers and salt accumulation in soils where irrigation is heavy and drainage is poor.',
    stimulusVisual: 'south-asia-map',
    options: [
      { id: 'a', text: 'The First Agricultural Revolution', correct: false, whyWrong: 'The earliest domestication of plants and animals did not involve synthetic fertilizers or large-scale pump irrigation.' },
      { id: 'b', text: 'The Second Agricultural Revolution', correct: false, whyWrong: 'British enclosure, crop rotation, and early machines raised productivity in the 1600s–1800s but did not bring chemical fertilizers and intensive irrigation to South Asia.' },
      { id: 'c', text: 'The Green Revolution', correct: true },
      { id: 'd', text: 'The Enclosure Movement', correct: false, whyWrong: 'Enclosure reorganized British landholding; it did not introduce fertilizer runoff or irrigation-driven salinization in the 1900s.' },
    ],
    explanation:
      'Green Revolution farming combined HYV seeds with fertilizers, pesticides, irrigation, and machinery. Fertilizer runoff causes water pollution and eutrophication, and heavy irrigation with poor drainage causes salinization and waterlogging—the same changes that raised yields drove these environmental costs.',
  },
  {
    id: 'ap-5',
    prompt:
      'Green Revolution gains were concentrated in some regions and among some farmers rather than spreading evenly. According to the handout, which set of factors best explains this uneven diffusion?',
    options: [
      {
        id: 'a',
        text: 'Capital, infrastructure, government support, and environment',
        correct: true,
      },
      {
        id: 'b',
        text: 'Hedges, fences, walls, and ditches',
        correct: false,
        whyWrong: 'Those are the physical markers of enclosed land in Britain, not factors shaping Green Revolution adoption.',
      },
      {
        id: 'c',
        text: 'Wheat, turnips, barley, and clover',
        correct: false,
        whyWrong: 'Those are the four crops of the Norfolk rotation, not explanations for uneven Green Revolution diffusion.',
      },
      {
        id: 'd',
        text: 'Whether a country used GMO seeds',
        correct: false,
        whyWrong: 'The original Green Revolution used selective breeding, not GMOs, so GMO use does not explain where it spread.',
      },
    ],
    explanation:
      'Green Revolution diffusion was uneven because adoption depended on capital, infrastructure, government support, and environment. Gains concentrated in irrigated, well-connected regions and among farmers who could afford the full package.',
  },
  {
    id: 'ap-6',
    prompt:
      'Which statement best describes a social consequence shared by the Second Agricultural Revolution and the Green Revolution?',
    options: [
      {
        id: 'a',
        text: 'Both returned common grazing land to rural villages',
        correct: false,
        whyWrong: 'Enclosure removed common land from shared use, and the Green Revolution tended to make farms larger and more consolidated; neither restored commons.',
      },
      {
        id: 'b',
        text: 'Both raised food output while machinery reduced farm labor needs, pushing people toward cities',
        correct: true,
      },
      {
        id: 'c',
        text: 'Both eliminated poverty in rural areas by making food cheaper',
        correct: false,
        whyWrong: 'Better food supply lowered mortality and increased population, but the handout notes it did not erase poverty; small farmers still faced debt and displacement.',
      },
      {
        id: 'd',
        text: 'Both depended on HYV seeds developed through selective breeding',
        correct: false,
        whyWrong: 'HYV seeds are specific to the Green Revolution. Second Agricultural Revolution selective breeding targeted livestock traits such as size, meat, milk, and wool.',
      },
    ],
    explanation:
      'In both revolutions, rising output came with machines that reduced labor needs. In Britain, machines took over for human laborers and people moved to factory cities; in the Green Revolution, machinery contributed to rural unemployment and rural-to-urban migration.',
  },
];

export type ClassificationEra = 'second' | 'green';

export interface ClassificationItem {
  id: string;
  label: string;
  era: ClassificationEra;
  hint: string;
}

export const classificationItems: ClassificationItem[] = [
  { id: 'c1', label: 'Enclosure Movement', era: 'second', hint: 'Consolidated strips and common land into private farms in Britain.' },
  { id: 'c2', label: 'Seed Drill', era: 'second', hint: 'Planted seeds in rows; reduced waste.' },
  { id: 'c3', label: 'Reaper', era: 'second', hint: 'Cut crops more quickly.' },
  { id: 'c4', label: 'Threshing Machine', era: 'second', hint: 'Separated grain from stalks.' },
  { id: 'c5', label: 'Mouldboard Plow', era: 'second', hint: 'Turned soil to prepare it for planting.' },
  { id: 'c6', label: 'Selective Livestock Breeding', era: 'second', hint: 'Bred animals for size, growth, meat, milk, wool, and feed efficiency.' },
  { id: 'c7', label: 'Norfolk Four-Course Rotation', era: 'second', hint: 'Wheat, turnips, barley, clover; reduced fallow.' },
  { id: 'c8', label: 'Railroads expanding food markets', era: 'second', hint: 'Let food travel further, faster—part of the 1800s economic growth.' },
  { id: 'c9', label: 'High-Yield Variety Seeds', era: 'green', hint: 'Produce more crops per unit of land.' },
  { id: 'c10', label: 'Synthetic Fertilizers', era: 'green', hint: 'Add nutrients to help crops grow.' },
  { id: 'c11', label: 'Pesticides', era: 'green', hint: 'Protect crops from pests.' },
  { id: 'c12', label: 'Irrigation from dams, canals & wells', era: 'green', hint: 'Supplies water to farmland; heavy use depletes groundwater.' },
  { id: 'c13', label: 'Tractors, harvesters & pumps', era: 'green', hint: 'Mechanized farming of the mid-1900s input package.' },
  { id: 'c14', label: 'Multiple Cropping', era: 'green', hint: 'More than one harvest per year on the same land.' },
  { id: 'c15', label: 'Eutrophication from runoff', era: 'green', hint: 'An environmental cost of heavy fertilizer use.' },
  { id: 'c16', label: 'Soil Salinization', era: 'green', hint: 'Salt buildup from heavy irrigation with poor drainage.' },
];

export const eraLabels: Record<ClassificationEra, string> = {
  second: 'Second Agricultural Revolution (Topic 5.4)',
  green: 'Green Revolution (Topic 5.5)',
};
