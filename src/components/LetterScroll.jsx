import React from 'react';
import { ArrowLeft, Feather, Sparkles } from 'lucide-react';
import { LETTER_PROMPTS, SEAL_STYLES } from '../data/strangerLetters';
import SignaturePad from './SignaturePad';

export default function LetterScroll({
  salutation,
  setSalutation,
  body,
  setBody,
  sealId,
  setSealId,
  signatureData,
  setSignatureData,
  onBack,
  onSummonPigeon,
}) {
  const canSend = body.trim().length >= 20 && Boolean(signatureData);

  return (
    <div className="stage-container">
      <div className="stage-eyebrow">Chapter III • The Royal Scroll</div>
      <h2 className="stage-heading">Inscribe Your Letter</h2>
      <p className="stage-subtitle">
        Pour your heart onto parchment in ink, choose your royal seal, and sign at the bottom.
      </p>

      {/* Seal / Envelope Style Picker (Bonus feature) */}
      <div
        style={{
          display: 'flex',
          gap: '0.85rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '1.75rem',
        }}
      >
        {SEAL_STYLES.map((seal) => {
          const active = sealId === seal.id;
          return (
            <button
              key={seal.id}
              type="button"
              onClick={() => setSealId(seal.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.6rem 1.1rem',
                borderRadius: '999px',
                border: `1.5px solid ${active ? '#F3E5AB' : 'rgba(212,175,55,0.4)'}`,
                background: active ? 'rgba(255, 253, 249, 0.16)' : 'rgba(43, 2, 9, 0.55)',
                color: 'var(--ivory)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: seal.waxColor,
                  border: `2px solid ${seal.accent}`,
                  display: 'inline-block',
                }}
              />
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.98rem' }}>
                {seal.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Poetic Starter Chips */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.55rem',
          justifyContent: 'center',
          maxWidth: '740px',
          marginBottom: '1.75rem',
        }}
      >
        {LETTER_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setBody((prev) => (prev ? `${prev}\n${prompt}` : prompt))}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.9rem',
              borderRadius: '999px',
              border: '1px solid rgba(255,253,249,0.28)',
              background: 'rgba(255,255,255,0.08)',
              color: 'var(--gold-light)',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '0.92rem',
              cursor: 'pointer',
            }}
          >
            <Sparkles size={12} /> {prompt.slice(0, 38)}...
          </button>
        ))}
      </div>

      {/* The Royal Scroll */}
      <div className="scroll-wrapper">
        <div className="scroll-rod" />
        <div className="scroll-parchment">
          {/* Ornate Header inside Scroll */}
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.82rem',
                letterSpacing: '0.25em',
                color: '#8B0D24',
                textTransform: 'uppercase',
              }}
            >
              ❖ Khat-e-Mohabbat ❖
            </div>
          </div>

          <input
            type="text"
            value={salutation}
            onChange={(e) => setSalutation(e.target.value)}
            placeholder="To Whoever Finds This,"
            style={{
              width: '100%',
              border: 'none',
              borderBottom: '1px solid rgba(128, 0, 32, 0.25)',
              background: 'transparent',
              outline: 'none',
              fontFamily: 'var(--font-hand)',
              fontSize: '1.85rem',
              fontWeight: 700,
              color: '#5B0A18',
              paddingBottom: '0.35rem',
              marginBottom: '0.75rem',
            }}
          />

          <textarea
            className="scroll-textarea"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write what you have never told anyone... a secret hope, a quiet memory, or a blessing for a stranger's heart."
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.8rem',
              color: 'rgba(91, 10, 24, 0.65)',
              marginTop: '0.4rem',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
            }}
          >
            <span>
              {body.trim().length < 20
                ? `Write at least ${20 - body.trim().length} more characters`
                : 'Ready to be sealed'}
            </span>
            <span>{body.length} characters</span>
          </div>

          <SignaturePad signatureData={signatureData} onChange={setSignatureData} />
        </div>
        <div className="scroll-rod" />
      </div>

      {/* Actions */}
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          marginTop: '2.25rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <button className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
        <button className="btn-ivory" disabled={!canSend} onClick={onSummonPigeon}>
          <Feather size={18} />
          {canSend ? 'Summon Messenger Pigeon' : 'Write & Sign to Send'}
        </button>
      </div>
    </div>
  );
}
