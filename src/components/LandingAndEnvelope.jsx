import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, Heart, MailOpen, Sparkles, Truck, Send } from 'lucide-react';
import { LETTER_PROMPTS, STAMP_STYLES } from '../data/strangerLetters';
import { playClick } from '../utils/soundFx';
import SignaturePad from './SignaturePad';

const INK_COLORS = [
  { id: 'love-red', label: 'Love Red', hex: '#e61e3c' },
  { id: 'maroon', label: 'Deep Maroon', hex: '#6b0f1a' },
  { id: 'midnight', label: 'Midnight', hex: '#1e1b4b' },
];

const PIXEL_STICKERS = ['♥ HEART', '✿ ROSE', '★ STAR', '🕊 DOVE', '✉ KISS'];

export default function LandingAndEnvelope({
  salutation,
  setSalutation,
  body,
  setBody,
  stampId,
  setStampId,
  inkColor,
  setInkColor,
  stickers,
  setStickers,
  signatureData,
  setSignatureData,
  onSendWithTruckGame,
  onQuickSend,
}) {
  const envelopeRef = useRef(null);
  const [openProgress, setOpenProgress] = useState(0); // 0 = closed, 1 = fully open
  const [forceOpen, setForceOpen] = useState(false);

  const floatingHearts = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${5 + i * 6}%`,
      top: `${15 + (i % 5) * 16}%`,
      dur: `${2.8 + (i % 4) * 0.75}s`,
      delay: `${(i % 5) * 0.5}s`,
      size: 16 + (i % 3) * 6,
    }));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!envelopeRef.current) return;
      const scrollY = window.scrollY;
      // Guaranteed 100% closed at top of page; opens smoothly as user scrolls down
      if (scrollY <= 20) {
        setOpenProgress(0);
        return;
      }
      const rect = envelopeRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const startTop = vh * 0.62;
      const endTop = vh * 0.12;
      const raw = (startTop - rect.top) / (startTop - endTop);
      const scrollFallback = (scrollY - 20) / 300;
      const clamped = Math.max(0, Math.min(1, Math.max(raw, scrollFallback * 0.85)));
      setOpenProgress(clamped);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const effectiveOpen = forceOpen ? 1 : openProgress;
  const openPct = Math.round(effectiveOpen * 100);
  const flapOpen = Math.min(1, effectiveOpen / 0.65);
  const letterRise = Math.max(0, Math.min(1, (effectiveOpen - 0.18) / 0.82));
  const isOpen = effectiveOpen > 0.35;
  const canSend = body.trim().length >= 15 && Boolean(signatureData);
  const activeStamp = STAMP_STYLES.find((s) => s.id === stampId) || STAMP_STYLES[0];

  const scrollToEnvelope = () => {
    envelopeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setForceOpen(true);
  };

  return (
    <div style={{ width: '100%', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Floating Pixel Hearts */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {floatingHearts.map((h) => (
          <svg
            key={h.id}
            width={h.size}
            height={h.size}
            viewBox="0 0 8 8"
            shapeRendering="crispEdges"
            style={{
              position: 'absolute',
              left: h.left,
              top: h.top,
              opacity: 0.24,
              animation: `floatHeartUp ${h.dur} ${h.delay} steps(12) infinite`,
            }}
          >
            <rect x="1" y="1" width="2" height="2" fill="#e61e3c" />
            <rect x="5" y="1" width="2" height="2" fill="#e61e3c" />
            <rect x="0" y="2" width="8" height="2" fill="#e61e3c" />
            <rect x="1" y="4" width="6" height="2" fill="#e61e3c" />
            <rect x="3" y="6" width="2" height="1" fill="#e61e3c" />
          </svg>
        ))}
      </div>

      {/* =========================================================
          SECTION 1: COMPACT ABOUT THE WEBSITE HERO
          ========================================================= */}
      <section
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '1.35rem 1.25rem 0.85rem',
          textAlign: 'center',
        }}
      >
        <div
          className="pixel-box-red"
          style={{
            padding: '1.5rem 1.25rem',
            marginBottom: '1rem',
          }}
        >
          <div
            className="pixel-pulse"
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-pixel-title)',
              fontSize: '0.62rem',
              letterSpacing: '0.12em',
              marginBottom: '0.6rem',
              color: '#ffd6de',
            }}
          >
            ♥ SOME STRANGERS WERE ALWAYS MEANT TO MEET ♥
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-pixel-title)',
              fontSize: 'clamp(1.15rem, 3.2vw, 2rem)',
              lineHeight: 1.35,
              marginBottom: '0.65rem',
              textShadow: '4px 4px 0 #4d0414',
            }}
          >
            WRITE A LETTER TO A STRANGER
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-pixel-body)',
              fontSize: 'clamp(1.25rem, 2.1vw, 1.6rem)',
              maxWidth: '740px',
              margin: '0 auto 1.1rem',
              lineHeight: 1.25,
              color: '#fff0f3',
            }}
          >
            Scroll down to break the wax seal, watch the giant envelope unfold, and pull out the
            letter paper to write your own anonymous message.
          </p>

          <button className="btn-pixel-white pixel-bob" onClick={scrollToEnvelope}>
            <ArrowDown size={16} /> SCROLL TO OPEN ENVELOPE
          </button>
        </div>

        {/* 3-Step Compact Animated Pixel Info Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.9rem',
            textAlign: 'left',
          }}
        >
          {[
            {
              step: '01 • UNSEAL',
              title: 'SCROLL TO OPEN',
              desc: 'The seal pops, the flap flips 180°, and the letter rises as you scroll.',
            },
            {
              step: '02 • DISPATCH',
              title: 'LOAD THE TRUCK',
              desc: 'Put your letter in the Love Post Truck & play the delivery game.',
            },
            {
              step: '03 • RECEIVE',
              title: 'ONE REPLY ONLY',
              desc: 'Receive a random stranger’s letter and send one heartfelt reply.',
            },
          ].map((card) => (
            <div key={card.step} className="pixel-box pixel-card-hover" style={{ padding: '0.9rem 1.05rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-pixel-title)',
                  fontSize: '0.58rem',
                  color: 'var(--red-love)',
                  marginBottom: '0.3rem',
                }}
              >
                {card.step}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-pixel-title)',
                  fontSize: '0.78rem',
                  marginBottom: '0.3rem',
                  color: 'var(--ink)',
                }}
              >
                {card.title}
              </div>
              <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.22rem', lineHeight: 1.2 }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          SECTION 2: GIANT FULL-WIDTH SCROLL-OPENING ENVELOPE
          ========================================================= */}
      <section ref={envelopeRef} className="giant-envelope-section" style={{ position: 'relative', zIndex: 2 }}>
        <div className="giant-envelope-shell">
          {/* Envelope Top Control & Scroll Meter */}
          <div className="envelope-header-bar">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <MailOpen size={22} className={isOpen ? 'pixel-bob' : ''} />
                <span style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.75rem' }}>
                  {isOpen
                    ? `ENVELOPE UNSEALED (${openPct}%) — WRITE INSIDE!`
                    : `SEALED ENVELOPE (${openPct}%) — SCROLL DOWN TO OPEN`}
                </span>
              </div>

              <button
                type="button"
                className="btn-pixel-white"
                style={{ padding: '0.45rem 0.9rem', fontSize: '0.62rem' }}
                onClick={() => setForceOpen((v) => !v)}
              >
                {isOpen ? '▲ CLOSE FLAP' : '▼ OPEN NOW'}
              </button>
            </div>

            <div
              style={{
                width: '100%',
                height: '10px',
                background: '#4d0414',
                border: '2px solid #ffffff',
              }}
            >
              <div
                style={{
                  width: `${openPct}%`,
                  height: '100%',
                  background: '#ffffff',
                  transition: 'width 0.08s linear',
                }}
              />
            </div>
          </div>

          {/* Airmail Striped Envelope Stage */}
          <div className="envelope-stage-area">
            {/* Pixel Sparkles popping out as envelope opens */}
            {isOpen && (
              <>
                <span className="envelope-sparkle" style={{ left: '12%', top: '38px', color: '#ffffff' }}>
                  ✦
                </span>
                <span
                  className="envelope-sparkle"
                  style={{ right: '14%', top: '44px', color: '#ffffff', animationDelay: '0.4s' }}
                >
                  ♥
                </span>
                <span
                  className="envelope-sparkle"
                  style={{ left: '50%', top: '20px', color: '#ffd6de', animationDelay: '0.75s' }}
                >
                  ★
                </span>
              </>
            )}

            {/* 3D Top Triangular Flap that flips open 180deg upward without clipping */}
            <div
              className="envelope-flap-3d"
              style={{
                transform: `perspective(1200px) rotateX(${flapOpen * 170}deg)`,
              }}
            >
              <svg
                width="100%"
                height="96"
                viewBox="0 0 1200 96"
                preserveAspectRatio="none"
                style={{ display: 'block', filter: 'drop-shadow(0 6px 0 #4d0414)' }}
              >
                <polygon
                  points="0,0 1200,0 600,92"
                  fill={flapOpen > 0.5 ? '#8f0b22' : '#e61e3c'}
                  stroke="#4d0414"
                  strokeWidth="6"
                />
              </svg>

              {/* Wax Heart Seal — pops & vanishes as flap opens */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: '6px',
                  transform: `translateX(-50%) scale(${1.2 - flapOpen * 0.8})`,
                  opacity: Math.max(0, 1 - flapOpen * 1.4),
                  background: '#ffffff',
                  border: '4px solid #4d0414',
                  padding: '0.45rem 0.85rem',
                  color: '#e61e3c',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontFamily: 'var(--font-pixel-title)',
                  fontSize: '0.65rem',
                  boxShadow: '4px 4px 0 #4d0414',
                }}
              >
                <Heart size={15} fill="#e61e3c" /> LOVE SEAL
              </div>
            </div>

            {/* Letter Paper Rising Up Out of the Giant Envelope */}
            <div
              className="envelope-letter-interior"
              style={{
                opacity: 0.25 + letterRise * 0.75,
                transform: `translateY(${(1 - letterRise) * 68}px) scale(${0.95 + letterRise * 0.05})`,
              }}
            >
              {/* Stamp Selector */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '1.25rem',
                  paddingBottom: '1rem',
                  borderBottom: '4px solid #ffd6de',
                }}
              >
                <div style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.75rem', color: 'var(--red-love)' }}>
                  ♥ YOUR LETTER TO A STRANGER ♥
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {STAMP_STYLES.map((st) => {
                    const active = stampId === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setStampId(st.id)}
                        className={active ? 'pixel-pulse' : ''}
                        style={{
                          padding: '0.45rem 0.85rem',
                          border: '3px solid var(--pixel-border)',
                          background: active ? 'var(--red-love)' : '#fff0f3',
                          color: active ? '#ffffff' : 'var(--ink)',
                          fontFamily: 'var(--font-pixel-ui)',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                        }}
                      >
                        {active ? '★ ' : ''}{st.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Prompt Starters */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {LETTER_PROMPTS.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setBody((prev) => (prev ? `${prev}\n${p}` : p))}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.35rem 0.7rem',
                      border: '2px solid var(--pixel-border)',
                      background: '#ffd6de',
                      color: 'var(--ink)',
                      fontFamily: 'var(--font-pixel-body)',
                      fontSize: '1.15rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Sparkles size={13} /> {p.slice(0, 34)}...
                  </button>
                ))}
              </div>

              {/* Ink Color & Pixel Stickers Bar */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-pixel-ui)', fontSize: '0.72rem', color: 'var(--red-dark)' }}>
                    INK:
                  </span>
                  {INK_COLORS.map((ink) => {
                    const active = inkColor === ink.hex;
                    return (
                      <button
                        key={ink.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          setInkColor(ink.hex);
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.3rem 0.65rem',
                          border: active ? '3px solid var(--pixel-border)' : '2px solid #ccc',
                          background: active ? '#ffe4ea' : '#ffffff',
                          fontFamily: 'var(--font-pixel-ui)',
                          fontSize: '0.7rem',
                          cursor: 'pointer',
                        }}
                      >
                        <span style={{ width: '10px', height: '10px', background: ink.hex, display: 'inline-block' }} />
                        {ink.label}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-pixel-ui)', fontSize: '0.72rem', color: 'var(--red-dark)' }}>
                    STICKERS:
                  </span>
                  {PIXEL_STICKERS.map((st) => {
                    const added = stickers.includes(st);
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          playClick();
                          setStickers((prev) =>
                            prev.includes(st) ? prev.filter((x) => x !== st) : [...prev, st]
                          );
                        }}
                        style={{
                          padding: '0.28rem 0.55rem',
                          border: '2px solid var(--pixel-border)',
                          background: added ? 'var(--red-love)' : '#fff9fa',
                          color: added ? '#ffffff' : 'var(--ink)',
                          fontFamily: 'var(--font-pixel-ui)',
                          fontSize: '0.68rem',
                          cursor: 'pointer',
                        }}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Salutation */}
              <input
                type="text"
                value={salutation}
                onChange={(e) => setSalutation(e.target.value)}
                placeholder="TO WHOEVER FINDS THIS,"
                style={{
                  width: '100%',
                  border: '4px solid var(--pixel-border)',
                  background: '#fff9fa',
                  padding: '0.65rem 1rem',
                  fontFamily: 'var(--font-pixel-title)',
                  fontSize: '0.85rem',
                  color: inkColor,
                  outline: 'none',
                  marginBottom: '1rem',
                }}
              />

              {/* Main Pixel Letter Body */}
              <textarea
                className="pixel-letter-textarea"
                style={{ color: inkColor }}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your message to a random stranger here..."
              />

              {stickers.length > 0 && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                  {stickers.map((st) => (
                    <span
                      key={st}
                      className="pixel-pulse"
                      style={{
                        background: '#ffe4ea',
                        border: '3px solid var(--pixel-border)',
                        padding: '0.25rem 0.6rem',
                        fontFamily: 'var(--font-pixel-title)',
                        fontSize: '0.58rem',
                        color: 'var(--red-love)',
                      }}
                    >
                      {st}
                    </span>
                  ))}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '0.4rem',
                  fontFamily: 'var(--font-pixel-ui)',
                  fontSize: '0.78rem',
                  color: 'var(--red-dark)',
                }}
              >
                <span>
                  {body.trim().length < 15
                    ? `Write ${15 - body.trim().length} more chars to unlock truck`
                    : '✔ Letter ready for the Love Post Truck'}
                </span>
                <span>{body.length} chars</span>
              </div>

              {/* Mouse Signature + Live Stamp Preview */}
              <div style={{ position: 'relative' }}>
                <SignaturePad
                  signatureData={signatureData}
                  onChange={setSignatureData}
                  inkColor={inkColor}
                />
                {signatureData && (
                  <div
                    className="pixel-pulse"
                    style={{
                      position: 'absolute',
                      right: '14px',
                      bottom: '14px',
                      background: activeStamp.color,
                      color: activeStamp.accent,
                      border: '3px solid #4d0414',
                      padding: '0.35rem 0.65rem',
                      fontFamily: 'var(--font-pixel-title)',
                      fontSize: '0.55rem',
                      pointerEvents: 'none',
                    }}
                  >
                    ♥ SEALED
                  </div>
                )}
              </div>

              {/* Send Options */}
              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.5rem',
                  borderTop: '4px dashed var(--red-love)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.78rem', color: 'var(--red-love)' }}>
                    READY TO SEND YOUR LETTER?
                  </div>
                  <div style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.3rem' }}>
                    Load it into the Love Post Truck & drive it to destiny, or quick-dispatch!
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                  <button
                    className="btn-pixel"
                    disabled={!canSend}
                    onClick={onSendWithTruckGame}
                  >
                    <Truck size={17} /> PUT IN TRUCK & PLAY GAME
                  </button>
                  <button
                    className="btn-pixel-white"
                    disabled={!canSend}
                    onClick={onQuickSend}
                  >
                    <Send size={16} /> QUICK SEND
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Envelope Bottom Lip */}
          <div className="envelope-pocket-front">
            ♥ AIR MAIL • LOVE POST EXPRESS • HANDLE WITH CARE ♥
          </div>
        </div>
      </section>
    </div>
  );
}
