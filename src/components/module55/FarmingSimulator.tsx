import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type Level = 'Low' | 'Moderate' | 'High';

interface Inputs {
  hyv: boolean;
  fertilizer: boolean;
  irrigation: boolean;
  mechanization: boolean;
}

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

function evaluate(inputs: Inputs) {
  const { hyv, fertilizer, irrigation, mechanization } = inputs;
  const support = (fertilizer ? 1 : 0) + (irrigation ? 1 : 0);

  let yieldLevel: Level = 'Low';
  if (hyv && support >= 2) yieldLevel = 'High';
  else if (hyv && support === 1) yieldLevel = 'Moderate';
  else if (!hyv && (fertilizer || irrigation)) yieldLevel = 'Moderate';
  else if (mechanization && !hyv && !fertilizer && !irrigation) yieldLevel = 'Low';

  const water: Level = irrigation ? (hyv ? 'High' : 'Moderate') : 'Low';
  const costs: Level =
    [hyv, fertilizer, irrigation, mechanization].filter(Boolean).length >= 3
      ? 'High'
      : [hyv, fertilizer, irrigation, mechanization].filter(Boolean).length >= 1
        ? 'Moderate'
        : 'Low';
  const env: Level =
    fertilizer && irrigation ? 'High' : fertilizer || irrigation ? 'Moderate' : 'Low';
  const labor: Level = mechanization ? 'Low' : hyv || fertilizer || irrigation ? 'Moderate' : 'High';

  let feedback =
    'Traditional low-input farming keeps costs and environmental pressure lower, but potential yield remains limited.';
  if (hyv && !fertilizer && !irrigation) {
    feedback =
      'HYV seeds alone rarely reach their potential. They typically need adequate water and nutrients—yield stays only moderate or low without supporting inputs.';
  } else if (hyv && fertilizer && irrigation) {
    feedback =
      'This package can raise potential yield substantially, but water demand, input costs, and environmental pressure also rise. Mechanization may further cut labor needs while adding cost.';
  } else if (fertilizer && irrigation && !hyv) {
    feedback =
      'Water and fertilizer can improve yields even without HYVs, yet the largest Green Revolution gains usually combine improved seeds with these inputs.';
  } else if (mechanization && !hyv) {
    feedback =
      'Mechanization speeds fieldwork and can reduce labor requirements, but without improved seeds and inputs it may not produce Green Revolution–scale yield jumps.';
  }

  return { yieldLevel, water, costs, env, labor, feedback };
}

function Switch({
  id,
  label,
  checked,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint: string;
}) {
  return (
    <div className="toggle-row">
      <div>
        <label htmlFor={id} style={{ fontWeight: 700 }}>
          {label}
        </label>
        <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{hint}</div>
      </div>
      <label className="switch">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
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
        <div
          className="meter__fill"
          style={{ width: levelWidth(level), background: levelColor(level, risk) }}
        />
      </div>
    </div>
  );
}

export function FarmingSimulator() {
  const [inputs, setInputs] = useState<Inputs>({
    hyv: false,
    fertilizer: false,
    irrigation: false,
    mechanization: false,
  });

  const result = useMemo(() => evaluate(inputs), [inputs]);

  function set<K extends keyof Inputs>(key: K, value: boolean) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="farm-sim">
      <div className="panel">
        <h4 className="panel__title">Agricultural inputs</h4>
        <Switch
          id="hyv"
          label="HYV seeds"
          checked={inputs.hyv}
          onChange={(v) => set('hyv', v)}
          hint="High-yield varieties with higher potential under good conditions"
        />
        <Switch
          id="fert"
          label="Synthetic fertilizer"
          checked={inputs.fertilizer}
          onChange={(v) => set('fertilizer', v)}
          hint="Supplies nutrients; can raise environmental pressure"
        />
        <Switch
          id="irr"
          label="Irrigation"
          checked={inputs.irrigation}
          onChange={(v) => set('irrigation', v)}
          hint="Reliable water—often needed for HYV performance"
        />
        <Switch
          id="mech"
          label="Mechanization"
          checked={inputs.mechanization}
          onChange={(v) => set('mechanization', v)}
          hint="Machines reduce labor time; raise capital costs"
        />
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          style={{ marginTop: '0.75rem' }}
          onClick={() =>
            setInputs({ hyv: false, fertilizer: false, irrigation: false, mechanization: false })
          }
        >
          <RotateCcw size={14} /> Reset inputs
        </button>
      </div>

      <div className="panel" aria-live="polite">
        <h4 className="panel__title">Qualitative outcomes</h4>
        <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginBottom: '1rem' }}>
          Indicators are instructional (Low / Moderate / High)—not invented scientific percentages.
        </p>
        <Meter label="Potential crop yield" level={result.yieldLevel} />
        <Meter label="Water demand" level={result.water} risk />
        <Meter label="Input costs" level={result.costs} risk />
        <Meter label="Environmental pressure" level={result.env} risk />
        <Meter label="Labor requirements" level={result.labor} />
        <div className="callout">{result.feedback}</div>
      </div>
    </div>
  );
}
