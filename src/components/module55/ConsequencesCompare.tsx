import { CauseEffectChain, type ChainStep } from '../shared/CauseEffectChain';
import { environmentalConsequences, positiveConsequences, socialConsequences } from '../../data/greenRevolution';

const fertilizerChain: ChainStep[] = [
  { id: 'f1', label: 'Heavy fertilizer use', detail: 'Farmers apply large amounts of chemical fertilizer so HYV crops can grow quickly and fields can be cropped more than once a year.' },
  { id: 'f2', label: 'Chemical runoff', detail: 'Rain and irrigation water wash nutrients the plants did not absorb off the fields and into ditches, streams, and rivers.' },
  { id: 'f3', label: 'Water pollution', detail: 'Downstream water carries excess nutrients; wells and rivers used by villages are affected.' },
  { id: 'f4', label: 'Eutrophication & ecosystem damage', detail: 'Excess nutrients feed algae blooms that strip oxygen from the water, killing fish and damaging aquatic ecosystems.' },
];

const irrigationChain: ChainStep[] = [
  { id: 'i1', label: 'Heavy irrigation', detail: 'Water is pumped from wells and groundwater or delivered by canals to keep HYV crops supplied on schedule.' },
  { id: 'i2', label: 'Groundwater depletion & poor drainage', detail: 'Aquifers are drawn down faster than rain refills them, while water that is applied but not drained sits in the soil.' },
  { id: 'i3', label: 'Evaporation & salt accumulation', detail: 'As standing water evaporates, the salts it carried are left behind near the surface, and waterlogged roots suffer.' },
  { id: 'i4', label: 'Soil salinization', detail: 'Salt builds up in the soil, reducing long-term soil productivity—the land that fed the boom becomes harder to farm.' },
];

const pesticideChain: ChainStep[] = [
  { id: 'p1', label: 'Intensive pesticide & herbicide use', detail: 'Uniform fields of one variety are vulnerable to pests, so chemical protection is applied repeatedly.' },
  { id: 'p2', label: 'Damage to non-target species', detail: 'Pollinators, soil life, birds, and fish are harmed alongside the pests.' },
  { id: 'p3', label: 'Resistance in pests & weeds', detail: 'Survivors breed, so the chemicals work less well over time and farmers need more of them.' },
];

export function ConsequencesCompare() {
  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        The Green Revolution had positive and negative consequences for both human populations and the environment.
        Weigh them side by side.
      </p>
      <div className="compare-cols">
        <div className="compare-cols__pos">
          <h4>Positive consequences</h4>
          <p>
            <strong>Food supply and security</strong>
          </p>
          <ul>
            {positiveConsequences.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="compare-cols__neg">
          <h4>Negative consequences</h4>
          <p>
            <strong>Unequal social and economic effects</strong>
          </p>
          <ul>
            {socialConsequences.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p style={{ marginTop: '0.75rem' }}>
            <strong>Environmental costs</strong>
          </p>
          <ul>
            {environmentalConsequences.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <h4 style={{ marginTop: '1.5rem' }}>Environmental cause-and-effect — click each step</h4>
      <CauseEffectChain steps={fertilizerChain} ariaLabel="Fertilizer runoff chain" tone="risk" intro="Chain 1 — Fertilizers" />
      <CauseEffectChain steps={irrigationChain} ariaLabel="Irrigation salinization chain" tone="risk" intro="Chain 2 — Irrigation" />
      <CauseEffectChain steps={pesticideChain} ariaLabel="Pesticide resistance chain" tone="risk" intro="Chain 3 — Pesticides" />

      <div className="callout callout--info">
        <strong>The same changes, both directions. </strong>
        The technologies that raised yields also drove many of the biggest environmental costs—especially water
        depletion, pollution, and biodiversity loss. And more food production can raise carrying capacity without
        solving hunger, because food security also depends on access and distribution.
      </div>
    </div>
  );
}
