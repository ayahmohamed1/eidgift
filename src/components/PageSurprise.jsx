import { useState, useEffect } from "react";

// تأثيرات القلوب والنجوم اللي في الخلفية
const SPARKLE_EMOJIS = ["✨", "💸", "⭐", "🌟", "💵", "💖"];
const seededRng = (seed) => ((Math.sin(seed * 9301 + 49297) * 233280) % 1 + 1) % 1;

const SPARKLES_DATA = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  emoji: SPARKLE_EMOJIS[Math.floor(seededRng(i * 1.1) * SPARKLE_EMOJIS.length)],
  left: seededRng(i * 1.3) * 100,
  top: seededRng(i * 1.7) * 100,
  size: seededRng(i * 2.1) * 16 + 12,
  dur: seededRng(i * 2.5) * 3 + 2,
  delay: seededRng(i * 3.1) * 4,
}));

function Sparkles() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {SPARKLES_DATA.map(s => (
        <span key={s.id} style={{
          position: "absolute", fontSize: s.size,
          left: s.left + "%", top: s.top + "%",
          animation: `sparklePop ${s.dur}s ease-in-out ${s.delay}s infinite`,
          opacity: 0.6
        }}>{s.emoji}</span>
      ))}
    </div>
  );
}

// أنيميشن بوكس الهدايا وزرار الرجوع
const styleSheet = `
  @keyframes wiggleGift {
    0%, 100% { transform: rotate(0deg) scale(1); }
    10% { transform: rotate(-5deg) scale(1.05); }
    20% { transform: rotate(5deg) scale(1.05); }
    30% { transform: rotate(-5deg) scale(1.05); }
    40% { transform: rotate(5deg) scale(1.05); }
    50% { transform: rotate(0deg) scale(1); }
  }
  @keyframes pulseLines {
    0%, 100% { opacity: 0.4; transform: scale(0.95); }
    50% { opacity: 1; transform: scale(1.05); }
  }
  .back-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
  }
`;

function GiftBoxSVG({ opened }) {
  return (
    <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%", overflow: "visible" }}>
      {!opened && (
        <g stroke="#f48fb1" strokeWidth="2.5" strokeLinecap="round" style={{ animation: "pulseLines 1.5s ease-in-out infinite", transformOrigin: "center" }}>
          <line x1="15" y1="130" x2="35" y2="120" />
          <line x1="10" y1="155" x2="30" y2="150" />
          <line x1="20" y1="180" x2="40" y2="170" />
          <line x1="185" y1="130" x2="165" y2="120" />
          <line x1="190" y1="155" x2="170" y2="150" />
          <line x1="180" y1="180" x2="160" y2="170" />
        </g>
      )}

      <g stroke="#3e2723" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M 45 105 L 50 175 Q 100 195 150 175 L 155 105 Z" fill="#ffe4e1" />
        <path d="M 70 108 L 73 182" fill="none" />
        <path d="M 95 110 L 97 188" fill="none" />
        <path d="M 120 110 L 118 186" fill="none" />
        <path d="M 45 105 L 50 175 Q 61 179 73 182 L 70 108 Z" fill="#ffb6c1" />
        <path d="M 95 110 L 97 188 Q 108 189 118 186 L 120 110 Z" fill="#ffb6c1" />
        <path d="M 155 105 L 150 175 Q 140 172 135 168 L 135 108 Z" fill="#ffb6c1" opacity="0.6" />
      </g>

      <g 
        stroke="#3e2723" 
        strokeWidth="3" 
        strokeLinejoin="round" 
        strokeLinecap="round"
        style={{
          transformOrigin: "center 80px",
          transition: "transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.5s",
          transform: opened ? "translateY(-50px) scale(1.1) rotate(10deg)" : "translateY(0) scale(1) rotate(0deg)",
          opacity: opened ? 0 : 1
        }}
      >
        <path d="M 100 80 L 35 115 L 45 125 L 90 95 Z" fill="#ff99cc" />
        <path d="M 100 80 L 165 115 L 155 125 L 110 95 Z" fill="#ff99cc" />
        <path d="M 35 90 L 165 90 L 160 110 L 40 110 Z" fill="#ffc2d1" />
        <path d="M 100 80 C 50 30, 10 90, 85 95 Z" fill="#ffb6c1" />
        <path d="M 100 80 C 150 30, 190 90, 115 95 Z" fill="#ffb6c1" />
        <path d="M 90 75 Q 100 70 110 75 L 112 95 Q 100 100 88 95 Z" fill="#ff99cc" />
      </g>
    </svg>
  );
}

function FlorkMeme() {
  return (
    <svg viewBox="0 0 320 320" style={{ width: "100%", maxWidth: "320px", margin: "0 auto", overflow: "visible", filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.1))" }}>
      <path d="M 60 320 Q 70 150 110 90 C 130 40, 210 40, 230 90 Q 250 150 230 320" fill="white" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="115" cy="115" rx="20" ry="12" fill="#ffb6c1" opacity="0.8" transform="rotate(-15 115 115)" />
      <ellipse cx="205" cy="115" rx="20" ry="12" fill="#ffb6c1" opacity="0.8" transform="rotate(15 205 115)" />
      <path d="M 120 100 Q 135 85 150 100" fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" />
      <circle cx="195" cy="95" r="7.5" fill="#111" />
      <path d="M 90 170 L 55 250 L 105 190" fill="none" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 225 180 L 245 250 L 290 210" fill="none" stroke="#111" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#f46e98" transform="translate(68, 125) scale(2.2)" />
      <g transform="translate(210, 125) rotate(-15)">
        <rect x="0" y="0" width="85" height="45" fill="#a4d1a2" stroke="#111" strokeWidth="3" rx="3"/>
        <circle cx="42.5" cy="22.5" r="15" fill="#8bc988" stroke="#111" strokeWidth="2.5"/>
        <text x="42.5" y="30" fontSize="22" fontWeight="900" fontFamily="sans-serif" fill="#111" textAnchor="middle">$</text>
        <circle cx="10" cy="22.5" r="3.5" fill="#111" opacity="0.4"/>
        <circle cx="75" cy="22.5" r="3.5" fill="#111" opacity="0.4"/>
      </g>
    </svg>
  );
}

