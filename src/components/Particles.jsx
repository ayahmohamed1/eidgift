

const EMOJIS = ["🌸","🌷","💮","🌺","✨","💫"];

/* seeded pseudo-random — no Math.random in render */
const seededRng = (seed) => ((Math.sin(seed * 9301 + 49297) * 233280) % 1 + 1) % 1;

const PARTICLE_DATA = Array.from({ length: 12 }, (_, i) => ({
  id:    i,
  emoji: EMOJIS[Math.floor(seededRng(i * 1.1) * EMOJIS.length)],
  left:  seededRng(i * 1.3) * 100,
  top:   seededRng(i * 1.7) * 100,
  size:  seededRng(i * 2.1) * 16 + 10,
  dur:   seededRng(i * 2.5) * 8 + 6,
  delay: seededRng(i * 3.1) * 5,
}));

export default function Particles() {
  return (
    <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", overflow:"hidden" }}>
      {PARTICLE_DATA.map(p => (
        <span key={p.id} style={{
          position:"absolute",
          fontSize: p.size,
          left: p.left + "%",
          top:  p.top  + "%",
          opacity: 0.13,
          animation: `twinkle ${p.dur}s ease-in-out ${p.delay}s infinite alternate`,
        }}>{p.emoji}</span>
      ))}
    </div>
  );
}
