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
  options: MCQOption[];
  explanation: string;
}

export const diffusionQuiz: MCQQuestion[] = [
  {
    id: 'diff-1',
    prompt:
      'European settlers bring wheat seed to the Americas and plant it on new farms. Which type of diffusion best describes this spread of wheat cultivation?',
    options: [
      {
        id: 'a',
        text: 'Relocation diffusion',
        correct: true,
      },
      {
        id: 'b',
        text: 'Stimulus diffusion',
        correct: false,
        whyWrong:
          'Stimulus diffusion involves local adaptation of an idea. Here the crop itself moved with people.',
      },
      {
        id: 'c',
        text: 'Hierarchical diffusion only',
        correct: false,
        whyWrong:
          'Hierarchical diffusion spreads through ranked social or urban levels; this example centers on physical movement.',
      },
      {
        id: 'd',
        text: 'Contagious diffusion only',
        correct: false,
        whyWrong:
          'Contagious diffusion emphasizes rapid person-to-person spread nearby; the key process here is relocation of people and seed.',
      },
    ],
    explanation:
      'Relocation diffusion involves the movement of people or objects. Settlers physically carried wheat seed to a new place, so the practice relocated with them.',
  },
  {
    id: 'diff-2',
    prompt:
      'A farming community learns about row planting from another region, then adapts the idea using local tools and crop spacing suited to its own climate. This is best described as:',
    options: [
      {
        id: 'a',
        text: 'Relocation diffusion',
        correct: false,
        whyWrong:
          'Relocation requires physical movement of people or objects as the main carrier; here the idea spreads and is modified locally.',
      },
      {
        id: 'b',
        text: 'Stimulus diffusion',
        correct: true,
      },
      {
        id: 'c',
        text: 'Absolute barrier to diffusion',
        correct: false,
        whyWrong: 'The practice did spread; adaptation is not a barrier.',
      },
      {
        id: 'd',
        text: 'Independent invention only',
        correct: false,
        whyWrong:
          'Independent invention means developing a practice without contact. Here an outside idea was received and adapted.',
      },
    ],
    explanation:
      'Stimulus diffusion spreads an underlying idea that receiving communities adapt. The core practice moves, but local tools and spacing change how it is applied.',
  },
];

export const module54Check: MCQQuestion[] = [
  {
    id: 'm54-1',
    prompt:
      'Which sequence best summarizes how enclosure and agricultural improvements connected to industrialization?',
    options: [
      {
        id: 'a',
        text: 'Land consolidation → higher productivity → surplus & rural displacement → urban labor supply',
        correct: true,
      },
      {
        id: 'b',
        text: 'HYV seeds → chemical fertilizers → irrigation → higher yields',
        correct: false,
        whyWrong: 'That sequence describes Green Revolution technologies, not the Second Agricultural Revolution.',
      },
      {
        id: 'c',
        text: 'Columbian Exchange → potato diffusion → European famine',
        correct: false,
        whyWrong: 'The Columbian Exchange belongs to agricultural origins/diffusion, not enclosure-industrialization links.',
      },
      {
        id: 'd',
        text: 'Open-field farming → common grazing → reduced investment → factory growth',
        correct: false,
        whyWrong: 'Open-field systems generally limited consolidation and investment; enclosure moved in the opposite direction.',
      },
    ],
    explanation:
      'Enclosure consolidated land and supported investment and productivity gains. Surpluses and displacement of some rural people contributed to urban labor supplies—alongside other economic and social factors, not as the sole cause of industrialization.',
  },
];

