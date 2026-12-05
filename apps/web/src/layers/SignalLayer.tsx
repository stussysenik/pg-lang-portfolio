import { useState } from 'react';

const notes = [
  'Keep the surface quiet.',
  'Let the work carry the weight.',
  'Design for reading, not noise.',
  'Make the system easy to change.'
];

export default function SignalLayer() {
  const [index, setIndex] = useState(0);
  const note = notes[index % notes.length];

  return (
    <div className="signal-layer" aria-label="Studio note">
      <p className="mono muted">Signal</p>
      <p className="signal-note" aria-live="polite">{note}</p>
      <button className="mono signal-btn" onClick={() => setIndex((v) => v + 1)} type="button">
        Next note
      </button>
      <style>{`
        .signal-layer { padding: 0 0 24px; margin-bottom: 24px; border-bottom: 1px solid var(--line); max-width: 32rem; }
        .signal-note { margin: 10px 0 14px; font-size: 1.125rem; line-height: 1.6; letter-spacing: -0.01em; }
        .signal-btn { color: var(--muted); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; text-decoration-color: #b8b5af; transition: color 180ms ease, text-decoration-color 180ms ease; min-height: 44px; }
        .signal-btn:hover { color: var(--fg); text-decoration-color: var(--fg); }
        .signal-btn:focus-visible { outline: 1px solid var(--fg); outline-offset: 3px; }
      `}</style>
    </div>
  );
}
