import React, { useEffect, useState } from 'react';
import { Archive, Heart, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import OpeningFlock from './components/OpeningFlock';
import RosePetalsLoader from './components/RosePetalsLoader';
import LandingAndEnvelope from './components/LandingAndEnvelope';
import TruckDeliveryGame from './components/TruckDeliveryGame';
import ArrowHoops3DGame from './components/ArrowHoops3DGame';
import ReceivedLetter from './components/ReceivedLetter';
import KeepsakesModal from './components/KeepsakesModal';
import { matchStrangerLetter } from './data/strangerLetters';
import { playClick, setMuted as setAudioMuted } from './utils/soundFx';

const STORAGE_KEY = 'to-whoever-finds-this-keepsakes';

export default function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [stage, setStage] = useState('landing'); // 'landing' | 'truck' | 'arrow3d' | 'receive'
  const [loadingMsg, setLoadingMsg] = useState('');
  const [muted, setMuted] = useState(false);
  const [showKeepsakes, setShowKeepsakes] = useState(false);

  // Letter state
  const [salutation, setSalutation] = useState('TO WHOEVER FINDS THIS,');
  const [body, setBody] = useState('');
  const [stampId, setStampId] = useState('pixel-heart');
  const [inkColor, setInkColor] = useState('#e61e3c');
  const [stickers, setStickers] = useState([]);
  const [signatureData, setSignatureData] = useState('');

  // Matched stranger letter & Keepsakes
  const [matchedLetter, setMatchedLetter] = useState(null);
  const [seenIds, setSeenIds] = useState([]);
  const [keepsakes, setKeepsakes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(keepsakes));
    } catch {
      // Ignore storage quota errors
    }
  }, [keepsakes]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setAudioMuted(next);
    if (!next) playClick();
  };

  const transitionWithPetals = (nextStage, message, duration = 1350) => {
    setLoadingMsg(message);
    setTimeout(() => {
      setStage(nextStage);
      setLoadingMsg('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, duration);
  };

  const saveSentLetterToKeepsakes = () => {
    const today = new Date().toLocaleDateString();
    setKeepsakes((prev) => [
      {
        id: `sent-${Date.now()}`,
        type: 'sent',
        body: body.trim(),
        date: today,
      },
      ...prev,
    ]);
  };

  const handleDeliverComplete = () => {
    const match = matchStrangerLetter(seenIds);
    setMatchedLetter(match);
    setSeenIds((prev) => [...prev, match.id]);
    const today = new Date().toLocaleDateString();
    setKeepsakes((prev) => [
      {
        id: `recv-${Date.now()}`,
        letterId: match.id,
        type: 'received',
        city: match.city,
        body: match.body,
        date: today,
        reply: '',
      },
      ...prev,
    ]);
    transitionWithPetals('arrow3d', 'CUPID IS LAUNCHING A 3D ARROW WITH YOUR LETTER!', 1400);
  };

  const handleReplySent = (letterId, replyText) => {
    setKeepsakes((prev) =>
      prev.map((k) =>
        k.type === 'received' && k.letterId === letterId && !k.reply
          ? { ...k, reply: replyText }
          : k
      )
    );
  };

  const handleWriteAnother = () => {
    playClick();
    setSalutation('TO WHOEVER FINDS THIS,');
    setBody('');
    setStickers([]);
    setSignatureData('');
    setMatchedLetter(null);
    transitionWithPetals('landing', 'PREPARING A FRESH GIANT ENVELOPE...', 1150);
  };

  return (
    <>
      {showOpening && (
        <OpeningFlock
          onEnter={() => {
            playClick();
            setShowOpening(false);
            transitionWithPetals('landing', 'SCATTERING PIXEL ROSE PETALS...', 1200);
          }}
        />
      )}

      {loadingMsg && <RosePetalsLoader message={loadingMsg} />}

      {showKeepsakes && (
        <KeepsakesModal
          keepsakes={keepsakes}
          onClose={() => setShowKeepsakes(false)}
          onClear={() => setKeepsakes([])}
        />
      )}

      <header className="pixel-header">
        <div
          onClick={() => {
            playClick();
            setShowOpening(true);
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
        >
          <Heart size={20} fill="#ffffff" color="#ffffff" />
          <span style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.78rem' }}>
            TO WHOEVER FINDS THIS
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            className="btn-pixel-white"
            style={{ padding: '0.45rem 0.75rem', fontSize: '0.58rem' }}
            onClick={() => {
              playClick();
              setShowKeepsakes(true);
            }}
          >
            <Archive size={13} /> KEEPSAKES ({keepsakes.length})
          </button>

          <button
            className="btn-pixel-white"
            style={{ padding: '0.45rem 0.7rem', fontSize: '0.58rem' }}
            onClick={toggleMute}
            title={muted ? 'Unmute 8-bit SFX' : 'Mute 8-bit SFX'}
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          <button
            className="btn-pixel-white"
            style={{ padding: '0.45rem 0.75rem', fontSize: '0.58rem' }}
            onClick={() => {
              playClick();
              setShowOpening(true);
            }}
          >
            <RotateCcw size={13} /> REPLAY
          </button>
        </div>
      </header>

      <main>
        {stage === 'landing' && (
          <LandingAndEnvelope
            salutation={salutation}
            setSalutation={setSalutation}
            body={body}
            setBody={setBody}
            stampId={stampId}
            setStampId={setStampId}
            inkColor={inkColor}
            setInkColor={setInkColor}
            stickers={stickers}
            setStickers={setStickers}
            signatureData={signatureData}
            setSignatureData={setSignatureData}
            onSendWithTruckGame={() => {
              playClick();
              saveSentLetterToKeepsakes();
              transitionWithPetals('truck', 'LOADING YOUR LETTER INTO THE LOVE POST TRUCK...', 1300);
            }}
            onQuickSend={() => {
              playClick();
              saveSentLetterToKeepsakes();
              handleDeliverComplete();
            }}
          />
        )}

        {stage === 'truck' && <TruckDeliveryGame onDelivered={handleDeliverComplete} />}

        {stage === 'arrow3d' && (
          <ArrowHoops3DGame
            onComplete={() =>
              transitionWithPetals('receive', 'UNSEALING YOUR STRANGER’S LETTER...', 1250)
            }
          />
        )}

        {stage === 'receive' && matchedLetter && (
          <ReceivedLetter
            letter={matchedLetter}
            onReplySent={handleReplySent}
            onWriteAnother={handleWriteAnother}
          />
        )}
      </main>
    </>
  );
}
