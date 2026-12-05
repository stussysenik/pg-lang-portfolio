import { useMemo, useState } from 'react';

const notes = [
  'keep the surface quiet',
  'let the work carry the weight',
  'design for reading, not noise',
  'make the system easy to change'
];

export default function SignalLayer() {
  const [index, setIndex] = useState(0);
  const note = useMemo(() => notes[index % notes.length], [index]);

  return (
    <div className="signal-layer">
      <p className="mono muted">Signal</p>
      <p className="signal-note">{note}</p>
      <button className="mono signal-btn" onClick={() => setIndex((v) => v + 1)} type="button">
        Next
      </button>
      <style>{`
        .signal-layer { padding: 18px 0 0; max-width: 420px; }
        .signal-note { margin: 10px 0 16px; font-size: 1.1rem; line-height: 1.5; }
        .signal-btn { color: #666; text-decoration: underline; text-underline-offset: 4px; }
        .signal-btn:hover { color: #111; }
      `}</style>
    </div>
  );
}
