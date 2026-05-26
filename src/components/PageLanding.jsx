import { useRef } from "react";

// حركة بسيطة للقلوب عشان تدي شكل حلو
const flutterKeyframes = `
  @keyframes flutterHearts {
    0% { transform: translate(0, 0) rotate(0deg) scale(1); }
    50% { transform: translate(0, -6px) rotate(3deg) scale(1.05); }
    100% { transform: translate(0, 0) rotate(0deg) scale(1); }
  }
`;

// بيانات القلوب اللي طايرة حوالين الظرف
const DECO_HEARTS = [
  { id: 1, color: "#fcc2ac", left: 18, top: 15, delay: 0.1, dur: 3, scale: 0.8, rotate: -15 },
  { id: 2, color: "#f9c4d2", left: 28, top: 5,  delay: 0.5, dur: 3.5, scale: 0.6, rotate: 10 },
  { id: 3, color: "#fcc2ac", left: 45, top: -2, delay: 1.2, dur: 3.2, scale: 0.9, rotate: -5 },
  { id: 4, color: "#f9c4d2", left: 70, top: 5,  delay: 0.3, dur: 4, scale: 0.8, rotate: 15 },
  { id: 5, color: "#fcc2ac", left: 82, top: 18, delay: 0.8, dur: 3.6, scale: 0.7, rotate: -10 },
  { id: 6, color: "#f9c4d2", left: 85, top: 40, delay: 0.2, dur: 3.8, scale: 0.8, rotate: 20 },
  { id: 7, color: "#f9c4d2", left: 12, top: 45, delay: 0.7, dur: 3.9, scale: 1, rotate: -20 },
  { id: 8, color: "#f9c4d2", left: 22, top: 62, delay: 0.4, dur: 3.4, scale: 0.7, rotate: -10 },
];

function DecoHearts() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      <style>{flutterKeyframes}</style>
      {DECO_HEARTS.map((h) => (
        <div
          key={h.id}
          style={{
            position: "absolute",
            left: h.left + "%",
            top: h.top + "%",
            transform: `rotate(${h.rotate}deg) scale(${h.scale})`,
            animation: `flutterHearts ${h.dur}s ease-in-out ${h.delay}s infinite alternate`,
          }}
        >
          {/* رسمة القلب مطابقة لستايل الصورة (بخط أسود رفيع) */}
          <svg width="30" height="30" viewBox="0 0 24 24" overflow="visible">
            <path 
              d="M3 8 A5.5 5.5 0 0 1 12 7.5 A5.5 5.5 0 0 1 21 8 Q21 15 12 21 Q3 15 3 8 Z" 
              fill={h.color} 
              stroke="#222" 
              strokeWidth="1.5" 
              strokeLinejoin="round" 
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function PageLanding({ onNext }) {
  const firedRef = useRef(false);

  const handleOpen = () => {
    if (firedRef.current) return;
    firedRef.current = true;

    if (window.confetti) {
      window.confetti({
        particleCount: 70, spread: 70, origin: { y: .6 },
        colors: ["#f9c4d2", "#f2a0b8", "#e8c97e", "#c9a0e0", "#fff"],
      });
    }

    setTimeout(() => {
      firedRef.current = false;
      onNext();
    }, 1200);
  };

  return (
    <div className="page" style={{ background: "white", overflow: "hidden", minHeight: "100vh" }}>
      <DecoHearts />

      <div style={{
        position: "relative", zIndex: 2,
        display: "flex", flexDirection: "column", alignItems: "center",
        textAlign: "center", padding: "20px", gap: 12,
        marginTop: "clamp(60px, 12vh, 120px)" 
      }}>
        
        {/* -- حاوية الظرف الأساسية -- */}
        <div style={{ animation: "fadeSlideDown 1.4s ease both", cursor: "pointer" }} onClick={handleOpen}>
          
          <div style={{
            position: "relative",
            width: "clamp(220px, 40vw, 300px)", // حجم الظرف
            aspectRatio: "1.1 / 1", // للحفاظ على الأبعاد المربعة للرسمة
          }}>
            
            {/* 1. ظهر الظرف والغطاء المفتوح لفوق (الطبقة الخلفية) */}
            <svg style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "visible" }} viewBox="0 0 260 240">
              {/* الغطاء العلوي */}
              <path d="M 15 110 L 115 15 L 245 95 Z" fill="#fce4eb" stroke="#222" strokeWidth="2.5" strokeLinejoin="round" />
              {/* خلفية الظرف الداخلية */}
              <polygon points="15,110 245,95 235,225 20,235" fill="#fce4eb" />
            </svg>

            {/* 2. الجواب اللي طالع من الظرف (الطبقة الوسطى) */}
            <div style={{
              position: "absolute",
              top: "22%",
              left: "14%",
              width: "72%",
              height: "48%",
              background: "#fefae3", // لون الورقة الكريمي
              border: "2.5px solid #222", // برواز أسود
              borderRadius: "4px",
              zIndex: 2,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              transform: "rotate(-4deg)", // ميلة خفيفة زي الصورة
            }}>
              <span style={{ fontFamily: "var(--font-sans), sans-serif", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "2px", color: "#222" }}>HAPPY</span>
              <span style={{ fontFamily: "var(--font-sans), sans-serif", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "2px", color: "#222", marginTop: "4px" }}>EID</span>
            </div>

            {/* 3. مقدمة الظرف وجيوبه (الطبقة الأمامية) */}
            <svg style={{ position: "absolute", inset: 0, zIndex: 3, overflow: "visible" }} viewBox="0 0 260 240">
              {/* الجسم الأساسي للمقدمة */}
              <polygon points="15,110 245,95 235,225 20,235" fill="#fbc3d4" stroke="#222" strokeWidth="2.5" strokeLinejoin="round" />
              
              {/* خطوط الجيوب الجانبية والسفلية */}
              <path d="M 15 110 L 130 165 L 245 95" fill="none" stroke="#222" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M 20 235 L 130 165 L 235 225" fill="none" stroke="#222" strokeWidth="2.5" strokeLinejoin="round" />

              {/* القلب الصغير اللي على الظرف */}
              <g transform="translate(145, 160) rotate(10) scale(1.1)">
                <path d="M3 8 A5.5 5.5 0 0 1 12 7.5 A5.5 5.5 0 0 1 21 8 Q21 15 12 21 Q3 15 3 8 Z" fill="#f46e98" stroke="#222" strokeWidth="2" strokeLinejoin="round" />
              </g>
            </svg>
          </div>
        </div>

        {/* النص اللي تحت الظرف */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginTop: "15px" }}>
          <p
            style={{
              fontFamily: "var(--font-script), cursive",
              fontSize: "clamp(1.2rem, 3.5vw, 1.8rem)",
              color: "#111",
              animation: "fadeSlideDown 1.6s ease both",
              margin: 0,
              lineHeight: 1.6
            }}
          >
            Happy eid habibty
            <br />
            love you sooo much
          </p>
          
        </div>

      </div>
    </div>
  );
}