import React, { useMemo } from 'react';

const PIXEL_PETAL_COLORS = ['#e61e3c', '#ff3355', '#ffffff', '#ffd6de', '#8f0b22'];

export default function RosePetalsLoader({ message = 'LOADING...' }) {
  const petals = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${(i * 2.5 + (i % 4) * 3) % 97}%`,
      size: 16 + (i % 4) * 6,
      dur: `${2.2 + (i % 5) * 0.45}s`,
      delay: `${-((i % 6) * 0.4)}s`,
      sway: `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 15)}px`,
      color: PIXEL_PETAL_COLORS[i % PIXEL_PETAL_COLORS.length],
    }));
  }, []);

  return (
    <div className="pixel-petals-overlay" role="status" aria-live="polite">
      {petals.map((p) => (
        <svg
          key={p.id}
          className="pixel-petal"
          width={p.size}
          height={p.size}
          viewBox="0 0 8 8"
          shapeRendering="crispEdges"
          style={{
            left: p.left,
            '--dur': p.dur,
            '--delay': p.delay,
            '--sway': p.sway,
          }}
        >
          <rect x="3" y="1" width="2" height="1" fill={p.color} />
          <rect x="2" y="2" width="4" height="3" fill={p.color} />
          <rect x="1" y="3" width="6" height="2" fill={p.color} />
          <rect x="2" y="5" width="4" height="2" fill={p.color} />
          <rect x="3" y="7" width="2" height="1" fill={p.color} />
        </svg>
      ))}

      <div
        className="pixel-box"
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '1.75rem 2rem',
          maxWidth: '420px',
          width: '90%',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-pixel-title)',
            fontSize: '0.85rem',
            color: 'var(--red-love)',
            marginBottom: '0.75rem',
          }}
        >
          ♥ PLEASE WAIT ♥
        </div>
        <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.5rem', color: 'var(--ink)' }}>
          {message}
        </p>
      </div>
    </div>
  );
}
