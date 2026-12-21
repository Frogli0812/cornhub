import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <header id="home" className="hero">
      <div className="hero__grain" aria-hidden />
      <div className="container hero__content">
        <h1 className="hero__brand">SEEDS OF CHANGE</h1>
        <p className="hero__subtitle">From the Second Agricultural Revolution to the Green Revolution</p>
        <p className="hero__question">How Did Humans Transform Agriculture—and At What Cost?</p>
        <p className="hero__concept">
          Agricultural revolutions changed not only what humans grow, but also where people live, how societies work,
          and the environment they depend on.
        </p>
        <a className="hero__cta" href="#topic-54">
          Begin with Topic 5.4
          <ArrowDown size={16} aria-hidden />
        </a>
        <div className="hero__meta">
          <span>AP Human Geography · Unit 5</span>
          <span>Topics 5.4 · 5.5</span>
          <span>Experiment → Evaluate</span>
        </div>
      </div>
    </header>
  );
}
