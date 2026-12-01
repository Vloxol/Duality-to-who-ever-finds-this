import React from 'react';
import { ArrowLeft, ArrowRight, Heart, Sparkles } from 'lucide-react';

const OPTIONS = [
  {
    id: 'women',
    label: 'Women',
    sub: 'A letter carried toward a woman’s heart',
    badge: 'Chandni',
  },
  {
    id: 'men',
    label: 'Men',
    sub: 'A letter carried toward a man’s heart',
    badge: 'Aaftab',
  },
  {
    id: 'both',
    label: 'Men & Women',
    sub: 'Open to wherever the red thread leads',
    badge: 'Sangam',
  },
  {
    id: 'everyone',
    label: 'All Souls',
    sub: 'Pansexual • Boundless love without borders',
    badge: 'Anant',
  },
];

export default function SexualitySelect({ value, onChange, onBack, onNext }) {
  return (
    <div className="stage-container">
      <div className="stage-eyebrow">Chapter II • Heart’s Seeking</div>
      <h2 className="stage-heading">Whom Does Your Heart Seek?</h2>
      <p className="stage-subtitle">
        Select your romantic orientation so our messenger pigeon knows which skies to cross.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
          gap: '1.4rem',
          width: '100%',
          maxWidth: '940px',
          marginBottom: '2.5rem',
        }}
      >
        {OPTIONS.map((opt) => {
          const isSelected = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`jharokha-card ${isSelected ? 'selected' : ''}`}
              style={{
                padding: '2.5rem 1.4rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1.5px solid ${isSelected ? '#F3E5AB' : '#D4AF37'}`,
                  background: isSelected ? 'rgba(255,255,255,0.12)' : 'rgba(107,15,26,0.08)',
                  marginBottom: '1rem',
                  color: isSelected ? '#F3E5AB' : '#800020',
                }}
              >
                {opt.id === 'everyone' ? <Sparkles size={24} /> : <Heart size={24} />}
              </div>

              <span
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: isSelected ? '#F3E5AB' : '#996515',
                  marginBottom: '0.35rem',
                }}
              >
                {opt.badge}
              </span>

              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  marginBottom: '0.45rem',
                }}
              >
                {opt.label}
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '0.98rem',
                  lineHeight: 1.4,
                  opacity: isSelected ? 0.92 : 0.78,
                }}
              >
                {opt.sub}
              </p>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
        <button className="btn-ivory" disabled={!value} onClick={onNext}>
          Unfurl the Royal Scroll <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
