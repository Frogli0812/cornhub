const stages = [
  {
    title: 'Stage 1 — Domestication',
    text: 'Wheat was domesticated in the Fertile Crescent, becoming one of humanity’s earliest staple grains.',
  },
  {
    title: 'Stage 2 — Diffusion',
    text: 'Wheat spread through agricultural diffusion as ideas, people, and seed moved across regions and, later, oceans.',
  },
  {
    title: 'Stage 3 — Second Agricultural Revolution',
    text: 'In Britain, enclosure, rotation systems, and new tools improved farming productivity and reshaped rural society.',
  },
  {
    title: 'Stage 4 — Green Revolution',
    text: 'High-yield wheat varieties increased production in places such as Mexico and India when paired with water, nutrients, and supporting infrastructure.',
  },
  {
    title: 'Stage 5 — Modern tradeoffs',
    text: 'Today’s wheat systems show both the achievements of agricultural intensification and its environmental and social challenges.',
  },
];

export function FollowTheWheat() {
  return (
    <section className="section section--alt" aria-labelledby="wheat-title">
      <div className="container">
        <p className="section__eyebrow">Cross-module story</p>
        <h2 id="wheat-title" className="section__title">
          Follow the Wheat
        </h2>
        <p className="section__lead">
          One crop connects all three topics—from early hearths to industrial farming to high-yield intensification.
        </p>
        <div className="wheat-path">
          {stages.map((s) => (
            <article key={s.title} className="wheat-stage">
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
