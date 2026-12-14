import { Heart, Sparkles, Scissors, PenTool, Paintbrush, Music } from 'lucide-react';
import { interestsList } from '../../data/portfolioData';
import './Interests.css';

const INTEREST_ICONS = {
  'Dress Designing': Sparkles,
  Tailoring: Scissors,
  Drawing: PenTool,
  Painting: Paintbrush,
  'Listening to Music': Music,
};

export default function Interests() {
  return (
    <section id="interests" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Heart size={14} aria-hidden="true" />
            <span>My Interests</span>
          </span>
          <h2 className="section-title">
            Creative <span className="gradient-text">Passions &amp; Hobbies</span>
          </h2>
          <p className="section-subtitle">
            Creative pursuits that inspire my sense of design, precision, and visual balance in software.
          </p>
        </div>

        <div className="interests-grid">
          {interestsList.map((interest) => {
            const Icon = INTEREST_ICONS[interest.name] || Sparkles;
            return (
              <div key={interest.name} className="card interest-card">
                <div className="interest-icon-wrap" aria-hidden="true">
                  <Icon size={24} />
                </div>
                <h3>{interest.name}</h3>
                <p>{interest.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
