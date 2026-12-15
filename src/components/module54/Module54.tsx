import { LepcBlock } from '../shared/LepcBlock';
import { SkillFocus } from '../shared/SkillFocus';
import { EnclosureCompare } from './EnclosureCompare';
import { NorfolkSimulator } from './NorfolkSimulator';
import { TechLab } from './TechLab';
import { SocialConsequences } from './SocialConsequences';

export function Module54() {
  return (
    <section id="topic-54" className="section section--alt" aria-labelledby="t54-title">
      <div className="container">
        <p className="section__eyebrow">Module 02 · Topic 5.4</p>
        <h2 id="t54-title" className="section__title">
          The Second Agricultural Revolution
        </h2>
        <p className="section__question">
          How Did Agricultural Technology Transform Food Production and Society?
        </p>
        <p className="section__lead">
          This module asks you to <strong>experiment</strong>—test rotation systems, compare landscapes, and inspect
          machines that raised productivity.
        </p>

        <div className="lepc">
          <LepcBlock type="LEARN" title="Essential knowledge">
            <p>
              The Second Agricultural Revolution transformed food production through land reorganization, crop rotation,
              selective breeding, and mechanization. Rising agricultural surplus supported population growth and urban
              industrial labor—while enclosure and machines also reshaped rural life unequally.
            </p>
            <p>
              Key innovations: Enclosure Movement, Norfolk four-course rotation, selective livestock breeding, seed
              drill, reaper, threshing machine, and mouldboard plow.
            </p>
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

          <LepcBlock type="THINK" title="Society and industrialization">
            <p>
              If farms produce more food with fewer workers in some regions, how might that connect to city growth—and
              what groups might gain or lose access to land and livelihood?
            </p>
          </LepcBlock>

          <LepcBlock type="CHECK" title="Social consequences">
            <SocialConsequences />
          </LepcBlock>
        </div>

        <SkillFocus
          skills={['Skill 2.D', 'Skill 4.D']}
          note="Explain geographic change over time and read cause-and-effect diagrams linking agriculture to urbanization."
        />
      </div>
    </section>
  );
}