export default function PageSurprise({ onHome }) {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!window.confetti) return;
      const c = ["#f9c4d2", "#e8c97e", "#c9a0e0"];
      window.confetti({ particleCount: 40, angle: 60, spread: 55, origin: { x: 0, y: .7 }, colors: c });
      window.confetti({ particleCount: 40, angle: 120, spread: 55, origin: { x: 1, y: .7 }, colors: c });
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);

    if (window.confetti) {
      const colors = ["#85bb65", "#4CAF50", "#FFD700", "#e8c97e", "#ffffff"];
      const end = Date.now() + 3000;
      (function frame() {
        window.confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors });
        window.confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();
    }
    setTimeout(() => setRevealed(true), 800);
  };

  return (
    <div className="page" style={{
      background: "radial-gradient(ellipse 140% 120% at 50% 60%,#fff0f8 0%,#fde0ee 30%,#f0d8ff 65%,#fdf5d8 100%)",
      display: "flex", // إجبار الصفحة تكون Flexbox
      flexDirection: "column",
      alignItems: "center", // بتسنتر المحتوى في العرض
      justifyContent: "center", // بتسنتر المحتوى في الطول (هينزل كل حاجة لتحت شوية)
      minHeight: "100dvh", 
      padding: "20px", 
      boxSizing: "border-box", // عشان البادينج ميزقش الصفحة لليمين
      overflowX: "hidden" // بتمنع أي سكرول بالعرض لو موجود
    }}>
      <style>{styleSheet}</style>
      <Sparkles />

      <div style={{ 
        position: "relative", 
        zIndex: 2, 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        textAlign: "center", 
        width: "100%", 
        maxWidth: "500px", // بيحجم العرض عشان ميتزقش
        boxSizing: "border-box",
        gap: 10 
      }}>
        
        {/* نزلنا العنوان لتحت شوية باستخدام marginTop */}
        <h2 style={{
          fontFamily: 'var(--font-script), cursive',
          fontWeight: "revert",
          fontSize: "clamp(2rem, 8vw, 35px)", // ريسبونسيف عشان ميخبطش في الشاشات الصغيرة
          color: "var(--pink-deep)",
          letterSpacing: "1px",
          animation: "fadeSlideDown .8s ease both",
          marginTop: "clamp(20px, 5vh, 40px)", // ده اللي هينزله لتحت
          marginBottom: revealed ? "10px" : "20px"
        }}>
          {revealed ? "Eid Mubarak" : "You have a surprise..."}
        </h2>

        {!revealed && (
          <div onClick={!opened ? handleOpen : undefined} style={{
            position: "relative", 
            width: "clamp(160px, 35vw, 240px)", 
            height: "clamp(160px, 35vw, 240px)",
            margin: "20px auto", 
            cursor: opened ? "default" : "pointer",
            animation: opened ? "fadeSlideUp 0.8s forwards" : "wiggleGift 3s ease-in-out infinite",
          }}>
            <GiftBoxSVG opened={opened} />
          </div>
        )}

        {!opened && (
          <button className="cta-btn" onClick={handleOpen}
            style={{ 
              color: "#fff9e8",
              fontFamily: "monospace",
              letterSpacing: "0.5px",
              fontWeight: 800, 
              marginTop: "10px",
              boxShadow: "0 4px 15px rgba(212, 160, 96, 0.4)"
            }}
          >
            Tap to open 
          </button>
        )}

        {revealed && (
          <div style={{
            animation: "fadeSlideUp .7s var(--ease) both", 
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%"
          }}>
            
            <FlorkMeme />

            <div style={{
              marginTop: "40px", 
              animation: "fadeSlideUp 1s var(--ease) both",
            }}>
              <p style={{
                fontFamily: "fangsong", 
                fontWeight: 600,
                fontSize: "21px", 
                color: "rgb(71, 71, 71)",
                background: "linear-gradient(135deg, var(--pink-mid), var(--purple-mid))",
                padding: "16px 32px",
                borderRadius: "80px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.05)",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                display: "inline-block",
                letterSpacing: "0.2px"
              }}>
                check your instapay!💸
              </p>
            </div>

            <button 
              className="back-btn"
              onClick={onHome || (() => window.location.reload())} 
              style={{
                marginTop: "clamp(60px, 10vh, 90px)", 
                padding: "14px 14px", // خليتها متساوية عشان الآيكون تبقى في النص بالظبط
                background: "linear-gradient(135deg, var(--pink-mid), var(--purple-mid))",
                color: "#ffffff", 
                border: "none", 
                borderRadius: "50%", // لو عايزها دايرة، أو "30px" لو عايزها مستطيلة
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "1.6rem", margin: 0, padding: 0 }}>🏠</span>
            </button>

          </div>
        )}
      </div>
    </div>
  );
}