import { content } from "../content";

const HEART_EMOJIS = ["💖","💕","💗","🌸","💝","🌷","✨","💓"];
const seededRng = (seed) => ((Math.sin(seed * 9301 + 49297) * 233280) % 1 + 1) % 1;

/* static — generated once, outside component */
const HEARTS_DATA = Array.from({ length: 22 }, (_, i) => ({
  id:    i,
  emoji: HEART_EMOJIS[Math.floor(seededRng(i * 1.1) * HEART_EMOJIS.length)],
  left:  seededRng(i * 1.3) * 100,
  size:  seededRng(i * 1.7) * 12 + 10,
  dur:   seededRng(i * 2.1) * 6 + 5,
  delay: seededRng(i * 2.5) * 8,
}));

function FloatingHearts() {
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      {HEARTS_DATA.map(h => (
        <span key={h.id} style={{
          position:"absolute", bottom:-20, fontSize:h.size,
          left: h.left + "%", opacity:0,
          animation:`floatUp ${h.dur}s ease-in ${h.delay}s infinite`,
        }}>{h.emoji}</span>
      ))}
    </div>
  );
}

export default function PageMessage({ onNext }) {
  return (
    <div className="page" style={{
      background: "linear-gradient(160deg,#fde8f0 0%,#f8e0f8 45%,#f0e8ff 100%)",
      minHeight: "100dvh",
      display: "flex",
      flexDirection: "column",
      padding: "clamp(20px, 5vh, 40px) 20px", // مسافة ديناميكية فوق وتحت
      overflowX: "hidden", 
      overflowY: "auto", // السماح بالسكرول لو الشاشة صغيرة جداً
    }}>
      <FloatingHearts />

      <div className="glass-card" style={{
        position: "relative", zIndex: 2,
        maxWidth: "min(550px, 100%)", // صغرت العرض الأقصى شوية
        width: "100%",
        margin: "auto", // التريكة دي بتسنتر الكارت من غير ما تقص الأطراف
        padding: "clamp(20px, 4vw, 32px)", // صغرت الحشو الداخلي
        textAlign: "center",
        animation: "fadeSlideDown .8s ease both",
      }}>
        <div style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", marginBottom: 8, animation: "heartbeat 2s ease-in-out infinite" }}>💌</div>

        <h2 style={{
          fontFamily: "var(--font-display)", fontStyle: "italic",
          fontSize: "clamp(1.2rem, 3vw, 1.8rem)", // صغرت العنوان
          color: "var(--pink-deep)", marginBottom: 16,
        }}>{content.messageHeading}</h2>

        {/* تقليل الـ Line Height وحجم الخط عشان البراجرافات متفرشخ مش الشاشة */}
        <div style={{ fontFamily: "var(--font-body)", fontSize: "clamp(0.85rem, 1.8vw, 1rem)", lineHeight: 1.6, color: "#6a3a5a", textAlign: "left" }}>
          <p style={{
            fontFamily: "var(--font-script)", fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
            color: "var(--pink-deep)", textAlign: "center", marginBottom: 12,
          }}>{content.messageGreeting}</p>

          {content.messageParagraphs.map((para, i) => (
            <p key={i} style={{ marginBottom: 10 }}>{para}</p>
          ))}
        </div>

        <p style={{
          fontFamily: "var(--font-script)", fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
          color: "var(--purple-mid)", marginTop: 16, fontWeight: 600,
        }}>{content.messageSign}</p>

        {/* صغرت المسافة فوق الزرار */}
        <button className="cta-btn" style={{ marginTop: "20px" }} onClick={onNext}>
          {content.nextToSurpriseBtn}
        </button>
      </div>
    </div>
  );
}