import { useMemo, useState } from 'react';
import { BookMarked, X } from 'lucide-react';
import { glossaryTerms } from '../../data/glossary';

export function Glossary() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossaryTerms;
    return glossaryTerms.filter(
      (t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <button
        type="button"
        className="glossary-fab"
        aria-expanded={open}
        aria-controls="glossary-panel"
        aria-label="Open AP vocabulary glossary"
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
          {filtered.map((t) => (
            <div key={t.term} className="glossary-term">
              <div className="glossary-term__name">{t.term}</div>
              <p className="glossary-term__def">{t.definition}</p>
            </div>
          ))}
          {filtered.length === 0 && <p className="glossary-term__def">No matching terms.</p>}
        </div>
      )}
    </>
  );
}
