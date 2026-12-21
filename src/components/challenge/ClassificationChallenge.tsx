import { useMemo, useState, type DragEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  classificationItems,
  eraLabels,
  type ClassificationEra,
  type ClassificationItem,
} from '../../data/quiz';

interface Props {
  onScore?: (score: number | null) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ClassificationChallenge({ onScore }: Props) {
  const [pool, setPool] = useState(() => shuffle(classificationItems));
  const [bins, setBins] = useState<Record<ClassificationEra, ClassificationItem[]>>({
    second: [],
    green: [],
  });
  const [checked, setChecked] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<ClassificationEra | null>(null);

  const score = useMemo(() => {
    return (Object.keys(bins) as ClassificationEra[]).reduce(
      (sum, era) => sum + bins[era].filter((item) => item.era === era).length,
      0,
    );
  }, [bins]);

  const total = classificationItems.length;

  function clearCheck() {
    if (checked) {
      setChecked(false);
      onScore?.(null);
    }
  }

  function placeItem(id: string, era: ClassificationEra) {
    const item = pool.find((p) => p.id === id);
    if (!item) return;
    setPool((prev) => prev.filter((p) => p.id !== id));
    setBins((prev) => ({ ...prev, [era]: [...prev[era], item] }));
    setSelectedId(null);
    clearCheck();
  }

  function placeSelected(era: ClassificationEra) {
    if (!selectedId) return;
    placeItem(selectedId, era);
  }

  function returnToPool(era: ClassificationEra, id: string) {
    const item = bins[era].find((x) => x.id === id);
    if (!item) return;
    setBins((prev) => ({ ...prev, [era]: prev[era].filter((x) => x.id !== id) }));
    setPool((prev) => [...prev, item]);
    clearCheck();
  }

  function reset() {
    setPool(shuffle(classificationItems));
    setBins({ second: [], green: [] });
    setSelectedId(null);
    setChecked(false);
    onScore?.(null);
  }

  function check() {
    setChecked(true);
    onScore?.(score);
  }

  function onDragStart(e: DragEvent<HTMLButtonElement>, id: string) {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
    setSelectedId(id);
  }

  function onDrop(e: DragEvent<HTMLDivElement>, era: ClassificationEra) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || selectedId;
    setDragOver(null);
    if (id) placeItem(id, era);
  }

  function chipClass(item: ClassificationItem, era?: ClassificationEra) {
    let cls = 'classify__chip';
    if (selectedId === item.id) cls += ' is-active';
    if (checked && era) {
      cls += era === item.era ? ' is-placed-correct' : ' is-placed-wrong';
    }
    return cls;
  }

  const wrongCount = checked ? total - pool.length - score : 0;

  return (
    <div>
      <p style={{ marginBottom: '0.75rem' }}>
        Drag a concept into a category, or click a concept and then click <em>Place selected here</em>. Click a
        placed chip to return it to the pool. Hover a chip for a hint.
      </p>
      <div className="classify">
        <div className="classify__pool" aria-label="Unsorted concepts">
          <h4>Concept pool ({pool.length})</h4>
          {pool.map((item) => (
            <button
              key={item.id}
              type="button"
              className={chipClass(item)}
              onClick={() => setSelectedId(selectedId === item.id ? null : item.id)}
              aria-pressed={selectedId === item.id}
              draggable
              onDragStart={(e) => onDragStart(e, item.id)}
              title={item.hint}
            >
              {item.label}
            </button>
          ))}
          {pool.length === 0 && <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>All concepts placed.</p>}
        </div>

        <div className="classify__bins">
          {(Object.keys(eraLabels) as ClassificationEra[]).map((era) => (
            <div
              key={era}
              className={`classify__bin classify__bin--${era}${dragOver === era ? ' is-drag-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (dragOver !== era) setDragOver(era);
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => onDrop(e, era)}
            >
              <h4>{eraLabels[era]}</h4>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => placeSelected(era)} disabled={!selectedId}>
                Place selected here
              </button>
              <div style={{ marginTop: '0.5rem', minHeight: '2.5rem' }}>
                {bins[era].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={chipClass(item, era)}
                    onClick={() => returnToPool(era, item.id)}
                    title={checked && item.era !== era ? `Misplaced — ${item.hint}` : 'Return to pool'}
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
        <button type="button" className="btn" onClick={check} disabled={pool.length > 0}>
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
            ? 'Excellent—every concept is in the correct agricultural revolution. You are not confusing the Second Agricultural Revolution with the Green Revolution.'
            : `${wrongCount} concept${wrongCount === 1 ? ' is' : 's are'} misplaced and marked in terracotta. Click each one to return it to the pool. Remember: British land, rotation, breeding, and early machines belong to the Second Agricultural Revolution (1600s–early 1800s); HYV seeds, chemicals, irrigation, and their environmental costs belong to the mid-1900s Green Revolution.`}
        </div>
      )}
    </div>
  );
}
