interface Props {
  visitedCount?: number;
  totalSections?: number;
}

export function Footer({ visitedCount = 0, totalSections = 5 }: Props) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p style={{ marginBottom: '1.25rem', opacity: 0.85, fontSize: '0.9rem' }}>
          Learning progress (saved on this device): {visitedCount} / {totalSections} sections visited
        </p>
        <h3>Sources & Further Reading</h3>
        <ul>
          <li>
            College Board —{' '}
            <a href="https://apcentral.collegeboard.org/courses/ap-human-geography" target="_blank" rel="noreferrer">
              AP Human Geography Course and Exam Description, Unit 5
            </a>
          </li>
          <li>
            Food and Agriculture Organization of the United Nations —{' '}
            <a href="https://www.fao.org/" target="_blank" rel="noreferrer">
              FAO
            </a>
          </li>
          <li>
            International Maize and Wheat Improvement Center —{' '}
            <a href="https://www.cimmyt.org/" target="_blank" rel="noreferrer">
              CIMMYT
            </a>
          </li>
          <li>
            International Rice Research Institute —{' '}
            <a href="https://www.irri.org/" target="_blank" rel="noreferrer">
              IRRI
            </a>
          </li>
        </ul>
        <p className="site-footer__note">
          SEEDS OF CHANGE is an educational resource for AP Human Geography Topics 5.3, 5.4, and 5.5. Historical dates
          for early domestication are approximate. Qualitative indicators in simulations are instructional, not
          scientific measurements.
        </p>
      </div>
    </footer>
  );
}
