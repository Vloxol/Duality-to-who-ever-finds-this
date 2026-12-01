import React, { useEffect, useRef, useState } from 'react';
import { Heart, Play, SkipForward, RotateCcw } from 'lucide-react';

export default function CupidArrowGame({ onComplete }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'won' | 'lost'
  const [heartsLeft, setHeartsLeft] = useState(3);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const targetYRef = useRef(190);
  const keysRef = useRef({ up: false, down: false });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keysRef.current.up = true;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keysRef.current.down = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keysRef.current.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keysRef.current.down = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    let animId;
    let arrowX = 88;
    let arrowY = H / 2;
    let invuln = 0;
    let localHearts = 3;
    let frame = 0;

    const particles = [];
    const obstacles = [
      { x: 250, y: 90, r: 22, vy: 1.5, kind: 'cloud' },
      { x: 360, y: 270, r: 20, vy: -1.8, kind: 'thorn' },
      { x: 470, y: 140, r: 24, vy: 2.0, kind: 'cloud' },
      { x: 575, y: 240, r: 21, vy: -2.1, kind: 'thorn' },
      { x: 660, y: 110, r: 22, vy: 1.7, kind: 'cloud' },
    ];

    const goal = { x: W - 62, y: H / 2, r: 28 };

    const loop = () => {
      frame++;
      // Move arrow forward automatically, player steers Y
      arrowX += 1.95;

      if (keysRef.current.up) targetYRef.current -= 5.2;
      if (keysRef.current.down) targetYRef.current += 5.2;
      targetYRef.current = Math.max(26, Math.min(H - 26, targetYRef.current));
      arrowY += (targetYRef.current - arrowY) * 0.16;

      if (invuln > 0) invuln--;

      // Update progress
      const pct = Math.min(100, Math.round(((arrowX - 88) / (goal.x - 88)) * 100));
      setProgress(pct);

      // Trail particles
      particles.push({
        x: arrowX - 18,
        y: arrowY + (Math.random() - 0.5) * 6,
        life: 24,
        r: 2 + Math.random() * 2.5,
      });

      // Clear background
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#3D030D');
      grad.addColorStop(0.5, '#6B0F1A');
      grad.addColorStop(1, '#2B0209');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle stars
      ctx.fillStyle = 'rgba(243, 229, 171, 0.35)';
      for (let s = 0; s < 18; s++) {
        const sx = (s * 97 + frame * 0.2) % W;
        const sy = (s * 53) % H;
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life--;
        p.x -= 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${p.life / 24})`;
        ctx.fill();
        if (p.life <= 0) particles.splice(i, 1);
      }

      // Draw & update obstacles
      obstacles.forEach((ob) => {
        ob.y += ob.vy;
        if (ob.y < ob.r + 12 || ob.y > H - ob.r - 12) ob.vy *= -1;

        ctx.save();
        ctx.translate(ob.x, ob.y);
        if (ob.kind === 'cloud') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, ob.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(20, 2, 6, 0.72)';
          ctx.strokeStyle = '#D4AF37';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, -ob.r);
          ctx.lineTo(ob.r * 0.85, 0);
          ctx.lineTo(0, ob.r);
          ctx.lineTo(-ob.r * 0.85, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();

        // Collision check
        const dx = arrowX - ob.x;
        const dy = arrowY - ob.y;
        if (invuln === 0 && Math.hypot(dx, dy) < ob.r + 10) {
          invuln = 36;
          localHearts -= 1;
          setHeartsLeft(localHearts);
          arrowX = Math.max(88, arrowX - 42);
          if (localHearts <= 0) {
            setPhase('lost');
            return;
          }
        }
      });

      // Draw Sender's Pulsing Heart Goal
      const pulse = 1 + Math.sin(frame * 0.1) * 0.08;
      ctx.save();
      ctx.translate(goal.x, goal.y);
      ctx.scale(pulse, pulse);
      ctx.shadowColor = '#ff4d6d';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#E63956';
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.bezierCurveTo(-24, -8, -26, -26, 0, -10);
      ctx.bezierCurveTo(26, -26, 24, -8, 0, 12);
      ctx.fill();
      ctx.restore();

      // Draw Cupid's Golden Arrow
      ctx.save();
      ctx.translate(arrowX, arrowY);
      if (invuln > 0 && Math.floor(invuln / 4) % 2 === 0) {
        ctx.globalAlpha = 0.4;
      }
      ctx.strokeStyle = '#F3E5AB';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(18, 0);
      ctx.stroke();
      // Arrowhead
      ctx.fillStyle = '#D4AF37';
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(12, -7);
      ctx.lineTo(12, 7);
      ctx.closePath();
      ctx.fill();
      // Feather tail
      ctx.fillStyle = '#FFFDF9';
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(-27, -6);
      ctx.lineTo(-23, 0);
      ctx.lineTo(-27, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Win condition
      if (Math.hypot(arrowX - goal.x, arrowY - goal.y) < goal.r + 14) {
        setProgress(100);
        setPhase('won');
        return;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [phase]);

  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    targetYRef.current = ((clientY - rect.top) / rect.height) * canvas.height;
  };

  return (
    <div className="stage-container">
      <div className="stage-eyebrow">Chapter V • Cupid’s Aim</div>
      <h2 className="stage-heading">A Stranger’s Letter Approaches</h2>
      <p className="stage-subtitle">
        Cupid has loosed a golden arrow across the night sky! Guide it to the sender’s heart, or
        let fate carry it straight to you.
      </p>

      {phase === 'intro' && (
        <div
          className="jharokha-card"
          style={{
            maxWidth: '620px',
            width: '100%',
            padding: '2.5rem 2rem',
            textAlign: 'center',
            marginBottom: '1.5rem',
          }}
        >
          {/* Cupid Bow & Arrow SVG */}
          <svg width="150" height="120" viewBox="0 0 150 120" fill="none" style={{ marginBottom: '0.75rem' }}>
            <circle cx="75" cy="60" r="48" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M56 26 C88 40, 88 80, 56 94" stroke="#7A0C20" strokeWidth="3.5" fill="none" />
            <line x1="56" y1="26" x2="56" y2="94" stroke="#D4AF37" strokeWidth="1.4" />
            <line x1="42" y1="60" x2="112" y2="60" stroke="#7A0C20" strokeWidth="3" />
            <polygon points="118,60 106,54 106,66" fill="#D4AF37" />
          </svg>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '0.6rem' }}>
            Guide Cupid’s Arrow
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.1rem',
              marginBottom: '1.75rem',
              lineHeight: 1.5,
            }}
          >
            Move your mouse (or Arrow keys) up & down to steer the arrow through storm clouds and
            thorns until it pierces the sender’s heart.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn-royal"
              onClick={() => {
                setHeartsLeft(3);
                setProgress(0);
                setPhase('playing');
              }}
            >
              <Play size={17} /> Play Arrow Game
            </button>
            <button
              type="button"
              onClick={onComplete}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.85rem 1.5rem',
                borderRadius: '999px',
                border: '1.5px solid #800020',
                background: 'transparent',
                color: '#5B0A18',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: '1.05rem',
                cursor: 'pointer',
              }}
            >
              <SkipForward size={17} /> Skip to Letter
            </button>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div style={{ width: '100%', maxWidth: '780px', textAlign: 'center' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.65rem',
              padding: '0 0.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  size={20}
                  fill={i < heartsLeft ? '#FF4D6D' : 'transparent'}
                  color={i < heartsLeft ? '#FF4D6D' : 'rgba(255,255,255,0.35)'}
                />
              ))}
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', color: 'var(--gold-light)' }}>
              Distance to Heart: {progress}%
            </div>
            <button className="btn-ghost" onClick={onComplete}>
              <SkipForward size={14} /> Skip
            </button>
          </div>

          <canvas
            ref={canvasRef}
            width={760}
            height={380}
            onMouseMove={handlePointerMove}
            onTouchMove={handlePointerMove}
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: '18px',
              border: '2px solid var(--gold)',
              boxShadow: '0 22px 60px rgba(0,0,0,0.65)',
              cursor: 'ns-resize',
              touchAction: 'none',
            }}
          />
        </div>
      )}

      {phase === 'won' && (
        <div
          className="jharokha-card"
          style={{
            maxWidth: '540px',
            width: '100%',
            padding: '2.5rem 2rem',
            textAlign: 'center',
          }}
        >
          <Heart size={46} fill="#8B0D24" color="#D4AF37" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            Direct Hit!
          </h3>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.15rem', marginBottom: '1.5rem' }}>
            Cupid’s arrow reached the sender’s heart. Their sealed scroll has arrived in your hands.
          </p>
          <button className="btn-royal" onClick={onComplete}>
            Receive Your Letter
          </button>
        </div>
      )}

      {phase === 'lost' && (
        <div
          className="jharokha-card"
          style={{
            maxWidth: '540px',
            width: '100%',
            padding: '2.5rem 2rem',
            textAlign: 'center',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
            The Winds Were Fierce
          </h3>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
            Storm clouds deflected the arrow—try guiding it again, or let fate deliver the letter anyway.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn-royal"
              onClick={() => {
                setHeartsLeft(3);
                setProgress(0);
                setPhase('playing');
              }}
            >
              <RotateCcw size={16} /> Try Again
            </button>
            <button className="btn-ivory" onClick={onComplete}>
              Open Letter Anyway
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