export const apChallengeMCQ: MCQQuestion[] = [
  {
    id: 'ap-1',
    prompt:
      'Around 11,000 BC, wheat, barley, sheep, and goats were domesticated in which agricultural hearth?',
    options: [
      { id: 'a', text: 'Mesoamerica', correct: false, whyWrong: 'Mesoamerica is associated with maize and beans around 8,000 BC.' },
      { id: 'b', text: 'Fertile Crescent', correct: true },
      { id: 'c', text: 'Andean Highlands', correct: false, whyWrong: 'The Andes are linked to potatoes and camelids, not this earliest wheat-barley package.' },
      { id: 'd', text: 'Yangtze River basin only', correct: false, whyWrong: 'East Asia is important for rice and millet, not the Fertile Crescent package named here.' },
    ],
    explanation: 'The Fertile Crescent in Southwest Asia is the hearth associated with early domestication of wheat, barley, sheep, and goats around 11,000 BC.',
  },
  {
    id: 'ap-2',
    prompt: 'Maize moving from the Americas to Europe after 1492 is an example of crop spread through the:',
    options: [
      { id: 'a', text: 'Enclosure Movement', correct: false, whyWrong: 'Enclosure reorganized landholding in Britain; it did not move New World crops to Europe.' },
      { id: 'b', text: 'Norfolk four-course system', correct: false, whyWrong: 'That rotation improved British farming productivity but is not the global crop transfer process.' },
      { id: 'c', text: 'Columbian Exchange', correct: true },
      { id: 'd', text: 'Green Revolution', correct: false, whyWrong: 'The Green Revolution is a 20th-century package of HYVs and inputs, not post-1492 biological exchange.' },
    ],
    explanation: 'The Columbian Exchange transferred crops, animals, and other biota between the New World and Old World after 1492, including maize moving to Europe and beyond.',
  },
  {
    id: 'ap-3',
    prompt: 'Which innovation is most directly associated with planting seeds in regular rows at consistent depths?',
    options: [
      { id: 'a', text: 'Threshing machine', correct: false, whyWrong: 'Threshing separates grain from stalks after harvest.' },
      { id: 'b', text: 'Reaper', correct: false, whyWrong: 'The reaper mechanized harvesting, not planting.' },
      { id: 'c', text: 'Seed drill (Jethro Tull)', correct: true },
      { id: 'd', text: 'HYV rice IR8', correct: false, whyWrong: 'IR8 is a Green Revolution rice variety, not a Second Agricultural Revolution planting machine.' },
    ],
    explanation: 'The seed drill, associated with Jethro Tull, planted seeds in regular rows at more consistent depths, reducing waste and improving planting efficiency.',
  },
  {
    id: 'ap-4',
    prompt:
      'The map shows agricultural chemical runoff and soil salinization in parts of South Asia. Which agricultural development most directly contributed to these patterns?',
    stimulus:
      'Visual stimulus (conceptual): Intensively farmed irrigated districts in South Asia show elevated chemical runoff into waterways and salt accumulation in soils where irrigation and evaporation are intensive.',
    options: [
      { id: 'a', text: 'The First Agricultural Revolution', correct: false, whyWrong: 'Early domestication created farming but not synthetic fertilizer packages or modern intensive irrigation systems linked to these patterns.' },
      { id: 'b', text: 'The Second Agricultural Revolution', correct: false, whyWrong: 'Mechanization and European agricultural reforms raised productivity earlier, but South Asian chemical runoff and salinization patterns are most directly tied to Green Revolution intensification.' },
      { id: 'c', text: 'The Green Revolution', correct: true },
      { id: 'd', text: 'The Columbian Exchange', correct: false, whyWrong: 'The Columbian Exchange redistributed crops and animals globally; it did not introduce 20th-century fertilizer/pesticide packages or modern irrigation intensity.' },
    ],
    explanation:
      'Green Revolution agriculture combined HYVs with fertilizers, pesticides, and intensive irrigation. Heavy fertilizer use can drive chemical runoff and water pollution; intensive irrigation can lead to salt accumulation and soil salinization.',
  },
  {
    id: 'ap-5',
    prompt:
      'Why did Green Revolution outcomes differ between irrigated wheat regions of India and many parts of Sub-Saharan Africa?',
    options: [
      {
        id: 'a',
        text: 'Because Sub-Saharan Africa is a single uniform agricultural region that rejected HYVs',
        correct: false,
        whyWrong: 'Sub-Saharan Africa is diverse across countries, crops, and environments; outcomes vary and should not be treated as one uniform pattern.',
      },
      {
        id: 'b',
        text: 'Because HYVs never require water or nutrients anywhere',
        correct: false,
        whyWrong: 'HYVs typically need suitable water, nutrients, and management to reach high yields.',
      },
      {
        id: 'c',
        text: 'Because differences in irrigation, infrastructure, credit, research fit, and local conditions shaped uneven adoption',
        correct: true,
      },
      {
        id: 'd',
        text: 'Because the Second Agricultural Revolution occurred only in Africa',
        correct: false,
        whyWrong: 'The Second Agricultural Revolution is associated primarily with earlier European agricultural change, not this regional Green Revolution contrast.',
      },
    ],
    explanation:
      'Geographic differences in irrigation access, infrastructure, financial access, research relevance, and local crop/environment conditions help explain uneven Green Revolution adoption and outcomes.',
  },
];

export type ClassificationEra = 'origins' | 'second' | 'green';

export interface ClassificationItem {
  id: string;
  label: string;
  era: ClassificationEra;
}

export const classificationItems: ClassificationItem[] = [
  { id: 'c1', label: 'Domestication', era: 'origins' },
  { id: 'c2', label: 'Agricultural hearths', era: 'origins' },
  { id: 'c3', label: 'Columbian Exchange', era: 'origins' },
  { id: 'c4', label: 'Crop diffusion', era: 'origins' },
  { id: 'c5', label: 'Enclosure Movement', era: 'second' },
  { id: 'c6', label: 'Seed Drill', era: 'second' },
  { id: 'c7', label: 'Reaper', era: 'second' },
  { id: 'c8', label: 'Threshing Machine', era: 'second' },
  { id: 'c9', label: 'Mouldboard Plow', era: 'second' },
  { id: 'c10', label: 'Selective Breeding', era: 'second' },
  { id: 'c11', label: 'Norfolk Four-Course Rotation', era: 'second' },
  { id: 'c12', label: 'High-Yield Variety Seeds', era: 'green' },
  { id: 'c13', label: 'IR8 Rice', era: 'green' },
  { id: 'c14', label: 'Synthetic Fertilizers', era: 'green' },
  { id: 'c15', label: 'Pesticides', era: 'green' },
  { id: 'c16', label: 'Mechanized Farming', era: 'green' },
  { id: 'c17', label: 'Intensive Irrigation', era: 'green' },
  { id: 'c18', label: 'Environmental Tradeoffs', era: 'green' },
];

export const eraLabels: Record<ClassificationEra, string> = {
  origins: 'Agricultural Origins & Diffusion',
  second: 'Second Agricultural Revolution',
  green: 'Green Revolution',
};
