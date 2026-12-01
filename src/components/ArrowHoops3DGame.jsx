import React, { useEffect, useRef, useState } from 'react';
import { Heart, Play, RotateCcw, SkipForward } from 'lucide-react';
import { playHit, playHoop } from '../utils/soundFx';

export default function ArrowHoops3DGame({ onComplete }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'launching' | 'playing' | 'won'
  const [hoopsHit, setHoopsHit] = useState(0);
  const [hoopsPassed, setHoopsPassed] = useState(0);
  const canvasRef = useRef(null);
  const targetPosRef = useRef({ x: 0, y: 0 });
  const keysRef = useRef({ up: false, down: false, left: false, right: false });

  const TOTAL_HOOPS = 8;

  const startWithCupidLaunch = () => {
    setHoopsHit(0);
    setHoopsPassed(0);
    targetPosRef.current = { x: 0, y: 0 };
    setPhase('launching');
    setTimeout(() => {
      setPhase('playing');
    }, 1450);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keysRef.current.up = true;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keysRef.current.down = true;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keysRef.current.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keysRef.current.down = false;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = false;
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
    const CX = W / 2;
    const CY = H / 2;
    const FOV = 360;

    let animId;
    let arrowX = 0;
    let arrowY = 0;
    let localHit = 0;
    let localPassed = 0;
    let flashTimer = 0;
    let flashColor = '#ffffff';

    // 3D Starfield
    const stars = Array.from({ length: 75 }, () => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 600,
      z: Math.random() * 1400 + 80,
    }));

    // 3D Hoops spaced along Z
    const hoops = Array.from({ length: TOTAL_HOOPS }, (_, i) => ({
      x: Math.sin(i * 1.45) * 145,
      y: Math.cos(i * 1.15) * 85,
      z: 520 + i * 360,
      radius: 68,
      checked: false,
      hit: false,
    }));

    const particles = [];

    const spawn3DBurst = (px, py, color) => {
      for (let i = 0; i < 16; i++) {
        const ang = (Math.PI * 2 * i) / 16;
        particles.push({
          x: px,
          y: py,
          vx: Math.cos(ang) * (2.5 + Math.random() * 3),
          vy: Math.sin(ang) * (2.5 + Math.random() * 3),
          life: 24,
          color,
        });
      }
    };

    const loop = () => {
      // Keyboard steering
      if (keysRef.current.left) targetPosRef.current.x -= 6.5;
      if (keysRef.current.right) targetPosRef.current.x += 6.5;
      if (keysRef.current.up) targetPosRef.current.y -= 6.5;
      if (keysRef.current.down) targetPosRef.current.y += 6.5;

      targetPosRef.current.x = Math.max(-220, Math.min(220, targetPosRef.current.x));
      targetPosRef.current.y = Math.max(-135, Math.min(135, targetPosRef.current.y));

      const prevX = arrowX;
      const prevY = arrowY;
      arrowX += (targetPosRef.current.x - arrowX) * 0.16;
      arrowY += (targetPosRef.current.y - arrowY) * 0.16;
      const bankTilt = (arrowX - prevX) * 0.04;

      // Background
      const grad = ctx.createRadialGradient(CX, CY, 20, CX, CY, W * 0.7);
      grad.addColorStop(0, '#8f0b22');
      grad.addColorStop(0.55, '#4d0414');
      grad.addColorStop(1, '#260109');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Update & draw 3D stars
      stars.forEach((s) => {
        s.z -= 11;
        if (s.z <= 20) {
          s.z = 1400;
          s.x = (Math.random() - 0.5) * 900;
          s.y = (Math.random() - 0.5) * 600;
        }
        const scale = FOV / s.z;
        const sx = CX + s.x * scale;
        const sy = CY + s.y * scale;
        const size = Math.max(2, 6 * scale);
        ctx.fillStyle = s.z < 500 ? '#ffffff' : '#ffd6de';
        ctx.fillRect(sx, sy, size, size);
      });

      // Update & draw 3D Hoops (back to front)
      const ARROW_Z = 150;
      const Z_SPEED = 7.4;

      hoops
        .slice()
        .sort((a, b) => b.z - a.z)
        .forEach((h) => {
          h.z -= Z_SPEED;
          if (h.z < 30) return;

          // Check collision as hoop crosses arrow Z plane
          if (!h.checked && h.z <= ARROW_Z) {
            h.checked = true;
            localPassed += 1;
            setHoopsPassed(localPassed);

            const dist = Math.hypot(arrowX - h.x, arrowY - h.y);
            const scale = FOV / ARROW_Z;
            const screenX = CX + h.x * scale;
            const screenY = CY + h.y * scale;

            if (dist <= h.radius + 14) {
              h.hit = true;
              localHit += 1;
              setHoopsHit(localHit);
              playHoop();
              flashColor = '#ffffff';
              flashTimer = 10;
              spawn3DBurst(screenX, screenY, '#ffd6de');
            } else {
              playHit();
              flashColor = '#ff3355';
              flashTimer = 8;
            }
          }

          const scale = FOV / h.z;
          const sx = CX + h.x * scale;
          const sy = CY + h.y * scale;
          const sr = h.radius * scale;

          ctx.save();
          ctx.translate(sx, sy);

          // Outer 3D Hoop Ring
          ctx.lineWidth = Math.max(3, 12 * scale);
          ctx.strokeStyle = h.hit ? '#4ade80' : '#ff3355';
          ctx.beginPath();
          ctx.arc(0, 0, sr, 0, Math.PI * 2);
          ctx.stroke();

          // Inner bright white highlight ring
          ctx.lineWidth = Math.max(1.5, 4 * scale);
          ctx.strokeStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, sr * 0.9, 0, Math.PI * 2);
          ctx.stroke();

          // Little target heart in center of upcoming hoop
          if (!h.checked && h.z < 1100) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
            const hs = Math.max(4, 10 * scale);
            ctx.fillRect(-hs / 2, -hs / 2, hs, hs);
          }

          ctx.restore();
        });

      // Draw 3D Arrow flying into the screen (centered near foreground)
      const aScale = FOV / ARROW_Z;
      const ax = CX + arrowX * aScale * 0.55;
      const ay = CY + arrowY * aScale * 0.55;

      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(bankTilt);

      // Tail Feathers (closest to camera, larger)
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#4d0414';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-28, -22);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-28, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(28, -22);
      ctx.lineTo(10, 0);
      ctx.lineTo(28, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 3D Perspective Shaft receding toward vanishing point
      const tipX = (targetPosRef.current.x - arrowX) * 0.25;
      const tipY = (targetPosRef.current.y - arrowY) * 0.25 - 14;
      ctx.strokeStyle = '#ff3355';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      // Tiny Pixel Love Letter attached to the 3D arrow shaft
      const midX = tipX * 0.45;
      const midY = tipY * 0.45 + 6;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#4d0414';
      ctx.lineWidth = 2;
      ctx.fillRect(midX - 10, midY - 7, 20, 14);
      ctx.strokeRect(midX - 10, midY - 7, 20, 14);
      ctx.fillStyle = '#e61e3c';
      ctx.fillRect(midX - 3, midY - 2, 6, 5);

      // Glowing Arrowhead at the front
      ctx.fillStyle = '#ffdd57';
      ctx.strokeStyle = '#4d0414';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY - 14);
      ctx.lineTo(tipX - 11, tipY + 6);
      ctx.lineTo(tipX + 11, tipY + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 6, 6);
        if (p.life <= 0) particles.splice(i, 1);
      }

      // Hit flash border
      if (flashTimer > 0) {
        flashTimer--;
        ctx.strokeStyle = flashColor;
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, W - 10, H - 10);
      }

      // Check completion when last hoop passes
      const lastHoop = hoops[hoops.length - 1];
      if (lastHoop.z < 40) {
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
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
    targetPosRef.current.x = nx * 210;
    targetPosRef.current.y = ny * 125;
  };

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
        ★ 3D INCOMING ARROW • CATCH YOUR LETTER ★
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-pixel-title)',
          fontSize: 'clamp(1.1rem, 2.8vw, 1.6rem)',
          color: 'var(--ink)',
          marginBottom: '1rem',
        }}
      >
        {phase === 'intro' && 'GUIDE THE 3D ARROW THROUGH THE HOOPS!'}
        {phase === 'launching' && 'CUPID SHOOTS THE LETTER ARROW!'}
        {phase === 'playing' && `FLY THROUGH THE 3D HEART HOOPS!`}
        {phase === 'won' && 'ARROW LANDED! YOUR LETTER IS HERE!'}
      </h2>

      {phase === 'intro' && (
        <div className="pixel-box" style={{ padding: '2.25rem 1.5rem' }}>
          <Heart size={46} fill="#e61e3c" color="#4d0414" style={{ marginBottom: '1rem' }} />
          <p
            style={{
              fontFamily: 'var(--font-pixel-body)',
              fontSize: '1.55rem',
              marginBottom: '1.5rem',
            }}
          >
            Cupid is about to launch a stranger’s letter on a 3D arrow! Move your{' '}
            <strong>Mouse / Finger</strong> (or <strong>WASD / Arrow keys</strong>) to steer the
            arrow through the 3D hoops.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-pixel" onClick={startWithCupidLaunch}>
              <Play size={16} /> START 3D ARROW GAME
            </button>
            <button className="btn-pixel-white" onClick={onComplete}>
              <SkipForward size={16} /> SKIP TO LETTER
            </button>
          </div>
        </div>
      )}

      {phase === 'launching' && (
        <div
          className="pixel-box-red"
          style={{
            position: 'relative',
            height: '320px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingLeft: '2.5rem',
          }}
        >
          {/* Detailed 32x32 Pixel-Art Cupid with Wings, Halo, Curls & Curved Bow */}
          <svg
            width="165"
            height="165"
            viewBox="0 0 32 32"
            shapeRendering="crispEdges"
            style={{ flexShrink: 0, zIndex: 2 }}
          >
            {/* Golden Halo */}
            <rect x="11" y="2" width="8" height="1" fill="#FFDD57" />
            <rect x="10" y="3" width="10" height="1" fill="#F59E0B" />

            {/* Feathered Angel Wings (Layered White & Blush Pink) */}
            <rect x="2" y="9" width="5" height="2" fill="#FFFFFF" />
            <rect x="1" y="11" width="7" height="3" fill="#FFFFFF" />
            <rect x="2" y="14" width="6" height="3" fill="#FFD6DE" />
            <rect x="4" y="17" width="4" height="2" fill="#FFFFFF" />
            <rect x="3" y="12" width="3" height="1" fill="#FFD6DE" />

            {/* Golden Quiver on Back */}
            <rect x="8" y="12" width="2" height="6" fill="#D97706" />
            <rect x="7" y="10" width="2" height="2" fill="#FF3355" />

            {/* Golden Curly Hair */}
            <rect x="11" y="5" width="8" height="3" fill="#FBBF24" />
            <rect x="10" y="6" width="2" height="4" fill="#F59E0B" />
            <rect x="18" y="6" width="2" height="2" fill="#FBBF24" />

            {/* Cute Face & Rosy Cheek */}
            <rect x="12" y="7" width="7" height="5" fill="#FFE0D6" />
            <rect x="16" y="8" width="2" height="2" fill="#4D0414" />
            <rect x="16" y="8" width="1" height="1" fill="#FFFFFF" />
            <rect x="14" y="10" width="2" height="1" fill="#FF7A95" />

            {/* White Toga Body & Red Heart Sash */}
            <rect x="11" y="12" width="8" height="9" fill="#FFFFFF" />
            <rect x="12" y="13" width="6" height="2" fill="#FFE4EA" />
            <rect x="13" y="15" width="3" height="3" fill="#E61E3C" />
            <rect x="14" y="16" width="1" height="1" fill="#FFFFFF" />

            {/* Legs & Little Feet */}
            <rect x="12" y="21" width="2" height="4" fill="#FFE0D6" />
            <rect x="16" y="21" width="2" height="4" fill="#FFE0D6" />
            <rect x="12" y="25" width="3" height="1" fill="#FFFFFF" />
            <rect x="16" y="25" width="3" height="1" fill="#FFFFFF" />

            {/* Extended Arm holding Bow */}
            <rect x="18" y="13" width="5" height="2" fill="#FFE0D6" />

            {/* Curved Golden Bow */}
            <rect x="21" y="7" width="2" height="2" fill="#FFDD57" />
            <rect x="23" y="9" width="2" height="3" fill="#F59E0B" />
            <rect x="24" y="12" width="2" height="5" fill="#FFDD57" />
            <rect x="23" y="17" width="2" height="3" fill="#F59E0B" />
            <rect x="21" y="20" width="2" height="2" fill="#FFDD57" />

            {/* Pulled Bowstring */}
            <rect x="20" y="9" width="1" height="11" fill="#FFFFFF" />
          </svg>

          {/* Arrow + Attached Love Letter shooting out */}
          <div className="cupid-shot-arrow" style={{ marginLeft: '-18px', zIndex: 3 }}>
            <svg width="130" height="64" viewBox="0 0 32 16" shapeRendering="crispEdges">
              {/* Feathers */}
              <rect x="0" y="5" width="4" height="2" fill="#ffffff" />
              <rect x="0" y="9" width="4" height="2" fill="#ffffff" />
              {/* Shaft */}
              <rect x="3" y="7" width="22" height="2" fill="#ffdd57" />
              {/* Arrowhead */}
              <rect x="25" y="5" width="3" height="6" fill="#ffffff" />
              <rect x="28" y="6" width="3" height="4" fill="#ffdd57" />
              {/* Attached Pixel Love Letter */}
              <rect x="10" y="9" width="10" height="7" fill="#ffffff" stroke="#4d0414" strokeWidth="1" />
              <rect x="14" y="11" width="2" height="2" fill="#e61e3c" />
            </svg>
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
            <div>HOOPS HIT: {hoopsHit} / {TOTAL_HOOPS}</div>
            <div>PROGRESS: {hoopsPassed} / {TOTAL_HOOPS}</div>
            <button
              className="btn-pixel-white"
              style={{ padding: '0.4rem 0.75rem', fontSize: '0.6rem' }}
              onClick={onComplete}
            >
              SKIP
            </button>
          </div>

          <canvas
            ref={canvasRef}
            width={780}
            height={400}
            onMouseMove={handlePointerMove}
            onTouchMove={handlePointerMove}
            style={{
              width: '100%',
              height: 'auto',
              border: '5px solid var(--pixel-border)',
              boxShadow: '8px 8px 0 var(--pixel-border)',
              cursor: 'crosshair',
              touchAction: 'none',
            }}
          />
          <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.35rem', marginTop: '0.6rem' }}>
            Move mouse or use WASD / Arrow keys to steer through the glowing 3D hoops!
          </p>
        </div>
      )}

      {phase === 'won' && (
        <div className="pixel-box" style={{ padding: '2.25rem 1.5rem' }}>
          <Heart size={46} fill="#e61e3c" color="#4d0414" style={{ marginBottom: '0.75rem' }} />
          <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.6rem', marginBottom: '1.5rem' }}>
            You guided the 3D arrow through <strong>{hoopsHit} of {TOTAL_HOOPS}</strong> heart
            hoops! Unseal your stranger’s letter now.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-pixel" onClick={onComplete}>
              OPEN STRANGER’S LETTER ▶
            </button>
            <button
              className="btn-pixel-white"
              onClick={() => {
                setHoopsHit(0);
                setHoopsPassed(0);
                targetPosRef.current = { x: 0, y: 0 };
                setPhase('playing');
              }}
            >
              <RotateCcw size={16} /> PLAY AGAIN
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
