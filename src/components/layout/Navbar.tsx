import { useEffect, useState } from 'react';
import { Check, Menu, X } from 'lucide-react';

const links = [
  { href: '#home', label: 'Home', short: 'Home' },
  { href: '#topic-54', label: '5.4 Second Agricultural Revolution', short: '5.4 Second Ag. Rev.' },
  { href: '#topic-55', label: '5.5 Green Revolution', short: '5.5 Green Rev.' },
  { href: '#ap-challenge', label: 'AP Challenge', short: 'AP Challenge' },
];

interface Props {
  visited?: string[];
}

export function Navbar({ visited = [] }: Props) {
  const [active, setActive] = useState('#home');
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      let current = '#home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 120) current = `#${id}`;
      }
      setActive(current);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleClick(href: string) {
    setOpen(false);
    setActive(href);
  }

  const learningLinks = links.filter((l) => l.href !== '#home');
  const visitedCount = learningLinks.filter((l) => visited.includes(l.href.slice(1))).length;

  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} aria-hidden />
      <nav className="navbar" aria-label="Main">
        <div className="navbar__inner">
          <a className="navbar__brand" href="#home" onClick={() => handleClick('#home')}>
            Seeds of Change
          </a>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="main-nav-links"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <ul id="main-nav-links" className={`navbar__links${open ? ' is-open' : ''}`}>
            {links.map((link) => {
              const isVisited = link.href !== '#home' && visited.includes(link.href.slice(1));
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar__link${active === link.href ? ' is-active' : ''}${isVisited ? ' is-visited' : ''}`}
                    onClick={() => handleClick(link.href)}
                    aria-current={active === link.href ? 'location' : undefined}
                  >
                    <span className="navbar__link-full">{link.label}</span>
                    <span className="navbar__link-short">{link.short}</span>
                    {isVisited && (
                      <span className="navbar__visited" title="Section visited">
                        <Check size={10} aria-hidden />
                        <span className="sr-only">visited</span>
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
            <li className="navbar__progress" aria-label="Section progress">
              <span className="navbar__progress-dots" aria-hidden>
                {learningLinks.map((l) => (
                  <span
                    key={l.href}
                    className={`navbar__dot${visited.includes(l.href.slice(1)) ? ' is-done' : ''}`}
                  />
                ))}
              </span>
              <span className="navbar__progress-text">
                {visitedCount}/{learningLinks.length} sections
              </span>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
