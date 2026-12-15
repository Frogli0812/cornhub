import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { QuizQuestion } from '../shared/QuizQuestion';
import { HearthsMap } from './HearthsMap';
import { DomesticationTimeline } from './DomesticationTimeline';
import { ColumbianExchange } from './ColumbianExchange';
import { diffusionQuiz } from '../../data/quiz';

export function Module53() {
  return (
    <section id="topic-53" className="section" aria-labelledby="t53-title">
      <div className="container">
        <p className="section__eyebrow">Module 01 · Topic 5.3</p>
        <h2 id="t53-title" className="section__title">
          Agricultural Origins and Diffusions
        </h2>
        <p className="section__question">Where did agriculture begin—and how did it spread across the world?</p>
        <p className="section__lead">
          This module asks you to <strong>explore</strong> hearths, domestication, diffusion, and the Columbian Exchange.
        </p>

        <div className="lepc">
          <LepcBlock type="LEARN" title="Essential knowledge">
            <p>
              Agriculture originated independently in multiple hearths. Domestication of crops and animals was a gradual
              process of selecting useful traits over generations. Farming then spread through diffusion—including
              relocation of people and seed, and stimulus adaptation of ideas. After 1492, the Columbian Exchange
              dramatically reshaped global agriculture.
            </p>
            <ul>
              <li>
                <strong>~11,000 BC:</strong> Wheat, barley, sheep, and goats in the Fertile Crescent.
              </li>
              <li>
                <strong>~8,000 BC:</strong> Maize and beans in Mesoamerica.
              </li>
              <li>Other independent hearths developed in East Asia, South Asia, Africa, and the Andes.</li>
            </ul>
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Interactive agricultural hearths map">
            <HearthsMap />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Domestication timeline">
            <DomesticationTimeline />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Columbian Exchange">
            <ColumbianExchange />
          </LepcBlock>

          <LepcBlock type="THINK" title="Diffusion reasoning">
            <p>
              <strong>Relocation diffusion</strong> spreads practices through the movement of people or objects.{' '}
              <strong>Stimulus diffusion</strong> spreads an underlying idea that receiving communities adapt locally.
            </p>
            <div className="callout">
              Think: If a community adopts irrigation as a concept but redesigns canals for local terrain, is that closer
              to relocation or stimulus diffusion—and why?
            </div>
          </LepcBlock>

          <LepcBlock type="CHECK" title="Diffusion mini quiz">
            <div style={{ display: 'grid', gap: '1rem' }}>
              {diffusionQuiz.map((q) => (
                <QuizQuestion key={q.id} question={q} />
              ))}
            </div>
          </LepcBlock>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Compare hearths across places and interpret map/timeline patterns of agricultural origins and exchange."
        />
      </div>
    </section>
  );
}
