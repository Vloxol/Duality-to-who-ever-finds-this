import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool } from 'lucide-react';

export default function SignaturePad({ signatureData, onChange, inkColor = '#e61e3c' }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const [hasInk, setHasInk] = useState(Boolean(signatureData));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    ctx.lineWidth = 4;
    ctx.strokeStyle = inkColor;

    if (signatureData) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.src = signatureData;
    }
  }, [inkColor]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    drawingRef.current = true;
    lastPosRef.current = getPoint(e);
  };

  const moveDraw = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pt = getPoint(e);

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPosRef.current = pt;
    if (!hasInk) setHasInk(true);
  };

  const endDraw = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    onChange(canvasRef.current.toDataURL('image/png'));
  };

  const clearPad = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
    onChange('');
  };

  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.5rem',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontFamily: 'var(--font-pixel-title)',
            fontSize: '0.68rem',
            color: 'var(--red-love)',
          }}
        >
          <PenTool size={14} /> SIGN WITH YOUR MOUSE:
        </span>
        <button
          type="button"
          onClick={clearPad}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.35rem 0.7rem',
            border: '3px solid var(--pixel-border)',
            background: '#ffe4ea',
            color: 'var(--ink)',
            fontFamily: 'var(--font-pixel-ui)',
            fontSize: '0.75rem',
            cursor: 'pointer',
          }}
        >
          <Eraser size={13} /> CLEAR
        </button>
      </div>

      <div
        style={{
          border: '4px solid var(--pixel-border)',
          background: '#fff9fa',
          position: 'relative',
        }}
      >
        {!hasInk && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              fontFamily: 'var(--font-pixel-body)',
              fontSize: '1.55rem',
              color: 'rgba(230, 30, 60, 0.35)',
            }}
          >
            [ DRAW YOUR SIGNATURE HERE ]
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={640}
          height={130}
          onMouseDown={startDraw}
          onMouseMove={moveDraw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={moveDraw}
          onTouchEnd={endDraw}
          style={{
            width: '100%',
            height: '120px',
            display: 'block',
            cursor: 'crosshair',
            touchAction: 'none',
          }}
        />
      </div>
    </div>
  );
}
