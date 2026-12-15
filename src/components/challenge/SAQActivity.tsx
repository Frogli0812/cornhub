import { useState } from 'react';

interface Feedback {
  a: string;
  b: string;
  c: string;
}

export function SAQActivity() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function review() {
    const aText = a.trim().toLowerCase();
    const bText = b.trim().toLowerCase();
    const cText = c.trim().toLowerCase();

    const westernHearth =
      aText.includes('mesoamerica') ||
      aText.includes('mexico') ||
      aText.includes('andes') ||
      aText.includes('andean') ||
      aText.includes('south america') ||
      aText.includes('central america');
    const crop =
      aText.includes('maize') ||
      aText.includes('corn') ||
      aText.includes('bean') ||
      aText.includes('squash') ||
      aText.includes('potato') ||
      aText.includes('quinoa') ||
      aText.includes('cacao') ||
      aText.includes('chili');

    let aFb =
      'Part A should Identify: name one Western Hemisphere hearth (e.g., Mesoamerica or the Andes) and one staple crop domesticated there (e.g., maize/beans or potato).';
    if (westernHearth && crop) {
      aFb =
        'Part A looks on track: you identified a Western Hemisphere hearth and a related staple crop. Make sure both pieces are clearly stated.';
    } else if (westernHearth) {
      aFb = 'You named a Western Hemisphere hearth—also identify a specific staple crop domesticated there.';
    } else if (crop) {
      aFb = 'You named a crop—also identify the Western Hemisphere hearth (for example Mesoamerica or the Andean Highlands).';
    }

    const dietOrPop =
      bText.includes('diet') ||
      bText.includes('food') ||
      bText.includes('calorie') ||
      bText.includes('potato') ||
      bText.includes('maize') ||
      bText.includes('corn') ||
      bText.includes('population') ||
      bText.includes('nutrition');
    const europe = bText.includes('europe') || bText.includes('old world') || bText.includes('eurasian');
    let bFb =
      'Part B should Explain: connect a New World crop (or related transfer) to changing diets and/or population growth in Europe—show the causal link, not only a list.';
    if (dietOrPop && (europe || bText.length > 40)) {
      bFb =
        'Part B shows explanatory reasoning about dietary/population change. Strengthen the causal chain: crop transfer → diet/calories → population effects in Europe.';
    } else if (dietOrPop) {
      bFb = 'You mention diet/population ideas—explicitly situate the change in Europe and explain the mechanism.';
    }

    const social =
      cText.includes('gender') ||
      cText.includes('women') ||
      cText.includes('unequal') ||
      cText.includes('access') ||
      cText.includes('credit') ||
      cText.includes('small farmer') ||
      cText.includes('land') ||
      cText.includes('displac') ||
      cText.includes('cost') ||
      cText.includes('dependen');
    let cFb =
      'Part C should Explain one negative social or gender consequence—such as unequal access to land, credit, training, or costly inputs—linked to the Green Revolution.';
    if (social && cText.length > 35) {
      cFb =
        'Part C addresses a social/gender consequence. Be sure you explain how the Green Revolution technology package produced that unequal outcome.';
    } else if (social) {
      cFb = 'You named a social issue—expand the explanation: why did unequal access or gender barriers limit benefits?';
    }

    setFeedback({ a: aFb, b: bFb, c: cFb });
  }

  return (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        Respond in complete geographic statements. Review My Answers checks whether you meet Identify/Explain demands—it
        does not rewrite your work.
      </p>

      <div className="saq-field">
        <label htmlFor="saq-a">
          Part A — Identify: Identify ONE early agricultural hearth in the Western Hemisphere and ONE staple crop
          domesticated there.
        </label>
        <textarea id="saq-a" value={a} onChange={(e) => setA(e.target.value)} />
      </div>

      <div className="saq-field">
        <label htmlFor="saq-b">
          Part B — Explain: Explain ONE way the Columbian Exchange altered dietary patterns and population growth in
          Europe.
        </label>
        <textarea id="saq-b" value={b} onChange={(e) => setB(e.target.value)} />
      </div>

      <div className="saq-field">
        <label htmlFor="saq-c">
          Part C — Explain: Explain ONE negative social or gender consequence of the Green Revolution in developing
          nations.
        </label>
        <textarea id="saq-c" value={c} onChange={(e) => setC(e.target.value)} />
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn" onClick={review}>
          Review my answers
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            setA('');
            setB('');
            setC('');
            setFeedback(null);
          }}
        >
          Reset
        </button>
      </div>

      {feedback && (
        <div style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem' }} role="status">
          <div className="feedback feedback--ok">
            <strong>Part A feedback: </strong>
            {feedback.a}
          </div>
          <div className="feedback feedback--ok">
            <strong>Part B feedback: </strong>
            {feedback.b}
          </div>
          <div className="feedback feedback--ok">
            <strong>Part C feedback: </strong>
            {feedback.c}
          </div>
        </div>
      )}
    </div>
  );
}
