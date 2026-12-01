import React, { useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import OpeningFlock from './components/OpeningFlock';
import RosePetalsLoader from './components/RosePetalsLoader';
import LandingAndEnvelope from './components/LandingAndEnvelope';
import TruckDeliveryGame from './components/TruckDeliveryGame';
import ArrowHoops3DGame from './components/ArrowHoops3DGame';
import ReceivedLetter from './components/ReceivedLetter';
import { matchStrangerLetter } from './data/strangerLetters';

export default function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [stage, setStage] = useState('landing'); // 'landing' | 'truck' | 'arrow3d' | 'receive'
  const [loadingMsg, setLoadingMsg] = useState('');

  // Letter state
  const [salutation, setSalutation] = useState('TO WHOEVER FINDS THIS,');
  const [body, setBody] = useState('');
  const [stampId, setStampId] = useState('pixel-heart');
  const [signatureData, setSignatureData] = useState('');

  // Matched stranger letter
  const [matchedLetter, setMatchedLetter] = useState(null);
  const [seenIds, setSeenIds] = useState([]);

  const transitionWithPetals = (nextStage, message, duration = 1350) => {
    setLoadingMsg(message);
    setTimeout(() => {
      setStage(nextStage);
      setLoadingMsg('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, duration);
  };

  const handleDeliverComplete = () => {
    const match = matchStrangerLetter(seenIds);
    setMatchedLetter(match);
    setSeenIds((prev) => [...prev, match.id]);
    transitionWithPetals('arrow3d', 'CUPID IS LAUNCHING A 3D ARROW WITH YOUR LETTER!', 1400);
  };

  const handleWriteAnother = () => {
    setSalutation('TO WHOEVER FINDS THIS,');
    setBody('');
    setSignatureData('');
    setMatchedLetter(null);
    transitionWithPetals('landing', 'PREPARING A FRESH GIANT ENVELOPE...', 1150);
  };

  return (
    <>
      {showOpening && (
        <OpeningFlock
          onEnter={() => {
            setShowOpening(false);
            transitionWithPetals('landing', 'SCATTERING PIXEL ROSE PETALS...', 1200);
          }}
        />
      )}

      {loadingMsg && <RosePetalsLoader message={loadingMsg} />}

      <header className="pixel-header">
        <div
          onClick={() => setShowOpening(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer' }}
        >
          <Heart size={20} fill="#ffffff" color="#ffffff" />
          <span style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.78rem' }}>
            TO WHOEVER FINDS THIS
          </span>
        </div>

        <button
          className="btn-pixel-white"
          style={{ padding: '0.45rem 0.85rem', fontSize: '0.6rem' }}
          onClick={() => setShowOpening(true)}
        >
          <RotateCcw size={13} /> REPLAY PIGEONS
        </button>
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
            signatureData={signatureData}
            setSignatureData={setSignatureData}
            onSendWithTruckGame={() =>
              transitionWithPetals('truck', 'LOADING YOUR LETTER INTO THE LOVE POST TRUCK...', 1300)
            }
            onQuickSend={handleDeliverComplete}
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
          <ReceivedLetter letter={matchedLetter} onWriteAnother={handleWriteAnother} />
        )}
      </main>
    </>
  );
}
