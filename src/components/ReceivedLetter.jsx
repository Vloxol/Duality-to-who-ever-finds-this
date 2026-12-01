import React, { useState } from 'react';
import { CheckCircle2, Lock, MailOpen, RotateCcw, Send } from 'lucide-react';
import { STAMP_STYLES } from '../data/strangerLetters';

export default function ReceivedLetter({ letter, onWriteAnother }) {
  const [opened, setOpened] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);
  const [sentReplyContent, setSentReplyContent] = useState('');

  const stamp = STAMP_STYLES.find((s) => s.id === letter.stampId) || STAMP_STYLES[0];

  const handleSendReply = (e) => {
    e.preventDefault();
    if (replySent || replyText.trim().length < 5) return;
    setSentReplyContent(replyText.trim());
    setReplySent(true);
  };

  return (
    <div style={{ maxWidth: '880px', margin: '0 auto', padding: '2.5rem 1.25rem 4rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
        <div
          style={{
            fontFamily: 'var(--font-pixel-title)',
            fontSize: '0.68rem',
            color: 'var(--red-love)',
            marginBottom: '0.5rem',
          }}
        >
          ★ INCOMING MAIL • FROM {letter.city.toUpperCase()} ★
        </div>
        <h2 style={{ fontFamily: 'var(--font-pixel-title)', fontSize: 'clamp(1.1rem, 2.8vw, 1.55rem)' }}>
          {opened ? `LETTER FROM A STRANGER` : 'YOU HAVE A NEW PIXEL LETTER!'}
        </h2>
      </div>

      {!opened ? (
        <div
          className="pixel-box-red"
          onClick={() => setOpened(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setOpened(true)}
          style={{
            maxWidth: '540px',
            margin: '0 auto',
            padding: '3rem 1.5rem',
            textAlign: 'center',
            cursor: 'pointer',
          }}
        >
          <MailOpen size={52} style={{ marginBottom: '1rem' }} />
          <div style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
            TAP TO OPEN ENVELOPE
          </div>
          <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.4rem', color: '#ffd6de' }}>
            Postmarked {letter.city} • Stamp: {stamp.name}
          </p>
        </div>
      ) : (
        <>
          <div className="pixel-box" style={{ padding: '2rem clamp(1rem, 3vw, 2.5rem)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderBottom: '4px solid #ffd6de',
                paddingBottom: '0.75rem',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-pixel-ui)',
                fontSize: '0.8rem',
                color: 'var(--red-love)',
              }}
            >
              <span>FROM: {letter.city}</span>
              <span>STAMP: {stamp.name}</span>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-pixel-title)',
                fontSize: '0.95rem',
                color: 'var(--red-love)',
                marginBottom: '1rem',
              }}
            >
              {letter.salutation}
            </h3>

            <p
              style={{
                fontFamily: 'var(--font-pixel-body)',
                fontSize: '1.75rem',
                lineHeight: 1.45,
                color: 'var(--ink)',
                whiteSpace: 'pre-line',
                marginBottom: '1.75rem',
              }}
            >
              {letter.body}
            </p>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-pixel-ui)', fontSize: '0.85rem', color: 'var(--red-dark)' }}>
                {letter.signOff}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-pixel-title)',
                  fontSize: '1.15rem',
                  color: 'var(--red-love)',
                  marginTop: '0.4rem',
                }}
              >
                — {letter.signatureName}
              </div>
            </div>
          </div>

          {/* Strictly One Reply (PS 02 Must-Have) */}
          <div className="pixel-box-red" style={{ marginTop: '2rem', padding: '1.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1rem',
              }}
            >
              <span style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.82rem' }}>
                YOUR ONE REPLY
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem' }}>
                {replySent ? <CheckCircle2 size={15} /> : <Lock size={14} />}
                {replySent ? 'SENT • LOCKED' : 'LIMIT: 1 REPLY'}
              </span>
            </div>

            {!replySent ? (
              <form onSubmit={handleSendReply}>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Write your single reply to ${letter.signatureName}...`}
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.85rem',
                    border: '4px solid var(--pixel-border)',
                    background: '#ffffff',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-pixel-body)',
                    fontSize: '1.55rem',
                    outline: 'none',
                    marginBottom: '1rem',
                  }}
                />
                <button
                  type="submit"
                  className="btn-pixel-white"
                  disabled={replyText.trim().length < 5}
                >
                  <Send size={15} /> SEND ONE REPLY
                </button>
              </form>
            ) : (
              <div
                style={{
                  background: '#ffffff',
                  color: 'var(--ink)',
                  border: '4px solid var(--pixel-border)',
                  padding: '1rem',
                }}
              >
                <div style={{ fontFamily: 'var(--font-pixel-ui)', fontSize: '0.75rem', color: 'var(--red-love)' }}>
                  DELIVERED TO {letter.city.toUpperCase()}:
                </div>
                <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.55rem', marginTop: '0.35rem' }}>
                  “{sentReplyContent}”
                </p>
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button className="btn-pixel" onClick={onWriteAnother}>
              <RotateCcw size={16} /> WRITE ANOTHER LETTER
            </button>
          </div>
        </>
      )}
    </div>
  );
}
