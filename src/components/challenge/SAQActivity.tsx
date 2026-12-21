import { useState } from 'react';
import { CheckCircle2, CircleDashed, RotateCcw } from 'lucide-react';

type Status = 'met' | 'partial' | 'missing';

interface PartFeedback {
  status: Status;
  headline: string;
  notes: string[];
}

interface Feedback {
  a: PartFeedback;
  b: PartFeedback;
  c: PartFeedback;
}

const CAUSAL_WORDS = ['because', 'led to', 'leads to', 'so that', 'so ', 'which', 'therefore', 'as a result', 'meant', 'caused', 'allowed', 'enabled', 'resulted'];

function hasAny(text: string, words: string[]) {
  return words.some((w) => text.includes(w));
}

function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function reviewA(raw: string): PartFeedback {
  const t = raw.toLowerCase();
  const innovations: Array<[string, string[]]> = [
    ['Enclosure Movement', ['enclosure', 'enclos']],
    ['Norfolk four-course rotation', ['norfolk', 'rotation', 'four-course', 'four course']],
    ['Selective breeding', ['selective', 'breeding']],
    ['Seed drill', ['seed drill', 'drill']],
    ['Reaper', ['reaper']],
    ['Threshing machine', ['thresh']],
    ['Mouldboard plow', ['mouldboard', 'moldboard', 'plow', 'plough']],
  ];
  const found = innovations.filter(([, keys]) => hasAny(t, keys)).map(([name]) => name);
  const greenSlip = hasAny(t, ['hyv', 'high-yield', 'high yield', 'fertiliz', 'pesticide', 'irrigation']);

  if (found.length === 0) {
    const notes = [
      'Identify means name a specific innovation from the Second Agricultural Revolution: enclosure, Norfolk four-course rotation, selective breeding, seed drill, reaper, threshing machine, or mouldboard plow.',
    ];
    if (greenSlip) notes.push('Careful: HYV seeds, fertilizers, pesticides, and irrigation belong to the Green Revolution (Topic 5.5), not the Second Agricultural Revolution.');
    return { status: 'missing', headline: 'Part A does not yet identify a Second Agricultural Revolution innovation.', notes };
  }
  const notes = [`You identified: ${found.join(', ')}. A one-sentence identification is enough for an Identify task.`];
  if (wordCount(raw) > 45) notes.push('You can keep Part A short—save the explanation for Parts B and C.');
  return { status: 'met', headline: 'Part A identifies a valid innovation.', notes };
}

function reviewB(raw: string): PartFeedback {
  const t = raw.toLowerCase();
  const productivity = hasAny(t, ['productiv', 'more food', 'output', 'surplus', 'yield', 'efficien', 'fewer workers', 'fewer farm', 'per worker', 'less labor', 'less labour', 'machines took']);
  const migration = hasAny(t, ['migrat', 'cities', 'city', 'urban', 'moved to', 'factory', 'factories', 'industrial']);
  const causal = hasAny(t, CAUSAL_WORDS);
  const notes: string[] = [];
  let score = 0;
  if (productivity) {
    score++;
    notes.push('You connect the revolution to rising productivity or reduced labor needs—good first link.');
  } else {
    notes.push('Start the chain with the farm: higher productivity (more food per acre and per worker) or machines replacing laborers.');
  }
  if (migration) {
    score++;
    notes.push('You reach the urban or industrial outcome (cities, factories, migration).');
  } else {
    notes.push('Finish the chain in the city: rural-to-urban migration, supply of factory labor, or population growth from cheaper food.');
  }
  if (causal) {
    score++;
  } else {
    notes.push('Explain means show cause and effect. Use connectors such as "because", "which led to", or "as a result" to link each step.');
  }
  if (wordCount(raw) < 20) notes.push('Aim for two or three sentences so each link in the chain is visible.');

  if (score === 3) return { status: 'met', headline: 'Part B explains a complete cause-and-effect chain.', notes };
  if (score >= 1) return { status: 'partial', headline: 'Part B is partly there—strengthen the chain.', notes };
  return { status: 'missing', headline: 'Part B needs an explanation linking farming change to cities or industry.', notes };
}

