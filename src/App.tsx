import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Glossary } from './components/layout/Glossary';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { FollowTheWheat } from './components/home/FollowTheWheat';
import { Module54 } from './components/module54/Module54';
import { Module55 } from './components/module55/Module55';
import { APChallenge } from './components/challenge/APChallenge';
import { useProgress } from './hooks/useProgress';

const SECTION_IDS = ['home', 'topic-54', 'topic-55', 'ap-challenge'];

export default function App() {
  const { progress, markVisited, resetProgress } = useProgress();

  useEffect(() => {
    function onScroll() {
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.45) markVisited(id);
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [markVisited]);

  return (
    <>
      <Navbar visited={progress.visited} />
      <main className="site-main">
        <Hero />
        <FollowTheWheat />
        <Module54 />
        <Module55 />
        <APChallenge />
      </main>
      <Footer
        visitedCount={progress.visited.length}
        totalSections={SECTION_IDS.length}
        onResetProgress={resetProgress}
      />
      <Glossary />
    </>
  );
}
