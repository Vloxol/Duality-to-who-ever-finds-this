import React, { useEffect, useMemo, useState } from 'react';

function RealPixelPigeon({ size = 96, carryingLetter = false }) {
  return (
    <svg
      width={size}
      height={size * 0.75}
      viewBox="0 0 32 24"
      shapeRendering="crispEdges"
      fill="none"
    >
      {/* Frame 1: Wings UP */}
      <g className="pigeon-frame-up">
        {/* Back wing */}
        <rect x="11" y="2" width="3" height="2" fill="#E2E8F0" />
        <rect x="9" y="4" width="6" height="2" fill="#F8FAFC" />
        <rect x="10" y="6" width="6" height="3" fill="#FFFFFF" />
        {/* Front wing */}
        <rect x="13" y="1" width="4" height="2" fill="#FFFFFF" />
        <rect x="12" y="3" width="6" height="3" fill="#FFFFFF" />
        <rect x="11" y="6" width="7" height="4" fill="#FFFFFF" />
        <rect x="12" y="7" width="4" height="1" fill="#CBD5E1" />
      </g>

      {/* Frame 2: Wings DOWN */}
      <g className="pigeon-frame-down" style={{ opacity: 0 }}>
        <rect x="11" y="13" width="7" height="4" fill="#FFFFFF" />
        <rect x="10" y="17" width="6" height="3" fill="#F1F5F9" />
        <rect x="9" y="20" width="4" height="2" fill="#CBD5E1" />
      </g>

      {/* Tail Fan (classic pigeon wedge tail) */}
      <rect x="2" y="12" width="4" height="2" fill="#FFFFFF" />
      <rect x="1" y="14" width="5" height="2" fill="#E2E8F0" />
      <rect x="3" y="15" width="4" height="2" fill="#CBD5E1" />

      {/* Plump Pigeon Chest & Body */}
      <rect x="6" y="11" width="12" height="5" fill="#FFFFFF" />
      <rect x="8" y="16" width="10" height="2" fill="#F1F5F9" />
      <rect x="15" y="12" width="5" height="4" fill="#FFFFFF" />

      {/* Pigeon Neck & Rounded Head */}
      <rect x="18" y="8" width="5" height="5" fill="#FFFFFF" />
      <rect x="19" y="6" width="4" height="3" fill="#FFFFFF" />
      <rect x="20" y="5" width="2" height="1" fill="#E2E8F0" />
      {/* Subtle silver-pink neck sheen */}
      <rect x="18" y="10" width="2" height="2" fill="#FFD6DE" />

      {/* Eye */}
      <rect x="21" y="7" width="1" height="1" fill="#2B0209" />

      {/* Pigeon Beak */}
      <rect x="23" y="7" width="3" height="1" fill="#F59E0B" />
      <rect x="23" y="8" width="2" height="1" fill="#D97706" />

      {/* Tucked Feet */}
      <rect x="10" y="18" width="2" height="1" fill="#F59E0B" />
      <rect x="13" y="18" width="2" height="1" fill="#F59E0B" />

      {/* Tiny Red Love Letter tied to feet */}
      {carryingLetter && (
        <g>
          <rect x="10" y="19" width="5" height="3" fill="#E61E3C" />
          <rect x="11" y="20" width="3" height="1" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
}

export default function OpeningFlock({ onEnter }) {
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCard(true), 1350);
    return () => clearTimeout(timer);
  }, []);

  // 120 realistic pixel pigeons taking over the screen
  const pigeons = useMemo(() => {
    return Array.from({ length: 120 }, (_, i) => {
      const mode = i % 3 === 0 ? 'diag-down' : i % 3 === 1 ? 'horiz' : '';
      const layerScale = i % 5 === 0 ? 1.5 : i % 3 === 0 ? 1.05 : 0.72;
      return {
        id: i,
        size: 72 + (i % 5) * 16,
        dur: `${1.85 + (i % 6) * 0.36}s`,
        delay: `${-((i % 15) * 0.22)}s`,
        scale: layerScale,
        mode,
        carryingLetter: i % 4 === 0,
        top: `${((i * 9.3) % 106) - 6}vh`,
        left: `${((i * 13.7) % 100) - 22}vw`,
        zIndex: i % 5 === 0 ? 8 : 3,
      };
    });
  }, []);

  return (
    <div className="swarm-stage">
      {pigeons.map((p) => (
        <div
          key={p.id}
          className={`pixel-pigeon-fly ${p.mode}`}
          style={{
            top: p.top,
            left: p.left,
            zIndex: p.zIndex,
            '--dur': p.dur,
            '--delay': p.delay,
            '--scale': p.scale,
          }}
        >
          <RealPixelPigeon size={p.size} carryingLetter={p.carryingLetter} />
        </div>
      ))}

      {/* Pixel Title Card */}
      <div
        className="pixel-box"
        style={{
          position: 'relative',
          zIndex: 15,
          maxWidth: '560px',
          width: '92%',
          padding: '2.1rem 1.75rem',
          textAlign: 'center',
          opacity: showCard ? 1 : 0,
          transform: showCard ? 'scale(1)' : 'scale(0.88)',
          transition: 'all 0.35s steps(4)',
        }}
      >
        <div
          className="pixel-pulse"
          style={{
            display: 'inline-block',
            background: 'var(--red-love)',
            color: 'var(--white)',
            padding: '0.35rem 0.85rem',
            fontFamily: 'var(--font-pixel-title)',
            fontSize: '0.62rem',
            marginBottom: '1rem',
            border: '3px solid var(--pixel-border)',
          }}
        >
          ♥ LETTERS ACROSS THE SKY ♥
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-pixel-title)',
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            lineHeight: 1.45,
            color: 'var(--red-love)',
            marginBottom: '0.85rem',
          }}
        >
          TO WHOEVER FINDS THIS
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-pixel-body)',
            fontSize: '1.55rem',
            lineHeight: 1.32,
            color: 'var(--ink)',
            marginBottom: '1.6rem',
          }}
        >
          Some words were never meant to stay unspoken. Send an anonymous letter into the
          universe—and let destiny place a stranger’s heart in your hands.
        </p>

        <button className="btn-pixel pixel-bob" onClick={onEnter}>
          ▶ ENTER
        </button>
      </div>
    </div>
  );
}
