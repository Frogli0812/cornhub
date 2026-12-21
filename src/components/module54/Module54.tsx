import { CheckCircle2 } from 'lucide-react';
import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { EnclosureCompare } from './EnclosureCompare';
import { NorfolkSimulator } from './NorfolkSimulator';
import { TechLab } from './TechLab';
import { SocialConsequences } from './SocialConsequences';

const takeaways = [
  'The Second Agricultural Revolution was a package of changes in Britain, not one invention.',
  'Enclosure changed who controlled land and made commercial, mechanized farming easier.',
  'Norfolk crop rotation increased output by reducing fallow land and improving soil fertility.',
  'Rising farm output combined with a falling farm labor share means productivity increased.',
  'Better food supply helped lower mortality and increase population, but it did not erase poverty.',
  'The strongest APHG connection: the Second Agricultural Revolution helped make industrialization possible.',
  'Do not confuse the Second Agricultural Revolution with the Green Revolution.',
];

export function Module54() {
  return (
    <section id="topic-54" className="section section--alt" aria-labelledby="t54-title">
      <div className="container">
        <p className="section__eyebrow">Module 01 · Topic 5.4</p>
        <h2 id="t54-title" className="section__title">
          The Second Agricultural Revolution
        </h2>
        <p className="section__question">How Did Agricultural Technology Transform Food Production and Society?</p>
        <p className="section__lead">
          This module asks you to <strong>experiment</strong>—slide a landscape from open fields to enclosed farms,
          run a four-year crop rotation, and open the exhibits on the tools that raised productivity.
        </p>

        <div className="lepc">
          <LepcBlock type="LEARN" title="Essential knowledge">
            <div className="learn-grid">
              <div>
                <p>
                  The Second Agricultural Revolution was a long period of agricultural change that began in Britain in
                  the <strong>1600s</strong> and lasted into the <strong>early 1800s</strong>. It matters in AP Human
                  Geography because it connects farming changes to population growth, urbanization, and the rise of
                  factory labor during industrialization.
                </p>
                <p>
                  This was the <strong>British Agricultural Revolution</strong>: a prolonged transformation in farming,
                  not one invention. Britain changed four things at once, and those changes worked together.
                </p>
              </div>
              <ul className="pillar-list" aria-label="Four areas of change">
                <li>
                  <strong>Land ownership</strong> — Enclosure Movement
                </li>
                <li>
                  <strong>Planting methods</strong> — Norfolk four-course rotation, seed drill
                </li>
                <li>
                  <strong>Livestock management</strong> — Selective breeding
                </li>
                <li>
                  <strong>Tools</strong> — Reaper, threshing machine, mouldboard plow
                </li>
              </ul>
            </div>
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Enclosure: before vs. after">
            <EnclosureCompare />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Norfolk four-course crop rotation simulator">
            <NorfolkSimulator />
          </LepcBlock>

          <LepcBlock type="EXPLORE" title="Agricultural technology lab">
            <TechLab />
          </LepcBlock>

          <LepcBlock type="THINK" title="Productivity and the farm labor share">
            <p>
              Between the 1600s and the 1800s, British farms produced more food while a smaller share of workers
              stayed on farms. If output rises and the share of farm labor falls at the same time, what has happened
              to <em>productivity</em>—and where did the people who left farming go?
            </p>
            <div className="callout">
              Think it through: who gained from a cheaper, more reliable food supply, and who lost when common land
              was enclosed and machines took over farm work? Better food supply lowered mortality and raised
              population, but it did not erase poverty.
            </div>
          </LepcBlock>

          <LepcBlock type="CHECK" title="Major impacts: from farms to factories">
            <SocialConsequences />
          </LepcBlock>
        </div>

        <div className="takeaways" aria-label="Key takeaways for Topic 5.4">
          <h3>Key takeaways</h3>
          <ul>
            {takeaways.map((t) => (
              <li key={t}>
                <CheckCircle2 size={16} aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Skill 2.D: explain how British farming changed over time and why those differences mattered. Skill 4.D: read the cause-and-effect chain and the before/after landscape to draw conclusions about productivity and urbanization."
        />
      </div>
    </section>
  );
}