function reviewC(raw: string): PartFeedback {
  const t = raw.toLowerCase();
  const factor = hasAny(t, ['capital', 'afford', 'wealth', 'rich', 'money', 'credit', 'debt', 'cost', 'expensive', 'infrastructure', 'road', 'market', 'government', 'subsid', 'policy', 'support', 'environment', 'irrigat', 'water', 'rainfall', 'climate', 'connected']);
  const uneven = hasAny(t, ['uneven', 'unequal', 'concentrat', 'some farmers', 'small farmer', 'large farm', 'wealthier', 'not everyone', 'only', 'benefit', 'left out', 'gap']);
  const causal = hasAny(t, CAUSAL_WORDS);
  const notes: string[] = [];
  let score = 0;
  if (factor) {
    score++;
    notes.push('You name a factor that shaped adoption (capital, infrastructure, government support, or environment).');
  } else {
    notes.push('Name a factor from the handout: adoption depended on capital, infrastructure, government support, and environment (for example irrigation).');
  }
  if (uneven) {
    score++;
    notes.push('You describe who gained or lost, which shows the geographic idea of uneven outcomes.');
  } else {
    notes.push('Say who benefited and who did not—for example wealthier farmers who could afford the full package versus small farmers who took on debt.');
  }
  if (causal) {
    score++;
  } else {
    notes.push('Link factor to outcome with cause-and-effect language: "Because inputs had recurring costs, small farmers…".');
  }
  if (hasAny(t, ['gmo', 'genetically modified'])) {
    notes.push('Note: the original Green Revolution used selective breeding, so avoid describing HYV seeds as GMOs.');
  }

  if (score === 3) return { status: 'met', headline: 'Part C explains uneven Green Revolution benefits with a clear factor.', notes };
  if (score >= 1) return { status: 'partial', headline: 'Part C is developing—connect factor, people, and outcome.', notes };
  return { status: 'missing', headline: 'Part C needs a factor and an explanation of uneven benefits.', notes };
}

const statusLabel: Record<Status, string> = {
  met: 'Meets the task',
  partial: 'Partially meets',
  missing: 'Not yet',
};

function FeedbackCard({ part, fb }: { part: string; fb: PartFeedback }) {
  const cls = fb.status === 'met' ? 'feedback--ok' : fb.status === 'partial' ? 'feedback--warn' : 'feedback--no';
  return (
    <div className={`feedback ${cls}`}>
      <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, marginBottom: '0.4rem' }}>
        {fb.status === 'met' ? <CheckCircle2 size={18} aria-hidden /> : <CircleDashed size={18} aria-hidden />}
        Part {part}: {statusLabel[fb.status]}
      </p>
      <p style={{ marginBottom: '0.5rem' }}>{fb.headline}</p>
      <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.9rem' }}>
        {fb.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}

export function SAQActivity() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function review() {
    setFeedback({ a: reviewA(a), b: reviewB(b), c: reviewC(c) });
  }

  function reset() {
    setA('');
    setB('');
    setC('');
    setFeedback(null);
  }

  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        Respond in complete geographic statements. <strong>Identify</strong> asks you to name something specific;{' '}
        <strong>Explain</strong> asks you to show cause and effect. Review My Answers checks whether each response
        meets its task—it does not rewrite your work.
      </p>

      <div className="saq-field">
        <label htmlFor="saq-a">Part A — Identify: Identify ONE innovation of the Second Agricultural Revolution.</label>
        <textarea id="saq-a" value={a} onChange={(e) => setA(e.target.value)} placeholder="Name one innovation…" />
      </div>

      <div className="saq-field">
        <label htmlFor="saq-b">
          Part B — Explain: Explain ONE way the Second Agricultural Revolution contributed to urbanization and
          industrialization in Britain.
        </label>
        <textarea id="saq-b" value={b} onChange={(e) => setB(e.target.value)} placeholder="Show the cause-and-effect chain…" />
      </div>

      <div className="saq-field">
        <label htmlFor="saq-c">
          Part C — Explain: Explain ONE reason the benefits of the Green Revolution were distributed unevenly among
          farmers or regions.
        </label>
        <textarea id="saq-c" value={c} onChange={(e) => setC(e.target.value)} placeholder="Name a factor and explain who gained or lost…" />
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn" onClick={review} disabled={!a.trim() && !b.trim() && !c.trim()}>
          Review my answers
        </button>
        <button type="button" className="btn btn--ghost" onClick={reset}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      {feedback && (
        <div style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem' }} role="status">
          <FeedbackCard part="A" fb={feedback.a} />
          <FeedbackCard part="B" fb={feedback.b} />
          <FeedbackCard part="C" fb={feedback.c} />
        </div>
      )}
    </div>
  );
}
