import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type Level = 'Low' | 'Moderate' | 'High';

interface Inputs {
  hyv: boolean;
  fertilizer: boolean;
  pesticide: boolean;
  irrigation: boolean;
  mechanization: boolean;
}

const EMPTY: Inputs = { hyv: false, fertilizer: false, pesticide: false, irrigation: false, mechanization: false };
const FULL: Inputs = { hyv: true, fertilizer: true, pesticide: true, irrigation: true, mechanization: true };

function levelColor(level: Level, risk = false) {
  if (risk) {
    if (level === 'Low') return 'var(--forest-soft)';
    if (level === 'Moderate') return 'var(--wheat)';
    return 'var(--terracotta)';
  }
  if (level === 'Low') return 'var(--terracotta-soft)';
  if (level === 'Moderate') return 'var(--wheat)';
  return 'var(--forest)';
}

function levelWidth(level: Level) {
  if (level === 'Low') return '28%';
  if (level === 'Moderate') return '58%';
  return '92%';
}

interface Result {
  yieldLevel: Level;
  reliability: Level;
  water: Level;
  costs: Level;
  env: Level;
  labor: Level;
  feedback: string;
  warnings: string[];
}

function evaluate(inputs: Inputs): Result {
  const { hyv, fertilizer, pesticide, irrigation, mechanization } = inputs;
  const count = Object.values(inputs).filter(Boolean).length;
  const support = (fertilizer ? 1 : 0) + (irrigation ? 1 : 0);

  let yieldLevel: Level = 'Low';
  if (hyv && support === 2) yieldLevel = 'High';
  else if (hyv && support === 1) yieldLevel = 'Moderate';
  else if (!hyv && support >= 1) yieldLevel = 'Moderate';

  const reliability: Level = irrigation ? (fertilizer || hyv ? 'High' : 'Moderate') : 'Low';
  const water: Level = irrigation ? (hyv ? 'High' : 'Moderate') : 'Low';
  const costs: Level = count >= 4 ? 'High' : count >= 2 ? 'Moderate' : count === 1 ? 'Moderate' : 'Low';
  const envScore = (fertilizer ? 1 : 0) + (irrigation ? 1 : 0) + (pesticide ? 1 : 0) + (mechanization ? 0.5 : 0);
  const env: Level = envScore >= 2.5 ? 'High' : envScore >= 1 ? 'Moderate' : 'Low';
  const labor: Level = mechanization ? 'Low' : count >= 2 ? 'Moderate' : 'High';

  const warnings: string[] = [];
  if (fertilizer) warnings.push('Fertilizer runoff can cause water pollution and eutrophication downstream.');
  if (irrigation) warnings.push('Heavy irrigation draws down groundwater; poor drainage leads to salinization and waterlogging.');
  if (pesticide) warnings.push('Pesticides can harm non-target species, and pests and weeds can develop resistance.');
  if (hyv && count >= 3) warnings.push('Replacing local varieties with one HYV causes biodiversity loss and genetic erosion.');
  if (mechanization) warnings.push('Machines cut labor needs—good for output per worker, but a driver of rural unemployment and migration—and burn fossil fuels.');
  if (costs === 'High') warnings.push('Seeds, chemicals, and machinery are recurring costs; a small farmer without capital or credit risks debt.');

  let feedback = 'Traditional low-input farming keeps costs and environmental pressure low, but yield stays limited and a dry year still means a poor harvest.';
  if (count === 5) {
    feedback =
      'The full package. Yield potential and reliability are high, and this is how national grain output rose sharply in the standard case of India. But water demand, costs, and environmental pressure are also high—so who can afford this, and where is the water coming from?';
  } else if (hyv && !fertilizer && !irrigation) {
    feedback =
      'HYV seeds alone rarely deliver. They produce more crops per unit of land only with enough nutrients and water, so yield stays low or moderate—and you have already paid for the seed.';
  } else if (hyv && fertilizer && irrigation) {
    feedback =
      'Seeds, nutrients, and water together unlock the high yields of the Green Revolution. Add pesticides and machines to protect and speed up the harvest, but notice how costs and environmental pressure climb with each addition.';
  } else if (!hyv && fertilizer && irrigation) {
    feedback =
      'Water and fertilizer improve ordinary varieties, but the biggest gains came when HYV seeds were added to this base. This is a moderate-yield farm with moderate costs.';
  } else if (irrigation && !fertilizer && !hyv) {
    feedback =
      'Irrigation alone makes harvests more dependable—that is why gains concentrated in irrigated regions—but without HYV seeds and nutrients the yield jump is modest.';
  } else if (mechanization && count === 1) {
    feedback =
      'Machines raise output per worker and keep planting and harvest on time, but they do not raise output per hectare by themselves. Fewer workers are needed, which is where rural job loss begins.';
  } else if (hyv && support === 1) {
    feedback = irrigation
      ? 'HYV seeds with water but no added nutrients: a moderate gain. The hungry new varieties need fertilizer to reach their potential.'
      : 'HYV seeds with fertilizer but no irrigation: a moderate, risky gain. Without dependable water the package underperforms in a dry season.';
  } else if (count >= 2) {
    feedback = 'A partial package gives partial results. The Green Revolution worked as a system—each input you add raises both potential yield and the costs that came with it.';
  }

  return { yieldLevel, reliability, water, costs, env, labor, feedback, warnings };
}

