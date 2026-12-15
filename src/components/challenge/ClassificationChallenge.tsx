import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  classificationItems,
  eraLabels,
  type ClassificationEra,
  type ClassificationItem,
} from '../../data/quiz';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ClassificationChallenge() {
  const [pool, setPool] = useState(() => shuffle(classificationItems));
  const [bins, setBins] = useState<Record<ClassificationEra, ClassificationItem[]>>({
    origins: [],
    second: [],
    green: [],
  });
  const [checked, setChecked] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const score = useMemo(() => {
    const placed = [...bins.origins, ...bins.second, ...bins.green];
    return placed.filter((item) => {
      const era = (Object.keys(bins) as ClassificationEra[]).find((k) =>
        bins[k].some((x) => x.id === item.id),
      );
      return era === item.era;
    }).length;
  }, [bins]);

  const total = classificationItems.length;

  function pickFromPool(item: ClassificationItem) {
    setSelectedId(item.id);
  }

  function placeInBin(era: ClassificationEra) {
    if (!selectedId) return;
    const item = pool.find((p) => p.id === selectedId);
    if (!item) return;
    setPool((prev) => prev.filter((p) => p.id !== selectedId));
    setBins((prev) => ({ ...prev, [era]: [...prev[era], item] }));
    setSelectedId(null);
    setChecked(false);
  }

  function returnToPool(era: ClassificationEra, id: string) {
    const item = bins[era].find((x) => x.id === id);
    if (!item) return;
    setBins((prev) => ({ ...prev, [era]: prev[era].filter((x) => x.id !== id) }));
    setPool((prev) => [...prev, item]);
    setChecked(false);
  }

  function reset() {
    setPool(shuffle(classificationItems));
    setBins({ origins: [], second: [], green: [] });
    setSelectedId(null);
    setChecked(false);
  }

  function chipClass(item: ClassificationItem, era?: ClassificationEra) {
    let cls = 'classify__chip';
    if (selectedId === item.id) cls += ' is-active';
    if (checked && era) {
      cls += era === item.era ? ' is-placed-correct' : ' is-placed-wrong';
    }
    return cls;
  }

  return (
    <div>
      <p style={{ marginBottom: '0.75rem' }}>
        Click a concept, then click a category to place it. Click a placed chip to return it to the pool.
      </p>
      <div className="classify">
        <div className="classify__pool" aria-label="Unsorted concepts">
          <h4>Concept pool ({pool.length})</h4>
          {pool.map((item) => (
            <button
              key={item.id}
              type="button"
              className={chipClass(item)}
              onClick={() => pickFromPool(item)}
              aria-pressed={selectedId === item.id}
            >
              {item.label}
            </button>
          ))}
          {pool.length === 0 && <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>All concepts placed.</p>}
        </div>

        <div className="classify__bins">
          {(Object.keys(eraLabels) as ClassificationEra[]).map((era) => (
            <div key={era} className="classify__bin">
              <h4>{eraLabels[era]}</h4>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => placeInBin(era)} disabled={!selectedId}>
                Place selected here
              </button>
              <div style={{ marginTop: '0.5rem' }}>
                {bins[era].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={chipClass(item, era)}
                    onClick={() => returnToPool(era, item.id)}
                    title="Return to pool"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem', alignItems: 'center' }}>
        <button
          type="button"
          className="btn"
          onClick={() => setChecked(true)}
          disabled={pool.length > 0}
        >
          Check classification
        </button>
        <button type="button" className="btn btn--ghost" onClick={reset}>
          <RotateCcw size={14} /> Reset
        </button>
        {checked && (
          <span className="score-badge" role="status">
            Score: {score} / {total}
          </span>
        )}
      </div>
      {checked && (
        <div className={`feedback ${score === total ? 'feedback--ok' : 'feedback--no'}`} style={{ marginTop: '1rem' }}>
          {score === total
            ? 'Excellent—every concept is in the correct agricultural development.'
            : 'Some concepts are misplaced. Incorrect chips are marked; move them back to the pool and try again. Remember: enclosure/seed drill belong to the Second Agricultural Revolution; HYVs and IR8 belong to the Green Revolution.'}
        </div>
      )}
    </div>
  );
}
