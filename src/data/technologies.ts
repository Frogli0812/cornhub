export type TechCategory = 'Land ownership' | 'Planting methods' | 'Livestock management' | 'Tools & machines';

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  context: string;
  what: string;
  how: string;
  impact: string;
}

/**
 * The seven key developments from the Topic 5.4 handout, grouped by the four
 * areas Britain changed: land ownership, planting methods, livestock
 * management, and tools. These changes worked together.
 */
export const secondAgTechnologies: Technology[] = [
  {
    id: 'enclosure',
    name: 'Enclosure Movement',
    category: 'Land ownership',
    context:
      'Britain, during the long Second Agricultural Revolution (1600s to early 1800s), as open fields and common land were reorganized.',
    what: 'The consolidation of scattered strips and common land into larger, privately controlled farms.',
    how: 'Enclosed land was marked by hedges, fences, walls, or ditches—but the key idea is private control, not just the barriers. One owner now decided how a consolidated farm was used.',
    impact:
      'Enclosure changed who controlled land and made commercial, mechanized farming easier. Villagers who had relied on common land lost access to it.',
  },
  {
    id: 'norfolk',
    name: 'Norfolk Four-Course Rotation',
    category: 'Planting methods',
    context: 'A planting method (also called crop rotation) that spread on British farms during the Second Agricultural Revolution.',
    what: 'A four-year cycle of wheat, turnips, barley, and clover moving across four fields.',
    how: 'Each field grows a different crop each year. Turnips and clover feed livestock and help keep the soil fertile, so a field never has to sit empty to recover.',
    impact: 'Kept soil fertile and reduced the need to leave land fallow, so more land stayed in production every year and output rose.',
  },
  {
    id: 'selective-breeding',
    name: 'Selective Breeding',
    category: 'Livestock management',
    context: 'A change in livestock management as farmers took deliberate control of which animals reproduced.',
    what: 'Breeding animals for useful traits.',
    how: 'Farmers selected for size, faster growth, meat, milk, wool, and feed efficiency, pairing animals with those traits so they became more common in later generations.',
    impact: 'Produced bigger, faster-growing animals that gave more meat, milk, and wool from the same feed—more food per animal.',
  },
  {
    id: 'seed-drill',
    name: 'Seed Drill',
    category: 'Tools & machines',
    context: 'An early Second Agricultural Revolution tool that replaced scattering seed by hand.',
    what: 'A device that planted seeds in rows.',
    how: 'Instead of broadcasting seed across a field, the drill dropped seed into evenly spaced rows at a steady depth.',
    impact: 'Reduced wasted seed and produced better germination and easier weeding, so more of each planting became harvestable grain.',
  },
  {
    id: 'reaper',
    name: 'Reaper',
    category: 'Tools & machines',
    context: 'Part of the mechanization of harvest work during the Second Agricultural Revolution.',
    what: 'A machine that cut crops more quickly than hand harvesting.',
    how: 'A moving blade cut standing grain as the machine was pulled across the field, replacing the slow work of scythes and sickles.',
    impact: 'Harvests finished faster with fewer workers—more food per worker, which meant fewer farm hands were needed.',
  },
  {
    id: 'threshing',
    name: 'Threshing Machine',
    category: 'Tools & machines',
    context: 'Mechanized the step that followed harvest, traditionally done by hand with flails.',
    what: 'A machine that separated grain from the stalks.',
    how: 'Harvested stalks were fed into the machine, which beat the grain loose and separated it from the straw.',
    impact: 'Removed a heavy, labor-intensive job from the farm calendar and sped grain toward storage and market.',
  },
  {
    id: 'mouldboard',
    name: 'Mouldboard Plow',
    category: 'Tools & machines',
    context: 'An improved plow design used as farmers invested more in preparing fields.',
    what: 'A plow that turned the soil to prepare it for planting.',
    how: 'The blade cut into the ground while the curved mouldboard lifted and turned the soil over, burying weeds and loosening the seedbed.',
    impact: 'Prepared fields more thoroughly and more quickly, supporting the other planting improvements.',
  },
];

export type CropId = 'wheat' | 'turnips' | 'barley' | 'clover';

export interface NorfolkCrop {
  id: CropId;
  name: string;
  kind: 'Grain' | 'Fodder';
  role: string;
  soil: string;
  color: string;
  ink: string;
}

export const norfolkCrops: NorfolkCrop[] = [
  {
    id: 'wheat',
    name: 'Wheat',
    kind: 'Grain',
    role: 'Staple grain harvested for bread.',
    soil: 'Draws on the fertility built up by the previous clover year.',
    color: '#D5AA55',
    ink: '#2c2418',
  },
  {
    id: 'turnips',
    name: 'Turnips',
    kind: 'Fodder',
    role: 'Root crop fed to livestock through the winter.',
    soil: 'Replaces a bare fallow year; weeding between rows keeps the field clean.',
    color: '#7BA05B',
    ink: '#fffdf8',
  },
  {
    id: 'barley',
    name: 'Barley',
    kind: 'Grain',
    role: 'Second grain crop for food, feed, and brewing.',
    soil: 'Follows turnips on a clean, worked field.',
    color: '#C4A35A',
    ink: '#2c2418',
  },
  {
    id: 'clover',
    name: 'Clover',
    kind: 'Fodder',
    role: 'Grazed or cut for livestock feed.',
    soil: 'Keeps the soil fertile (clover returns nitrogen to the soil) so wheat can follow.',
    color: '#355E46',
    ink: '#fffdf8',
  },
];

/** Year 1 arrangement; subsequent years rotate so each field moves to the next crop in the cycle */
export const norfolkYear1: CropId[] = ['wheat', 'turnips', 'barley', 'clover'];

export function getNorfolkYear(yearIndex: number): CropId[] {
  const n = norfolkYear1.length;
  const offset = ((yearIndex % n) + n) % n;
  return norfolkYear1.map((_, i) => norfolkYear1[(i + offset) % n]);
}