function Switch({ id, label, checked, onChange, hint }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void; hint: string }) {
  return (
    <div className="toggle-row">
      <div>
        <label htmlFor={id} style={{ fontWeight: 700 }}>
          {label}
        </label>
        <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{hint}</div>
      </div>
      <label className="switch" aria-label={`Toggle ${label}`}>
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="switch__track">
          <span className="switch__thumb" />
        </span>
      </label>
    </div>
  );
}

function Meter({ label, level, risk }: { label: string; level: Level; risk?: boolean }) {
  return (
    <div className="meter">
      <div className="meter__label">
        <span>{label}</span>
        <strong>{level}</strong>
      </div>
      <div className="meter__bar" aria-hidden>
        <div className="meter__fill" style={{ width: levelWidth(level), background: levelColor(level, risk) }} />
      </div>
    </div>
  );
}

export function FarmingSimulator() {
  const [inputs, setInputs] = useState<Inputs>(EMPTY);
  const result = useMemo(() => evaluate(inputs), [inputs]);

  function set<K extends keyof Inputs>(key: K, value: boolean) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        Run a hypothetical farm. Switch inputs on and off to see how the package changes yield, reliability, water
        demand, costs, environmental pressure, and labor needs.
      </p>
      <div className="farm-sim">
        <div className="panel">
          <h4 className="panel__title">Agricultural inputs</h4>
          <Switch id="sim-hyv" label="HYV seeds" checked={inputs.hyv} onChange={(v) => set('hyv', v)} hint="Produce more crops per unit of land—if fed and watered" />
          <Switch id="sim-fert" label="Fertilizers" checked={inputs.fertilizer} onChange={(v) => set('fertilizer', v)} hint="Add nutrients to help crops grow" />
          <Switch id="sim-pest" label="Pesticides" checked={inputs.pesticide} onChange={(v) => set('pesticide', v)} hint="Protect crops from pests" />
          <Switch id="sim-irr" label="Irrigation" checked={inputs.irrigation} onChange={(v) => set('irrigation', v)} hint="Water from dams, canals, pumps, wells, groundwater" />
          <Switch id="sim-mech" label="Mechanized farming" checked={inputs.mechanization} onChange={(v) => set('mechanization', v)} hint="Tractors, threshers, harvesters, pumps" />
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setInputs(EMPTY)}>
              <RotateCcw size={14} /> Reset inputs
            </button>
            <button type="button" className="btn btn--accent btn--sm" onClick={() => setInputs(FULL)}>
              Apply the full package
            </button>
          </div>
        </div>

        <div className="panel" aria-live="polite">
          <h4 className="panel__title">Qualitative outcomes</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginBottom: '1rem' }}>
            Indicators are instructional (Low / Moderate / High), not measured statistics.
          </p>
          <Meter label="Potential yield per hectare" level={result.yieldLevel} />
          <Meter label="Harvest reliability" level={result.reliability} />
          <Meter label="Water demand" level={result.water} risk />
          <Meter label="Recurring input costs" level={result.costs} risk />
          <Meter label="Environmental pressure" level={result.env} risk />
          <Meter label="Labor requirements" level={result.labor} />
          <div className="callout">{result.feedback}</div>
          {result.warnings.length > 0 && (
            <ul className="sim-warnings" aria-label="Tradeoffs to notice">
              {result.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
