export interface Technology {
  id: string;
  name: string;
  context: string;
  what: string;
  how: string;
  impact: string;
}

export const secondAgTechnologies: Technology[] = [
  {
    id: 'enclosure',
    name: 'Enclosure Movement',
    context: 'Britain, especially from the 18th century onward, through Enclosure Acts and private consolidation of land.',
    what: 'The conversion of open-field and common lands into privately owned, fenced or hedged holdings.',
    how: 'Scattered strips and shared grazing rights were replaced by consolidated private fields under clearer ownership and management.',
    impact: 'Enabled more controlled investment in land improvement and farming methods, but also displaced some rural populations who lost access to common land.',
  },
  {
    id: 'norfolk',
    name: 'Norfolk Four-Course Rotation',
    context: 'Developed and popularized in Britain, associated with improved mixed farming systems.',
    what: 'A four-year rotation of wheat, turnips, barley, and clover across fields.',
    how: 'Crops cycle so that nitrogen-fixing clover and livestock fodder crops replace the need to leave land fallow each year.',
    impact: 'Improved soil fertility, increased livestock feed, and raised overall agricultural productivity without continuous fallowing.',
  },
  {
    id: 'selective-breeding',
    name: 'Selective Livestock Breeding',
    context: 'Practiced more systematically during the Second Agricultural Revolution in Britain and elsewhere.',
    what: 'Choosing breeding animals with desirable traits such as size, strength, milk yield, or wool quality.',
    how: 'Farmers deliberately paired animals with useful characteristics so those traits became more common over generations.',
    impact: 'Improved livestock quality and productivity, supporting greater meat, dairy, wool, and draft-animal output.',
  },
  {
    id: 'seed-drill',
    name: 'Seed Drill',
    context: 'Associated with Jethro Tull in early 18th-century Britain.',
    what: 'A machine that planted seeds in regular rows at more consistent depths.',
    how: 'Instead of broadcasting seed by hand, the drill placed seed in controlled lines, improving spacing and germination conditions.',
    impact: 'Reduced seed waste and improved planting efficiency, contributing to higher and more reliable crop stands.',
  },
  {
    id: 'reaper',
    name: 'Reaper',
    context: 'Nineteenth-century mechanization of harvest work, building on earlier agricultural innovation.',
    what: 'A machine that cut and gathered grain crops during harvest.',
    how: 'Mechanized cutting replaced much of the slow, labor-intensive hand harvesting with scythes or sickles.',
    impact: 'Greatly increased harvesting efficiency and reduced the labor needed to bring grain crops in quickly.',
  },
  {
    id: 'threshing',
    name: 'Threshing Machine',
    context: 'Part of the broader mechanization of grain processing during the Second Agricultural Revolution.',
    what: 'A machine that separated grain from harvested stalks and other plant material.',
    how: 'Mechanical action replaced much of the heavy hand threshing traditionally done with flails.',
    impact: 'Reduced the labor required for threshing and sped up preparation of grain for storage and sale.',
  },
  {
    id: 'mouldboard',
    name: 'Mouldboard Plow',
    context: 'Improved plow designs became more widely used as farmers invested in field preparation.',
    what: 'A plow that cuts into soil and turns it over using a curved mouldboard.',
    how: 'The blade slices the soil while the mouldboard lifts and overturns it, burying weeds and loosening the seedbed.',
    impact: 'Helped prepare fields more effectively for cultivation and supported more productive planting.',
  },
];

export type CropId = 'wheat' | 'turnips' | 'barley' | 'clover';

export interface NorfolkCrop {
  id: CropId;
  name: string;
  role: string;
  color: string;
}

export const norfolkCrops: NorfolkCrop[] = [
  { id: 'wheat', name: 'Wheat', role: 'Staple grain crop grown for human food.', color: '#D5AA55' },
  { id: 'turnips', name: 'Turnips', role: 'Provide winter fodder for livestock.', color: '#7BA05B' },
  { id: 'barley', name: 'Barley', role: 'Important grain crop for food and feed.', color: '#C4A35A' },
  { id: 'clover', name: 'Clover', role: 'Livestock fodder that replenishes soil nitrogen through nitrogen fixation.', color: '#355E46' },
];

/** Year 1 arrangement; subsequent years rotate left by yearIndex */
export const norfolkYear1: CropId[] = ['wheat', 'turnips', 'barley', 'clover'];

export function getNorfolkYear(yearIndex: number): CropId[] {
  const n = norfolkYear1.length;
  const offset = ((yearIndex % n) + n) % n;
  return norfolkYear1.map((_, i) => norfolkYear1[(i + offset) % n]);
}
