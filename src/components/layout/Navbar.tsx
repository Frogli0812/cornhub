import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#topic-53', label: '5.3 Origins' },
  { href: '#topic-54', label: '5.4 Second Rev.' },
  { href: '#topic-55', label: '5.5 Green Rev.' },
  { href: '#ap-challenge', label: 'AP Challenge' },
];

export function Navbar() {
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
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`navbar__link${active === link.href ? ' is-active' : ''}`}
                  onClick={() => handleClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
