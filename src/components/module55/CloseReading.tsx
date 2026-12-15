import { useMemo, useState } from 'react';
import { greenRevolutionRegions } from '../../data/greenRevolution';

const factors = [
  { id: 'tech', label: 'Technological' },
  { id: 'econ', label: 'Economic' },
  { id: 'env', label: 'Environmental' },
  { id: 'gov', label: 'Government & infrastructure' },
] as const;

type FactorId = (typeof factors)[number]['id'];

export function CloseReading() {
  const [tags, setTags] = useState<Record<string, FactorId | null>>({
    mexico: null,
    india: null,
    ssa: null,
  });
  const [response, setResponse] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const passages = useMemo(
    () =>
      greenRevolutionRegions.map((r) => ({
        id: r.id,
        title: r.name,
        text: r.passage,
      })),
    [],
  );

  function toggleTag(passageId: string, factor: FactorId) {
    setTags((prev) => ({
      ...prev,
      [passageId]: prev[passageId] === factor ? null : factor,
    }));
  }

  function review() {
    const text = response.trim().toLowerCase();
    const mentionsMexico = text.includes('mexico');
    const mentionsIndia = text.includes('india') || text.includes('punjab') || text.includes('haryana');
    const mentionsSsa =
      text.includes('africa') || text.includes('sub-saharan') || text.includes('sub saharan');
    const regionCount = [mentionsMexico, mentionsIndia, mentionsSsa].filter(Boolean).length;

    const hasEvidenceWords =
      text.includes('irrigation') ||
      text.includes('infrastructure') ||
      text.includes('credit') ||
      text.includes('fertilizer') ||
      text.includes('hyv') ||
      text.includes('research') ||
      text.includes('input') ||
      text.includes('water') ||
      text.includes('policy') ||
      text.includes('investment');

    const explainsUneven =
      text.includes('uneven') ||
      text.includes('differ') ||
      text.includes('vary') ||
      text.includes('not uniform') ||
      text.includes('access') ||
      text.includes('because');

    const notes: string[] = [];
    if (regionCount >= 2) {
      notes.push('You referenced evidence from at least two regions—good geographic comparison.');
    } else {
      notes.push('Pull evidence from at least two of the three passages (Mexico, India, Sub-Saharan Africa).');
    }
    if (hasEvidenceWords) {
      notes.push('You used concrete geographic factors (such as irrigation, inputs, credit, or infrastructure).');
    } else {
      notes.push('Add specific factors from the passages—irrigation, infrastructure, credit, research fit, or inputs.');
    }
    if (explainsUneven) {
      notes.push('Your response addresses why outcomes were uneven rather than only listing facts.');
    } else {
      notes.push('Strengthen the “why”: explain how differences in conditions produced uneven outcomes.');
    }
    if (Object.values(tags).some(Boolean)) {
      notes.push('Your passage tags show you are categorizing evidence—keep linking those categories to your claim.');
    }

    setFeedback(notes.join(' '));
  }

  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        These are short original classroom passages (not primary-source quotations). Tag each passage by the factor
        category that stands out most, then answer the comparative question.
      </p>

      {passages.map((p) => (
        <article key={p.id} className={`passage${tags[p.id] ? ' is-tagged' : ''}`}>
          <div className="passage__title">Passage — {p.title}</div>
          <p>{p.text}</p>
          <div className="factor-tags" role="group" aria-label={`Tag factors for ${p.title}`}>
            {factors.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`factor-tag${tags[p.id] === f.id ? ' is-active' : ''}`}
                onClick={() => toggleTag(p.id, f.id)}
                aria-pressed={tags[p.id] === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>
        </article>
      ))}

      <div className="saq-field">
        <label htmlFor="close-reading-q">
          Why did the Green Revolution produce uneven geographical outcomes? Use evidence from at least two passages.
        </label>
        <textarea
          id="close-reading-q"
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          placeholder="Write a comparative explanation using evidence from at least two regions…"
        />
      </div>
      <button type="button" className="btn" onClick={review}>
        Review my reasoning
      </button>
      {feedback && (
        <div className="feedback feedback--ok" style={{ marginTop: '1rem' }} role="status">
          {feedback}
        </div>
      )}
    </div>
  );
}
