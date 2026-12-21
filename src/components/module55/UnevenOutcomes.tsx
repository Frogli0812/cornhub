import { useMemo, useState } from 'react';
import { RotateCcw, Scale } from 'lucide-react';
import { adoptionFactors, sortStatements, type AdoptionFactor } from '../../data/greenRevolution';

type FactorState = Record<AdoptionFactor['id'], boolean>;
type SortChoice = 'benefit' | 'cost' | null;

const ALL_ON: FactorState = { capital: true, infrastructure: true, government: true, environment: true };
const ALL_OFF: FactorState = { capital: false, infrastructure: false, government: false, environment: false };

const presets: { id: string; label: string; state: FactorState; description: string }[] = [
  {
    id: 'large',
    label: 'Large irrigated farm in a well-connected region',
    state: ALL_ON,
    description: 'A wealthier farmer with canal or tube-well irrigation, roads to market, and government-backed inputs.',
  },
  {
    id: 'small',
    label: 'Small rain-fed farm far from markets',
    state: ALL_OFF,
    description: 'A smallholder who depends on rainfall, lacks credit, and is far from roads and supply depots.',
  },
  {
    id: 'mixed',
    label: 'Small irrigated farm, little capital',
    state: { capital: false, infrastructure: true, government: true, environment: true },
    description: 'Water and support are available, but the farmer must borrow to buy the package each season.',
  },
];

function adoptionLevel(state: FactorState) {
  const n = Object.values(state).filter(Boolean).length;
  if (n === 4) return { label: 'Full adoption likely', tone: 'ok' as const };
  if (n >= 2) return { label: 'Partial, risky adoption', tone: 'warn' as const };
  return { label: 'Adoption unlikely', tone: 'no' as const };
}

