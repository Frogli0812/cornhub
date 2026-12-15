export interface RegionProfile {
  id: string;
  name: string;
  summary: string;
  characteristics: string[];
  factors: {
    hyvAdoption: string;
    irrigation: string;
    infrastructure: string;
    research: string;
    financialAccess: string;
    challenges: string;
  };
  passage: string;
}

export const greenRevolutionRegions: RegionProfile[] = [
  {
    id: 'mexico',
    name: 'Mexico',
    summary:
      'An early center of improved wheat research and adoption, where suitable conditions and supporting infrastructure helped high-yield varieties take hold.',
    characteristics: [
      'Early development and adoption of improved wheat varieties',
      'Agricultural research focused on higher-yielding crops',
      'Suitable growing conditions in key production areas',
      'Supporting agricultural infrastructure that helped technologies spread',
    ],
    factors: {
      hyvAdoption: 'Early and relatively strong for improved wheat',
      irrigation: 'Available in key wheat-producing regions',
      infrastructure: 'Research and extension support aided adoption',
      research: 'Important early role in improved wheat breeding',
      financialAccess: 'More accessible for farmers in supported regions',
      challenges: 'Uneven benefits and environmental management needs',
    },
    passage:
      'Mexico became an early testing ground for improved wheat varieties. Agricultural researchers worked to develop crops that could produce higher yields under favorable conditions. In regions where irrigation, fertilizers, and supporting infrastructure were available, farmers could adopt these technologies more quickly. Mexico’s experience shows how technological innovation can expand food production when growing conditions and institutional support align—yet adoption still varied by place and farm capacity.',
  },
  {
    id: 'india',
    name: 'India',
    summary:
      'High-yield wheat expanded rapidly in irrigated states such as Punjab and Haryana, supported by inputs, policy, and investment—alongside lasting tradeoffs.',
    characteristics: [
      'Adoption of high-yield wheat varieties, especially in Punjab and Haryana',
      'Expansion of irrigation systems in key agricultural regions',
      'Use of fertilizers and other supporting agricultural inputs',
      'Government policies and agricultural investment that encouraged adoption',
      'Increased food production with environmental and socioeconomic tradeoffs',
    ],
    factors: {
      hyvAdoption: 'Rapid in irrigated wheat belts such as Punjab and Haryana',
      irrigation: 'Critical enabling factor in leading regions',
      infrastructure: 'Roads, markets, and input supply supported expansion',
      research: 'National and international research partnerships',
      financialAccess: 'Stronger where credit and subsidies reached farmers',
      challenges: 'Groundwater stress, chemical dependence, and unequal access',
    },
    passage:
      'In India, high-yield wheat varieties spread especially quickly in states such as Punjab and Haryana, where irrigation systems and agricultural inputs were more available. Government policies and investment helped farmers obtain seeds, fertilizers, and water. Food production rose substantially in these regions. At the same time, intensive irrigation and chemical use created environmental pressures, and not all farmers could equally afford the new package of technologies. India’s Green Revolution experience illustrates both rapid productivity gains and uneven social and ecological costs.',
  },
  {
    id: 'ssa',
    name: 'Sub-Saharan Africa',
    summary:
      'Adoption has been more uneven across countries, crops, and environments—shaped by irrigation limits, infrastructure, credit, and diverse local conditions.',
    characteristics: [
      'More uneven adoption across countries and agricultural systems',
      'Limited irrigation in many areas',
      'Infrastructure and transportation constraints',
      'Limited access to credit and agricultural inputs in many places',
      'Diverse environmental conditions and local crop requirements',
      'Challenges in research, distribution, and investment',
    ],
    factors: {
      hyvAdoption: 'Uneven; varies widely by country, crop, and locality',
      irrigation: 'Limited in many farming systems',
      infrastructure: 'Transport and market access often constrain inputs and sales',
      research: 'Needs often mismatched to diverse local crops and environments',
      financialAccess: 'Credit and input markets frequently limited',
      challenges: 'Heterogeneous climates, crops, institutions, and investment gaps',
    },
    passage:
      'Across Sub-Saharan Africa, Green Revolution technologies did not spread uniformly. Many farming systems have limited irrigation, and infrastructure or transportation constraints can make seeds, fertilizers, and markets harder to reach. Access to credit and agricultural inputs varies widely. Importantly, Sub-Saharan Africa is not a single agricultural region: climates, soils, staple crops, and institutions differ from country to country and even within countries. Challenges in research, distribution, and investment have made outcomes highly place-specific rather than a single continental pattern.',
  },
];

export const comparisonFactors = [
  { key: 'hyvAdoption' as const, label: 'HYV adoption' },
  { key: 'irrigation' as const, label: 'Irrigation' },
  { key: 'infrastructure' as const, label: 'Infrastructure' },
  { key: 'research' as const, label: 'Agricultural research' },
  { key: 'financialAccess' as const, label: 'Financial access' },
  { key: 'challenges' as const, label: 'Major challenges' },
];
