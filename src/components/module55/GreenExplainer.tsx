import { Sprout, FlaskConical, Tractor } from 'lucide-react';

const pillars = [
  {
    icon: Sprout,
    title: 'High-Yield Variety Seeds',
    text: 'HYVs such as improved wheat varieties and IR8 rice were bred for higher yield potential. They perform best with suitable growing conditions and supporting inputs—not automatically in every environment.',
  },
  {
    icon: FlaskConical,
    title: 'Chemicals: Fertilizers & Pesticides',
    text: 'Synthetic fertilizers supply nutrients that HYVs need for rapid growth. Pesticides reduce losses from pests and disease, but intensive use can create runoff and ecological tradeoffs.',
  },
  {
    icon: Tractor,
    title: 'Mechanized Farming & Irrigation',
    text: 'Machines speed planting, cultivation, and harvest. Irrigation supplies reliable water—often essential for HYVs to reach high yields—while raising costs and environmental pressure when intensive.',
  },
];

export function GreenExplainer() {
  return (
    <div>
      <p>
        The Green Revolution increased food supply by combining plant breeding with chemical inputs, mechanization, and
        irrigation. These parts interact: HYV seeds often need water and nutrients to achieve their potential.
      </p>
      <div
        style={{
          display: 'grid',
          gap: '0.85rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          margin: '1.25rem 0',
        }}
      >
        {pillars.map(({ icon: Icon, title, text }) => (
          <article key={title} className="panel">
            <div className="lepc__label">
              <Icon size={14} aria-hidden />
              Component
            </div>
            <h4 className="panel__title">{title}</h4>
            <p style={{ fontSize: '0.95rem' }}>{text}</p>
          </article>
        ))}
      </div>
      <div className="callout callout--info">
        <strong>Place matters: </strong>
        Early advances in high-yield wheat were important in Mexico. IR8 rice became a well-known high-yield variety
        associated with research at IRRI. India rapidly expanded HYV wheat in irrigated regions such as Punjab and
        Haryana. Adoption was uneven worldwide because environments, infrastructure, and access to inputs differed.
      </div>
    </div>
  );
}
