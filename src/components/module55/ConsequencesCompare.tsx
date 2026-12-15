export function ConsequencesCompare() {
  return (
    <div>
      <div className="compare-cols">
        <div className="compare-cols__pos">
          <h4>Positive consequences</h4>
          <p>
            <strong>Human</strong>
          </p>
          <ul>
            <li>Increased food supply</li>
            <li>Improved food security</li>
            <li>Reduced risk of famine in some regions</li>
          </ul>
          <p>
            <strong>Economic</strong>
          </p>
          <ul>
            <li>Greater agricultural productivity</li>
            <li>Increased marketable surplus</li>
            <li>Improved production capacity</li>
          </ul>
        </div>
        <div className="compare-cols__neg">
          <h4>Negative consequences</h4>
          <p>
            <strong>Environmental</strong>
          </p>
          <ul>
            <li>Chemical runoff & water pollution</li>
            <li>Soil salinization</li>
            <li>Groundwater depletion</li>
            <li>Loss of biodiversity</li>
            <li>Monoculture & pest vulnerability</li>
          </ul>
          <p>
            <strong>Social & economic</strong>
          </p>
          <ul>
            <li>Unequal access to technology</li>
            <li>Higher costs for small farmers</li>
            <li>Dependence on costly seeds & inputs</li>
            <li>Possible labor displacement</li>
            <li>Gender inequalities</li>
          </ul>
        </div>
      </div>

      <h4 style={{ marginTop: '1.5rem' }}>Environmental cause-and-effect</h4>
      <div className="flow" aria-label="Fertilizer runoff chain">
        {['Heavy fertilizer use', 'Chemical runoff', 'Water pollution', 'Ecosystem damage'].map((s, i, arr) => (
          <span key={s} style={{ display: 'contents' }}>
            <span className="flow__step">{s}</span>
            {i < arr.length - 1 && <span className="flow__arrow">→</span>}
          </span>
        ))}
      </div>
      <div className="flow" aria-label="Irrigation salinization chain">
        {['Intensive irrigation', 'Evaporation & salt buildup', 'Soil salinization', 'Lower long-term productivity'].map(
          (s, i, arr) => (
            <span key={s} style={{ display: 'contents' }}>
              <span className="flow__step">{s}</span>
              {i < arr.length - 1 && <span className="flow__arrow">→</span>}
            </span>
          ),
        )}
      </div>

      <div className="callout callout--risk">
        <strong>Gender inequalities: </strong>
        Unequal access to land ownership, credit, training, and agricultural resources can prevent some women farmers
        from benefiting equally from Green Revolution technologies. These patterns vary by place and should not be
        assumed identical in every country.
      </div>
    </div>
  );
}
