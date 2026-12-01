export const STAMP_STYLES = [
  {
    id: 'pixel-heart',
    name: 'Love Red Heart',
    color: '#e61e3c',
    accent: '#ffffff',
  },
  {
    id: 'pixel-rose',
    name: 'Pixel Rose',
    color: '#c9122f',
    accent: '#ffd6de',
  },
  {
    id: 'pixel-dove',
    name: 'White Pigeon',
    color: '#ffffff',
    accent: '#e61e3c',
  },
];

export const LETTER_PROMPTS = [
  'To the stranger reading this on a random night...',
  'If our red strings tangled in a pixel sky...',
  'Here is something I never told anyone out loud...',
  'I hope whoever finds this smiles today because...',
];

export const STRANGER_LETTERS = [
  {
    id: 'stranger-1',
    city: 'Udaipur',
    stampId: 'pixel-heart',
    salutation: 'TO WHOEVER FINDS THIS,',
    body: `Tonight the sky looks like a 16-bit sunset and someone down the street is playing an old song on a radio. I don't know your name, or how your week has been, but I hope this letter finds you right when you needed a reminder that someone out there is wishing you joy.`,
    signOff: 'Under the same pixels,',
    signatureName: 'Meher',
  },
  {
    id: 'stranger-2',
    city: 'Jaipur',
    stampId: 'pixel-rose',
    salutation: 'DEAR STRANGER,',
    body: `Every day we walk past hundreds of people whose names we will never know. Today I put my thoughts inside this giant red envelope and loaded it onto the Love Post Truck just to tell you: take care of your heart, drink some water, and never stop believing in small coincidences.`,
    signOff: 'With bright hope,',
    signatureName: 'Aarav',
  },
  {
    id: 'stranger-3',
    city: 'Mumbai',
    stampId: 'pixel-dove',
    salutation: 'HELLO, UNKNOWN FRIEND,',
    body: `They say an invisible red thread connects people who are meant to cross paths. Even if we only ever meet through these pixelated lines, thank you for opening my letter. Whatever you are stressing about tonight—it is going to turn out okay.`,
    signOff: 'Across the red thread,',
    signatureName: 'Tara',
  },
  {
    id: 'stranger-4',
    city: 'Delhi',
    stampId: 'pixel-heart',
    salutation: 'TO A KINDRED SOUL,',
    body: `I wrote this while listening to the rain tap against my window. Sometimes a stranger's kindness is the brightest thing in a whole month. So here is a little pocket of warmth from my corner of the world to yours.`,
    signOff: 'Warmly,',
    signatureName: 'Kabir',
  },
  {
    id: 'stranger-5',
    city: 'Kolkata',
    stampId: 'pixel-rose',
    salutation: 'TO THE ONE WHO OPENED THIS,',
    body: `I love the idea of sending a message into the universe without knowing whose screen it will land on. I hope your favorite song plays next, and that tomorrow brings you at least one unexpected reason to laugh.`,
    signOff: 'Sincerely,',
    signatureName: 'Ira',
  },
];

export function matchStrangerLetter(excludeIds = []) {
  const pool = STRANGER_LETTERS.filter((l) => !excludeIds.includes(l.id));
  const candidates = pool.length > 0 ? pool : STRANGER_LETTERS;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
