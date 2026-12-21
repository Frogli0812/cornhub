import { useMemo, useState } from 'react';
import { BookMarked, X } from 'lucide-react';
import { glossaryTerms } from '../../data/glossary';

type Filter = 'all' | '5.4' | '5.5';

export function Glossary() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryTerms.filter((t) => {
      if (filter !== 'all' && t.topic !== filter) return false;
      if (!q) return true;
      return t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
    });
  }, [query, filter]);

  return (
    <>
      <button
        type="button"
        className="glossary-fab"
        aria-expanded={open}
        aria-controls="glossary-panel"
        aria-label={open ? 'Close AP vocabulary glossary' : 'Open AP vocabulary glossary'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} /> : <BookMarked size={22} />}
      </button>
      {open && (
        <div id="glossary-panel" className="glossary-panel" role="dialog" aria-label="AP Vocabulary Glossary">
          <h3>AP Vocabulary</h3>
          <input
            className="glossary-panel__search"
            type="search"
            placeholder="Search terms…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search glossary"
          />
          <div className="glossary-panel__filters" role="group" aria-label="Filter by topic">
            {(['all', '5.4', '5.5'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                className={`factor-tag${filter === f ? ' is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All terms' : `Topic ${f}`}
              </button>
            ))}
          </div>
          {filtered.map((t) => (
            <div key={t.term} className="glossary-term">
              <div className="glossary-term__name">
                {t.term} <span className="glossary-term__topic">{t.topic}</span>
              </div>
              <p className="glossary-term__def">{t.definition}</p>
            </div>
          ))}
          {filtered.length === 0 && <p className="glossary-term__def">No matching terms.</p>}
        </div>
      )}
    </>
  );
}
