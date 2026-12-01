import React from 'react';
import { ArrowRight } from 'lucide-react';

function ManSilhouette({ selected }) {
  const fill = selected ? '#FFFDF9' : '#6B0F1A';
  const accent = selected ? '#F3E5AB' : '#D4AF37';
  return (
    <svg width="130" height="165" viewBox="0 0 130 165" fill="none">
      {/* Halo / Arch aura */}
      <circle cx="65" cy="46" r="32" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
      {/* Head + Royal Turban/Kalgi */}
      <path
        d="M52 34 C52 24, 78 24, 78 34 C82 37, 81 44, 77 48 C75 56, 71 61, 65 61 C59 61, 55 56, 53 48 C49 44, 48 37, 52 34 Z"
        fill={fill}
      />
      {/* Turban crown & feather */}
      <path
        d="M49 34 C51 20, 79 20, 81 34 C74 30, 56 30, 49 34 Z"
        fill={fill}
      />
      <path d="M67 22 C71 12, 77 10, 80 14 C75 16, 71 20, 69 24 Z" fill={accent} />
      {/* Achkan / Sherwani Shoulders & Torso */}
      <path
        d="M34 148 L38 86 C40 73, 51 66, 65 66 C79 66, 90 73, 92 86 L96 148 Z"
        fill={fill}
      />
      {/* Royal Stole / Dupatta drape */}
      <path
        d="M46 70 C54 88, 66 105, 86 128"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

function WomanSilhouette({ selected }) {
  const fill = selected ? '#FFFDF9' : '#6B0F1A';
  const accent = selected ? '#F3E5AB' : '#D4AF37';
  return (
    <svg width="130" height="165" viewBox="0 0 130 165" fill="none">
      <circle cx="65" cy="46" r="32" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
      {/* Maang tikka */}
      <circle cx="65" cy="31" r="2.2" fill={accent} />
      {/* Head & Hair bun */}
      <circle cx="65" cy="23" r="8" fill={fill} />
      <path
        d="M52 40 C52 29, 78 29, 78 40 C78 51, 72 58, 65 58 C58 58, 52 51, 52 40 Z"
        fill={fill}
      />
      {/* Graceful Pallu / Veil */}
      <path
        d="M48 34 C38 46, 32 76, 28 118 C36 102, 42 84, 48 68"
        stroke={accent}
        strokeWidth="2"
        fill="none"
        opacity="0.85"
      />
      {/* Lehenga / Anarkali Silhouette */}
      <path
        d="M50 66 C56 62, 74 62, 80 66 L85 95 L102 148 L28 148 L45 95 Z"
        fill={fill}
      />
      {/* Waistband */}
      <path d="M46 95 Q65 99 84 95" stroke={accent} strokeWidth="2" fill="none" />
    </svg>
  );
}

function NonBinarySilhouette({ selected }) {
  const fill = selected ? '#FFFDF9' : '#6B0F1A';
  const accent = selected ? '#F3E5AB' : '#D4AF37';
  return (
    <svg width="130" height="165" viewBox="0 0 130 165" fill="none">
      {/* Celestial Lotus Halo */}
      <circle cx="65" cy="46" r="34" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.75" />
      <path d="M65 8 L69 17 L65 21 L61 17 Z" fill={accent} />
      {/* Head */}
      <path
        d="M51 39 C51 27, 79 27, 79 39 C79 51, 73 59, 65 59 C57 59, 51 51, 51 39 Z"
        fill={fill}
      />
      {/* Flowing Royal Cloak / Angarkha */}
      <path
        d="M42 74 C48 64, 82 64, 88 74 L100 148 L30 148 Z"
        fill={fill}
      />
      {/* Sash & Lotus Motif */}
      <path d="M44 78 Q65 96 86 78" stroke={accent} strokeWidth="2.2" fill="none" />
      <circle cx="65" cy="96" r="4" fill={accent} />
    </svg>
  );
}

const GENDERS = [
  {
    id: 'woman',
    label: 'Woman',
    poetic: 'Grace of the Moonlit Courtyard',
    Silhouette: WomanSilhouette,
  },
  {
    id: 'man',
    label: 'Man',
    poetic: 'Poise of the Royal Horizon',
    Silhouette: ManSilhouette,
  },
  {
    id: 'nonbinary',
    label: 'Non-Binary',
    poetic: 'Boundless as the Evening Wind',
    Silhouette: NonBinarySilhouette,
  },
];

export default function GenderSelect({ value, onChange, onNext }) {
  return (
    <div className="stage-container">
      <div className="stage-eyebrow">Chapter I • Identity</div>
      <h2 className="stage-heading">Who Pens This Letter?</h2>
      <p className="stage-subtitle">
        Choose the silhouette that reflects your spirit before destiny carries your words.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1.75rem',
          width: '100%',
          maxWidth: '860px',
          marginBottom: '2.5rem',
        }}
      >
        {GENDERS.map(({ id, label, poetic, Silhouette }) => {
          const isSelected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`jharokha-card ${isSelected ? 'selected' : ''}`}
              style={{
                padding: '2.4rem 1.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <Silhouette selected={isSelected} />
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  marginTop: '0.75rem',
                  marginBottom: '0.35rem',
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1rem',
                  opacity: isSelected ? 0.92 : 0.78,
                }}
              >
                {poetic}
              </div>
            </button>
          );
        })}
      </div>

      <button className="btn-ivory" disabled={!value} onClick={onNext}>
        Continue to Heart’s Desire <ArrowRight size={18} />
      </button>
    </div>
  );
}