export function UnevenOutcomes() {
  const [state, setState] = useState<FactorState>(ALL_ON);
  const [sorted, setSorted] = useState<Record<string, SortChoice>>({});
  const [sortChecked, setSortChecked] = useState(false);
  const [response, setResponse] = useState('');
  const [feedback, setFeedback] = useState<string[] | null>(null);

  const level = adoptionLevel(state);
  const onCount = Object.values(state).filter(Boolean).length;

  const outcomeText = useMemo(() => {
    if (onCount === 4) {
      return 'This farm can afford and use the whole package. Yields and reliability rise, surplus reaches market, and the farmer captures most of the gains. This is where national grain output came from.';
    }
    if (onCount === 0) {
      return 'None of the conditions the handout names are present. The package is out of reach, so this farm sees little of the yield gain—but it still feels the effects as larger farms consolidate land and machines cut local jobs.';
    }
    const missing = adoptionFactors.filter((f) => !state[f.id]).map((f) => f.label.toLowerCase());
    return `Some conditions are present, but ${missing.join(' and ')} ${missing.length === 1 ? 'is' : 'are'} missing. The farmer may adopt part of the package, yet recurring costs without a secure harvest or market is how small farmers fall into debt.`;
  }, [state, onCount]);

  const sortScore = sortStatements.filter((s) => sorted[s.id] === s.answer).length;
  const allSorted = sortStatements.every((s) => sorted[s.id]);

  function review() {
    const t = response.trim().toLowerCase();
    const factors = [
      { keys: ['capital', 'afford', 'wealth', 'money', 'credit', 'debt', 'cost'], label: 'capital' },
      { keys: ['infrastructure', 'road', 'market', 'transport', 'connected'], label: 'infrastructure' },
      { keys: ['government', 'policy', 'subsid', 'support', 'invest'], label: 'government support' },
      { keys: ['environment', 'irrigat', 'water', 'rain', 'climate', 'groundwater'], label: 'environment / irrigation' },
    ];
    const used = factors.filter((f) => f.keys.some((k) => t.includes(k))).map((f) => f.label);
    const people = ['small farmer', 'wealthier', 'large farm', 'smallholder', 'poor', 'rich', 'who could', 'afford'].some((k) => t.includes(k));
    const causal = ['because', 'led to', 'so ', 'which', 'therefore', 'as a result', 'meant', 'depend'].some((k) => t.includes(k));
    const notes: string[] = [];
    if (used.length >= 2) notes.push(`You used ${used.length} of the handout's adoption factors (${used.join(', ')})—a strong comparison.`);
    else if (used.length === 1) notes.push(`You named one factor (${used[0]}). Add at least one more: adoption depended on capital, infrastructure, government support, and environment.`);
    else notes.push('Name the factors that shaped adoption: capital, infrastructure, government support, and environment (such as irrigation).');
    if (people) notes.push('You identify who gained and who lost, which is the heart of the uneven-outcomes argument.');
    else notes.push('Say who benefited and who did not—wealthier farmers who could afford the full package versus small farmers facing recurring costs.');
    if (causal) notes.push('Your answer explains cause and effect rather than listing facts.');
    else notes.push('Strengthen the reasoning with connectors such as "because" or "which led to" so each factor is tied to an outcome.');
    if (t.length < 80) notes.push('Aim for three or four sentences so a reader can follow the comparison.');
    setFeedback(notes);
  }

  function resetAll() {
    setState(ALL_ON);
    setSorted({});
    setSortChecked(false);
    setResponse('');
    setFeedback(null);
  }

  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        Green Revolution diffusion was uneven because adoption depended on <strong>capital</strong>,{' '}
        <strong>infrastructure</strong>, <strong>government support</strong>, and <strong>environment</strong>. Gains
        concentrated in irrigated, well-connected regions and among farmers who could afford the full package.
      </p>

      {/* Part 1: Who could adopt the package? */}
      <h4>1. Who could adopt the package?</h4>
      <div className="factor-tags" role="group" aria-label="Farm presets">
        {presets.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`factor-tag${JSON.stringify(state) === JSON.stringify(p.state) ? ' is-active' : ''}`}
            onClick={() => setState(p.state)}
            title={p.description}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="farm-sim">
        <div className="panel">
          <h4 className="panel__title">Conditions on this farm</h4>
          {adoptionFactors.map((f) => (
            <div key={f.id} className="toggle-row">
              <div>
                <label htmlFor={`adopt-${f.id}`} style={{ fontWeight: 700 }}>
                  {f.label}
                </label>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{f.question}</div>
              </div>
              <label className="switch" aria-label={`Toggle ${f.label}`}>
                <input
                  id={`adopt-${f.id}`}
                  type="checkbox"
                  checked={state[f.id]}
                  onChange={(e) => setState((prev) => ({ ...prev, [f.id]: e.target.checked }))}
                />
                <span className="switch__track">
                  <span className="switch__thumb" />
                </span>
              </label>
            </div>
          ))}
        </div>
        <div className="panel" aria-live="polite">
          <h4 className="panel__title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Scale size={18} aria-hidden /> Likely outcome
          </h4>
          <span className={`chip ${level.tone === 'ok' ? 'chip--green' : level.tone === 'no' ? 'chip--risk' : ''}`}>{level.label}</span>
          <p style={{ marginTop: '0.75rem' }}>{outcomeText}</p>
          <ul className="sim-warnings" aria-label="Factor effects">
            {adoptionFactors.map((f) => (
              <li key={f.id} className={state[f.id] ? 'is-on' : 'is-off'}>
                <strong>{f.label}: </strong>
                {state[f.id] ? f.yes : f.no}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Part 2: Sort the evidence */}
      <h4 style={{ marginTop: '1.5rem' }}>2. Sort the evidence: national success or uneven cost?</h4>
      <p style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>
        A country can show success in national grain output while small farmers still face debt, displacement, or
        migration. Label each statement from the handout.
      </p>
      <div className="sort-list">
        {sortStatements.map((s) => {
          const choice = sorted[s.id] ?? null;
          const correct = sortChecked && choice === s.answer;
          const wrong = sortChecked && choice && choice !== s.answer;
          return (
            <div key={s.id} className={`sort-item${correct ? ' is-correct' : ''}${wrong ? ' is-wrong' : ''}`}>
              <span className="sort-item__text">{s.text}</span>
              <div className="sort-item__choices" role="group" aria-label={`Classify: ${s.text}`}>
                <button
                  type="button"
                  className={`factor-tag${choice === 'benefit' ? ' is-active' : ''}`}
                  aria-pressed={choice === 'benefit'}
                  onClick={() => {
                    setSorted((prev) => ({ ...prev, [s.id]: 'benefit' }));
                    setSortChecked(false);
                  }}
                >
                  National gain
                </button>
                <button
                  type="button"
                  className={`factor-tag factor-tag--risk${choice === 'cost' ? ' is-active' : ''}`}
                  aria-pressed={choice === 'cost'}
                  onClick={() => {
                    setSorted((prev) => ({ ...prev, [s.id]: 'cost' }));
                    setSortChecked(false);
                  }}
                >
                  Uneven cost
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '0.75rem' }}>
        <button type="button" className="btn" disabled={!allSorted} onClick={() => setSortChecked(true)}>
          Check sorting
        </button>
        {sortChecked && (
          <span className="score-badge" role="status">
            {sortScore} / {sortStatements.length} correct
          </span>
        )}
      </div>
      {sortChecked && (
        <div className={`feedback ${sortScore === sortStatements.length ? 'feedback--ok' : 'feedback--no'}`}>
          {sortScore === sortStatements.length
            ? 'All sorted. You can hold both truths at once: grain output rose sharply, and the gains were distributed unevenly.'
            : 'Some statements are misplaced (marked in terracotta). Ask of each one: does it describe the country’s total output, or who gained and who paid?'}
        </div>
      )}

      {/* Part 3: Reasoning */}
      <h4 style={{ marginTop: '1.5rem' }}>3. Explain the pattern</h4>
      <div className="saq-field">
        <label htmlFor="uneven-q">
          Why did the Green Revolution produce uneven outcomes? Compare a farm that could adopt the full package with
          one that could not, using at least two of the handout's four factors.
        </label>
        <textarea
          id="uneven-q"
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          placeholder="Compare the two farms and explain why one gained more than the other…"
        />
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn" onClick={review} disabled={!response.trim()}>
          Review my reasoning
        </button>
        <button type="button" className="btn btn--ghost" onClick={resetAll}>
          <RotateCcw size={14} /> Reset activity
        </button>
      </div>
      {feedback && (
        <div className="feedback feedback--ok" style={{ marginTop: '1rem' }} role="status">
          <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
            {feedback.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
