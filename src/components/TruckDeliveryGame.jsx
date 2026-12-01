import React, { useEffect, useRef, useState } from 'react';
import { Heart, Play, RotateCcw, SkipForward, Truck } from 'lucide-react';
import { playHeart, playHit, playJump } from '../utils/soundFx';

export default function TruckDeliveryGame({ onDelivered }) {
  const [phase, setPhase] = useState('loaded'); // 'loaded' | 'playing' | 'won' | 'lost'
  const [lives, setLives] = useState(3);
  const [progress, setProgress] = useState(0);
  const [heartsCollected, setHeartsCollected] = useState(0);
  const canvasRef = useRef(null);
  const jumpBufferRef = useRef(0);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        jumpBufferRef.current = 10; // ~160ms jump buffer
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const GROUND_Y = H - 64;

    let animId;
    let truckY = GROUND_Y - 46;
    let truckVy = 0;
    let onGround = true;
    let frame = 0;
    let invuln = 0;
    let localLives = 3;
    let localHearts = 0;
    let lastPct = -1;
    let distance = 0;
    const TARGET_DISTANCE = 2000;
    const SPEED = 4.6;

    // Guaranteed well-spaced obstacles (min 280px apart)
    const obstacles = [
      { x: 640, w: 28, h: 30, type: 'cone' },
      { x: 960, w: 40, h: 12, type: 'pothole' },
      { x: 1300, w: 28, h: 32, type: 'cone' },
      { x: 1620, w: 40, h: 12, type: 'pothole' },
    ];

    const collectibles = [
      { x: 500, y: GROUND_Y - 78, taken: false },
      { x: 800, y: GROUND_Y - 88, taken: false },
      { x: 1130, y: GROUND_Y - 78, taken: false },
      { x: 1460, y: GROUND_Y - 90, taken: false },
    ];

    const particles = [];

    const spawnBurst = (x, y, color, count = 8) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 5,
          vy: -Math.random() * 4 - 1,
          life: 22,
          color,
        });
      }
    };

    const loop = () => {
      frame++;
      distance += SPEED;
      const pct = Math.min(100, Math.round((distance / TARGET_DISTANCE) * 100));
      if (pct !== lastPct) {
        lastPct = pct;
        setProgress(pct);
      }

      // Buffered jump physics
      if (jumpBufferRef.current > 0) {
        jumpBufferRef.current--;
        if (onGround) {
          truckVy = -12.4;
          onGround = false;
          jumpBufferRef.current = 0;
          playJump();
          spawnBurst(96, GROUND_Y - 4, '#ffffff', 6);
        }
      }

      truckVy += 0.64;
      truckY += truckVy;
      if (truckY >= GROUND_Y - 46) {
        truckY = GROUND_Y - 46;
        truckVy = 0;
        onGround = true;
      }

      if (invuln > 0) invuln--;

      // Sky background
      ctx.fillStyle = '#ffe4ea';
      ctx.fillRect(0, 0, W, H);

      // Pixel clouds
      ctx.fillStyle = '#ffffff';
      for (let c = 0; c < 4; c++) {
        const cx = ((c * 240 - frame * 1.2) % (W + 140) + W + 140) % (W + 140) - 70;
        const cy = 38 + (c % 2) * 32;
        ctx.fillRect(cx, cy, 68, 20);
        ctx.fillRect(cx + 14, cy - 12, 38, 12);
      }

      // Ground & Road
      ctx.fillStyle = '#e61e3c';
      ctx.fillRect(0, GROUND_Y, W, 10);
      ctx.fillStyle = '#4d0414';
      ctx.fillRect(0, GROUND_Y + 10, W, H - GROUND_Y - 10);

      // Dashed road stripes
      ctx.fillStyle = '#ffffff';
      for (let d = 0; d < 12; d++) {
        const dx = ((d * 84 - frame * SPEED) % (W + 84) + W + 84) % (W + 84) - 42;
        ctx.fillRect(dx, GROUND_Y + 28, 42, 6);
      }

      // Collectibles (Pixel Hearts)
      collectibles.forEach((h) => {
        h.x -= SPEED;
        if (h.x < -40) {
          h.x = W + 240;
          h.taken = false;
        }
        if (h.taken) return;

        ctx.fillStyle = '#e61e3c';
        ctx.fillRect(h.x, h.y, 18, 16);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(h.x + 3, h.y + 3, 4, 4);

        if (Math.abs(114 - h.x) < 38 && Math.abs(truckY + 22 - h.y) < 36) {
          h.taken = true;
          localHearts += 1;
          setHeartsCollected(localHearts);
          playHeart();
          spawnBurst(h.x + 8, h.y + 8, '#e61e3c', 10);
        }
      });

      // Obstacles (safe recycling keeping >= 280px spacing)
      obstacles.forEach((ob) => {
        ob.x -= SPEED;
        if (ob.x < -60) {
          const maxObsX = Math.max(...obstacles.map((o) => o.x));
          ob.x = Math.max(W + 80, maxObsX + 300);
        }

        if (ob.type === 'cone') {
          ctx.fillStyle = '#ff3355';
          ctx.fillRect(ob.x, GROUND_Y - ob.h, ob.w, ob.h);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(ob.x + 4, GROUND_Y - ob.h + 9, ob.w - 8, 7);
          ctx.strokeStyle = '#4d0414';
          ctx.lineWidth = 3;
          ctx.strokeRect(ob.x, GROUND_Y - ob.h, ob.w, ob.h);
        } else {
          ctx.fillStyle = '#2b0209';
          ctx.fillRect(ob.x, GROUND_Y, ob.w, 10);
        }

        // Forgiving hitbox
        const truckLeft = 84;
        const truckRight = 144;
        const truckBottom = truckY + 46;

        const hitX = truckRight > ob.x + 6 && truckLeft < ob.x + ob.w - 6;
        const hitY =
          ob.type === 'cone'
            ? truckBottom > GROUND_Y - ob.h + 6
            : truckBottom >= GROUND_Y - 1;

        if (invuln === 0 && hitX && hitY) {
          invuln = 52;
          localLives -= 1;
          setLives(localLives);
          playHit();
          spawnBurst(114, truckY + 30, '#4d0414', 10);
          if (localLives <= 0) {
            setPhase('lost');
            return;
          }
        }
      });

      // Draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.life--;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 5, 5);
        if (p.life <= 0) particles.splice(i, 1);
      }

      // Draw Pixel Love Post Truck
      ctx.save();
      if (invuln > 0 && Math.floor(invuln / 5) % 2 === 0) ctx.globalAlpha = 0.4;
      const tx = 76;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(tx, truckY, 54, 36);
      ctx.strokeStyle = '#4d0414';
      ctx.lineWidth = 3;
      ctx.strokeRect(tx, truckY, 54, 36);
      ctx.fillStyle = '#e61e3c';
      ctx.fillRect(tx + 18, truckY + 10, 18, 14);
      ctx.fillStyle = '#e61e3c';
      ctx.fillRect(tx + 54, truckY + 10, 24, 26);
      ctx.strokeRect(tx + 54, truckY + 10, 24, 26);
      ctx.fillStyle = '#ffd6de';
      ctx.fillRect(tx + 59, truckY + 14, 14, 10);
      ctx.fillStyle = '#4d0414';
      ctx.fillRect(tx + 8, truckY + 34, 14, 12);
      ctx.fillRect(tx + 56, truckY + 34, 14, 12);
      ctx.restore();

      if (distance >= TARGET_DISTANCE) {
        setProgress(100);
        setPhase('won');
        return;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [phase]);

  return (
    <div
      style={{
        maxWidth: '860px',
        margin: '0 auto',
        padding: '2.5rem 1.25rem 4rem',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-pixel-title)',
          fontSize: '0.68rem',
          color: 'var(--red-love)',
          marginBottom: '0.6rem',
        }}
      >
        ★ LOVE POST TRUCK DISPATCH ★
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-pixel-title)',
          fontSize: 'clamp(1.1rem, 2.8vw, 1.6rem)',
          color: 'var(--ink)',
          marginBottom: '1rem',
        }}
      >
        {phase === 'loaded' && 'LETTER LOADED INTO THE TRUCK!'}
        {phase === 'playing' && 'DRIVE TO DELIVER YOUR LETTER!'}
        {phase === 'won' && 'DELIVERY COMPLETE!'}
        {phase === 'lost' && 'TRUCK HIT A BUMPY ROAD!'}
      </h2>

      {phase === 'loaded' && (
        <div className="pixel-box" style={{ padding: '2.25rem 1.5rem' }}>
          <svg
            width="180"
            height="100"
            viewBox="0 0 36 20"
            shapeRendering="crispEdges"
            style={{ marginBottom: '1.25rem' }}
          >
            <rect x="2" y="4" width="18" height="11" fill="#ffffff" stroke="#4d0414" strokeWidth="1" />
            <rect x="8" y="7" width="6" height="5" fill="#e61e3c" />
            <rect x="20" y="7" width="9" height="8" fill="#e61e3c" stroke="#4d0414" strokeWidth="1" />
            <rect x="22" y="9" width="5" height="3" fill="#ffd6de" />
            <rect x="5" y="15" width="4" height="3" fill="#4d0414" />
            <rect x="22" y="15" width="4" height="3" fill="#4d0414" />
          </svg>

          <p
            style={{
              fontFamily: 'var(--font-pixel-body)',
              fontSize: '1.55rem',
              marginBottom: '1.5rem',
            }}
          >
            Your sealed letter is safely inside the Love Post Truck! Press <strong>SPACE</strong>,{' '}
            <strong>UP ARROW</strong>, or <strong>CLICK</strong> to jump over cones & potholes.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn-pixel"
              onClick={() => {
                setLives(3);
                setProgress(0);
                setHeartsCollected(0);
                setPhase('playing');
              }}
            >
              <Play size={16} /> START TRUCK GAME
            </button>
            <button className="btn-pixel-white" onClick={onDelivered}>
              <SkipForward size={16} /> SKIP & SEND NOW
            </button>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.65rem',
              fontFamily: 'var(--font-pixel-title)',
              fontSize: '0.68rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  size={18}
                  fill={i < lives ? '#e61e3c' : 'transparent'}
                  color="#4d0414"
                />
              ))}
            </div>
            <div>DISTANCE: {progress}% • ♥ {heartsCollected}</div>
            <button
              className="btn-pixel-white"
              style={{ padding: '0.4rem 0.75rem', fontSize: '0.6rem' }}
              onClick={onDelivered}
            >
              SKIP
            </button>
          </div>

          <canvas
            ref={canvasRef}
            width={780}
            height={300}
            onMouseDown={() => (jumpBufferRef.current = 10)}
            onTouchStart={() => (jumpBufferRef.current = 10)}
            style={{
              width: '100%',
              height: 'auto',
              border: '5px solid var(--pixel-border)',
              boxShadow: '8px 8px 0 var(--pixel-border)',
              cursor: 'pointer',
            }}
          />
          <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.35rem', marginTop: '0.6rem' }}>
            Click / Tap canvas or press SPACE to jump!
          </p>
        </div>
      )}

      {phase === 'won' && (
        <div className="pixel-box" style={{ padding: '2.25rem 1.5rem' }}>
          <Truck size={44} color="#e61e3c" style={{ marginBottom: '0.75rem' }} />
          <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.6rem', marginBottom: '1.5rem' }}>
            You delivered the letter with {heartsCollected} bonus hearts! Now guide Cupid’s 3D
            arrow to catch a stranger’s letter.
          </p>
          <button className="btn-pixel" onClick={onDelivered}>
            CATCH INCOMING ARROW ▶
          </button>
        </div>
      )}

      {phase === 'lost' && (
        <div className="pixel-box" style={{ padding: '2.25rem 1.5rem' }}>
          <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.55rem', marginBottom: '1.5rem' }}>
            Too many potholes! Retry the drive or dispatch the truck directly.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn-pixel"
              onClick={() => {
                setLives(3);
                setProgress(0);
                setPhase('playing');
              }}
            >
              <RotateCcw size={16} /> RETRY DRIVE
            </button>
            <button className="btn-pixel-white" onClick={onDelivered}>
              DISPATCH ANYWAY
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
