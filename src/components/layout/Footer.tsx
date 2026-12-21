interface Props {
  visitedCount?: number;
  totalSections?: number;
  onResetProgress?: () => void;
}

export function Footer({ visitedCount = 0, totalSections = 4, onResetProgress }: Props) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__progress">
          <p style={{ margin: 0, opacity: 0.85, fontSize: '0.9rem' }}>
            Learning progress (saved on this device): {visitedCount} / {totalSections} sections visited
          </p>
          {onResetProgress && (
            <button type="button" className="btn btn--ghost btn--sm site-footer__reset" onClick={onResetProgress}>
              Reset saved progress
            </button>
          )}
        </div>
        <h3>Sources & Further Reading</h3>
        <ul>
          <li>
            College Board —{' '}
            <a href="https://apcentral.collegeboard.org/courses/ap-human-geography" target="_blank" rel="noreferrer">
              AP Human Geography Course and Exam Description, Unit 5 (Topics 5.4 and 5.5)
            </a>
          </li>
          <li>
            Food and Agriculture Organization of the United Nations —{' '}
            <a href="https://www.fao.org/" target="_blank" rel="noreferrer">
              FAO
            </a>
          </li>
          <li>Course handout: Topic 5.4–5.5, The Second Revolution and The Green Revolution (class materials).</li>
        </ul>
        <p className="site-footer__note">
          SEEDS OF CHANGE is an educational resource for AP Human Geography Topics 5.4 and 5.5. Qualitative
          indicators in simulations are instructional, not scientific measurements.
        </p>
      </div>
    </footer>
  );
}
