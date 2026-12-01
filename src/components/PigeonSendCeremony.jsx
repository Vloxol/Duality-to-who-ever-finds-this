import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { SEAL_STYLES } from '../data/strangerLetters';

export default function PigeonSendCeremony({ sealId, onSent }) {
  const [step, setStep] = useState('untied'); // 'untied' | 'tied' | 'flying'
  const seal = SEAL_STYLES.find((s) => s.id === sealId) || SEAL_STYLES[0];

  const handleTie = () => {
    setStep('tied');
  };

  const handleRelease = () => {
    setStep('flying');
    setTimeout(() => {
      onSent();
    }, 1850);
  };

  return (
    <div className="stage-container">
      <div className="stage-eyebrow">Chapter IV • The Messenger</div>
      <h2 className="stage-heading">
        {step === 'untied' && 'Tie Your Scroll to the Pigeon’s Feet'}
        {step === 'tied' && 'The Messenger Awaits Your Command'}
        {step === 'flying' && 'Into the Twilight Sky...'}
      </h2>
      <p className="stage-subtitle">
        {step === 'untied' &&
          'Bind your rolled parchment with the sacred red silk thread to the white pigeon’s feet.'}
        {step === 'tied' &&
          'Your letter is securely fastened. Release the messenger so fate may deliver it to a stranger.'}
        {step === 'flying' &&
          'Your words are soaring across rooftops and moonlight toward an unknown heart.'}
      </p>

      {/* Interactive Courtyard Scene */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '680px',
          height: '360px',
          borderRadius: '240px 240px 24px 24px',
          border: '2px solid rgba(212, 175, 55, 0.65)',
          background:
            'radial-gradient(circle at 50% 35%, #7a0d21 0%, #440410 62%, #240107 100%)',
          boxShadow: '0 28px 70px rgba(0,0,0,0.65), inset 0 0 40px rgba(212,175,55,0.12)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
        }}
      >
        {/* Moon & Stars */}
        <div
          style={{
            position: 'absolute',
            top: '36px',
            right: '85px',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #FFFDF9, #F3E5AB)',
            boxShadow: '0 0 36px rgba(243, 229, 171, 0.5)',
            opacity: 0.9,
          }}
        />

        {/* Jharokha Stone Sill */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '58px',
            background: 'linear-gradient(180deg, #5e0919 0%, #2b0209 100%)',
            borderTop: '2px solid var(--gold)',
          }}
        />

        {/* Pigeon + Attached Scroll Group */}
        <div
          style={{
            position: 'relative',
            transition: 'all 1.75s cubic-bezier(0.32, 0.04, 0.68, 0.96)',
            transform:
              step === 'flying'
                ? 'translate(360px, -290px) scale(0.45) rotate(-18deg)'
                : 'translate(0, 18px) scale(1)',
            opacity: step === 'flying' ? 0 : 1,
          }}
        >
          <svg width="260" height="230" viewBox="0 0 260 230" fill="none">
            {/* Back wing */}
            <g className={step === 'flying' ? 'pigeon-wing-left' : ''}>
              <path
                d="M112 95 C78 38, 42 30, 26 52 C42 78, 72 95, 108 106 Z"
                fill="#EFE8DC"
                stroke="#D8C8B2"
                strokeWidth="1.5"
              />
            </g>

            {/* Pigeon Body */}
            <path
              d="M72 128 C92 98, 134 90, 158 102 C170 107, 176 86, 188 84 C198 83, 202 92, 195 100 C186 112, 170 135, 142 145 C106 157, 70 156, 36 174 C50 150, 62 138, 72 128 Z"
              fill="#FFFFFF"
              stroke="#E5D5C0"
              strokeWidth="1.8"
            />

            {/* Tail */}
            <path
              d="M74 134 L22 158 L38 175 L86 146 Z"
              fill="#FFFDF9"
              stroke="#E5D5C0"
              strokeWidth="1.4"
            />

            {/* Front Wing */}
            <g className={step === 'flying' ? 'pigeon-wing-right' : ''}>
              <path
                d="M116 102 C98 40, 146 18, 176 34 C162 66, 144 90, 126 112 Z"
                fill="#FFFFFF"
                stroke="#E5D5C0"
                strokeWidth="1.5"
              />
            </g>

            {/* Eye & Golden Beak */}
            <circle cx="187" cy="91" r="2.4" fill="#4A0410" />
            <path d="M196 89 L211 93 L196 97 Z" fill="#D4AF37" />

            {/* Legs & Feet */}
            <path d="M126 146 L124 176 M124 176 L114 182 M124 176 L132 182" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
            <path d="M142 143 L143 176 M143 176 L134 182 M143 176 L152 182" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />

            {/* Tied Scroll at Pigeon's Feet */}
            {step !== 'untied' && (
              <g>
                {/* Silk Ribbon Knot around leg */}
                <path
                  d="M124 166 Q133 173 143 166"
                  stroke={seal.ribbonColor}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M133 170 L133 184"
                  stroke={seal.ribbonColor}
                  strokeWidth="3.2"
                />
                {/* Rolled Miniature Scroll */}
                <rect
                  x="104"
                  y="182"
                  width="58"
                  height="16"
                  rx="8"
                  fill="#FBF3E4"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                />
                <circle cx="133" cy="190" r="6" fill={seal.waxColor} stroke={seal.accent} strokeWidth="1.2" />
              </g>
            )}
          </svg>
        </div>

        {/* Untied Scroll resting on sill */}
        {step === 'untied' && (
          <div
            style={{
              position: 'absolute',
              bottom: '64px',
              left: '56px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              background: '#FBF3E4',
              border: '2px solid #D4AF37',
              color: '#4A0410',
              boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
              animation: 'stageFadeIn 0.5s ease',
            }}
          >
            <span
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: seal.waxColor,
                border: `1.5px solid ${seal.accent}`,
              }}
            />
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.95rem' }}>
              Your Sealed Scroll
            </span>
          </div>
        )}
      </div>

      {/* Action Button */}
      {step === 'untied' && (
        <button className="btn-ivory" onClick={handleTie}>
          <Sparkles size={18} /> Tie Scroll to Pigeon’s Feet
        </button>
      )}

      {step === 'tied' && (
        <button className="btn-ivory" onClick={handleRelease}>
          <Send size={18} /> Release Messenger Pigeon
        </button>
      )}
    </div>
  );
}
