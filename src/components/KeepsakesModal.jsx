import React from 'react';
import { Trash2, X } from 'lucide-react';

export default function KeepsakesModal({ keepsakes, onClose, onClear }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        background: 'rgba(43, 2, 9, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        className="pixel-box"
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: '84vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            background: 'var(--red-love)',
            color: 'var(--white)',
            padding: '1rem 1.25rem',
            borderBottom: '4px solid var(--pixel-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.78rem' }}>
            ♥ YOUR KEEPSAKES ({keepsakes.length})
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {keepsakes.length > 0 && (
              <button
                type="button"
                className="btn-pixel-white"
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.55rem' }}
                onClick={onClear}
              >
                <Trash2 size={12} /> CLEAR
              </button>
            )}
            <button
              type="button"
              className="btn-pixel-white"
              style={{ padding: '0.35rem 0.65rem', fontSize: '0.55rem' }}
              onClick={onClose}
            >
              <X size={13} /> CLOSE
            </button>
          </div>
        </div>

        {/* List */}
        <div style={{ padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {keepsakes.length === 0 ? (
            <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.45rem', textAlign: 'center', padding: '2rem 0' }}>
              No letters saved yet! Send a letter and receive a stranger’s reply to build your collection.
            </p>
          ) : (
            keepsakes.map((item) => (
              <div
                key={item.id}
                style={{
                  border: '3px solid var(--pixel-border)',
                  background: item.type === 'sent' ? '#fff0f3' : '#ffffff',
                  padding: '1rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-pixel-title)',
                    fontSize: '0.58rem',
                    color: 'var(--red-love)',
                    marginBottom: '0.45rem',
                  }}
                >
                  <span>{item.type === 'sent' ? '✈ LETTER YOU SENT' : `✉ RECEIVED FROM ${item.city}`}</span>
                  <span>{item.date}</span>
                </div>
                <p style={{ fontFamily: 'var(--font-pixel-body)', fontSize: '1.45rem', lineHeight: 1.3 }}>
                  {item.body}
                </p>
                {item.reply && (
                  <div
                    style={{
                      marginTop: '0.6rem',
                      paddingTop: '0.5rem',
                      borderTop: '2px dashed var(--red-love)',
                      fontFamily: 'var(--font-pixel-body)',
                      fontSize: '1.3rem',
                      color: 'var(--red-dark)',
                    }}
                  >
                    <strong>Your 1 Reply:</strong> “{item.reply}”
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
