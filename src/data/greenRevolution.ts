/**
 * Topic 5.5 data drawn from the course handout: the five technologies,
 * positive and negative consequences, and the factors that made adoption uneven.
 */

export interface GreenTech {
  id: 'hyv' | 'fertilizer' | 'pesticide' | 'irrigation' | 'mechanization';
  name: string;
  purpose: string;
  detail: string;
  dependency: string;
  cost: string;
}

export const greenTechnologies: GreenTech[] = [
  {
    id: 'hyv',
    name: 'High-yield variety (HYV) seeds',
    purpose: 'Produce more crops per unit of land.',
    detail:
      'Developed through selective breeding—so the original Green Revolution was not GMO agriculture. HYV grains put more of their growth into grain and respond strongly to fertilizer and water.',
    dependency: 'Reach their potential only with enough nutrients and water, so they pull the rest of the package along.',
    cost: 'Seed must often be purchased each season—a recurring cost.',
  },
  {
    id: 'fertilizer',
    name: 'Fertilizers',
    purpose: 'Add nutrients to help crops grow.',
    detail: 'Chemical inputs that feed the hungry HYV plants and make multiple cropping possible on the same field.',
    dependency: 'Most useful where HYV seeds and irrigation are also in use.',
    cost: 'Recurring purchase; runoff causes water pollution and eutrophication.',
  },
  {
    id: 'pesticide',
    name: 'Pesticides',
    purpose: 'Protect crops from pests.',
    detail: 'Dense, uniform fields of one variety are attractive to pests, so chemical protection became part of the package.',
    dependency: 'Demand rises as fields become larger and more uniform.',
    cost: 'Recurring purchase; damage to non-target species and resistance in pests and weeds.',
  },
  {
    id: 'irrigation',
    name: 'Irrigation',
    purpose: 'Supply water to farmland.',
    detail: 'Water from dams, canals, pumps, wells, and groundwater lets farmers plant on schedule and grow in the dry season.',
    dependency: 'The single most important condition—gains concentrated in irrigated regions.',
    cost: 'Groundwater depletion, salinization, and waterlogging from poor drainage.',
  },
  {
    id: 'mechanization',
    name: 'Mechanized farming',
    purpose: 'Use machines to improve efficiency.',
    detail:
      'Tractors, threshers, harvesters, and pumps increased labor productivity and made planting and harvest happen on time.',
    dependency: 'Requires capital to buy and fuel; pays off most on larger, consolidated farms.',
    cost: 'Reduced labor needs, contributing to rural unemployment; more fossil fuel use and greenhouse-gas emissions.',
  },
];

export const positiveConsequences = [
  'More dependable harvests where irrigation and inputs were available',
  'Higher yields per hectare—farmers got more grain from the same land',
  'Multiple cropping increased annual production',
  'Lower famine risk in some countries',
  'Greater food self-sufficiency',
  'Less dependence on imports or emergency aid',
];

export const socialConsequences = [
  'Wealthier farmers usually benefited most because they could afford the full package',
  'Small farmers often took on debt because seeds, chemicals, and machinery had recurring costs',
  'Farms often became larger and more consolidated',
  'Machinery reduced labor needs, contributing to rural unemployment and rural-to-urban migration',
  'Gains were concentrated in irrigated, well-connected regions',
];

export const environmentalConsequences = [
  'Groundwater depletion from heavy irrigation',
  'Salinization and waterlogging from poor drainage',
  'Fertilizer runoff causing water pollution and eutrophication',
  'Pesticide and herbicide damage to non-target species, plus resistance in pests and weeds',
  'Soil degradation, erosion, and compaction',
  'Biodiversity loss and genetic erosion when local varieties were replaced',
  'More fossil fuel use and more greenhouse-gas emissions',
];

/** The four conditions the handout says adoption depended on */
export interface AdoptionFactor {
  id: 'capital' | 'infrastructure' | 'government' | 'environment';
  label: string;
  question: string;
  yes: string;
  no: string;
}

export const adoptionFactors: AdoptionFactor[] = [
  {
    id: 'capital',
    label: 'Capital',
    question: 'Can the farm afford the full package—seeds, chemicals, and machinery—every season?',
    yes: 'Wealthier farmers could buy the whole package and capture most of the gains.',
    no: 'Small farmers had to borrow for recurring costs, and debt followed when harvests or prices disappointed.',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    question: 'Is the farm connected by roads, markets, and supply chains for inputs?',
    yes: 'Well-connected regions received inputs on time and sold surplus grain at good prices.',
    no: 'Remote farms struggled to obtain fertilizer and seed or to move grain to market.',
  },
  {
    id: 'government',
    label: 'Government support',
    question: 'Do policies, subsidies, and extension services back the new methods?',
    yes: 'Government support lowered the cost and risk of trying the package.',
    no: 'Without support, the package stayed out of reach for most farmers.',
  },
  {
    id: 'environment',
    label: 'Environment (irrigation)',
    question: 'Is reliable irrigation available from dams, canals, wells, or groundwater?',
    yes: 'Irrigated land delivered the dependable harvests that made HYVs worthwhile.',
    no: 'Rain-fed farms saw smaller, riskier gains, because HYVs need water to perform.',
  },
];

export interface SortStatement {
  id: string;
  text: string;
  answer: 'benefit' | 'cost';
}

/** Statements drawn from the handout for the who-gained / who-paid sort */
export const sortStatements: SortStatement[] = [
  { id: 's1', text: 'Grain production rose sharply and dependence on food aid fell', answer: 'benefit' },
  { id: 's2', text: 'Small farmers took on debt for seeds, chemicals, and machinery', answer: 'cost' },
  { id: 's3', text: 'More dependable harvests where irrigation and inputs were available', answer: 'benefit' },
  { id: 's4', text: 'Machinery reduced labor needs, pushing rural workers toward cities', answer: 'cost' },
  { id: 's5', text: 'Greater food self-sufficiency and less reliance on imports', answer: 'benefit' },
  { id: 's6', text: 'Gains concentrated in irrigated, well-connected regions', answer: 'cost' },
  { id: 's7', text: 'Multiple cropping increased annual production', answer: 'benefit' },
  { id: 's8', text: 'Farms became larger and more consolidated, squeezing out smallholders', answer: 'cost' },
];
