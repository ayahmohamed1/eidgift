import { useEffect, useState } from "react";
import { content } from "../content";

function Polaroid({ photo, rot, delay }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div style={{
      "--rot": rot,
      background:"#fffaf8",
      borderRadius:4,
      padding:"clamp(10px,2vw,16px) clamp(10px,2vw,16px) clamp(30px,5vw,50px)",
      boxShadow:"0 8px 40px rgba(180,80,130,.2), 0 2px 8px rgba(0,0,0,.08)",
      width:"clamp(140px,22vw,215px)",
      position:"relative",
      opacity: visible ? 1 : 0,
      animation: visible ? `polaroidIn .8s var(--ease) both` : "none",
      transition:"transform .4s, box-shadow .4s",
      cursor:"default",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform=`translateY(-8px) rotate(0deg) scale(1.04)`; e.currentTarget.style.boxShadow="0 20px 60px rgba(180,80,130,.3)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}
    >
      {/* pin */}
      <span style={{ position:"absolute", top:-14, left:"50%", transform:"translateX(-50%)", fontSize:"1.2rem", filter:"drop-shadow(0 2px 4px rgba(0,0,0,.15))" }}>📌</span>

      {photo.src ? (
        <img src={photo.src} alt={photo.caption} style={{ width:"100%", aspectRatio:"1/1", objectFit:"cover", borderRadius:2, display:"block" }} />
      ) : (
        <div style={{
          width:"100%", aspectRatio:"1/1", borderRadius:2,
          background:"linear-gradient(135deg,var(--pink-soft) 0%,#f0c8e0 50%,var(--purple-soft) 100%)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"clamp(2rem,5vw,3.5rem)",
        }}>{photo.emoji}</div>
      )}

      <div style={{
        position:"absolute", bottom:0, left:0, right:0,
        height:"clamp(30px,5vw,50px)",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"var(--font-script)",
        fontSize:"clamp(.75rem,1.8vw,1.05rem)",
        color:"#a06080",
      }}>{photo.caption}</div>
    </div>
  );
}

export default function PagePhotos({ onNext }) {
  return (
    <div className="page" style={{
      background:"linear-gradient(145deg,#fdf0f7 0%,#f5e8f8 40%,#fde8d8 100%)",
      flexDirection:"column", gap:0,
    }}>
      {/* bg blobs */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(ellipse 60% 50% at 20% 80%,rgba(248,194,220,.4) 0%,transparent 70%),radial-gradient(ellipse 50% 60% at 80% 20%,rgba(220,190,245,.35) 0%,transparent 70%)",
      }} />

      <div style={{ position:"relative", zIndex:2, display:"flex", flexDirection:"column", alignItems:"center", padding:20, width:"100%", maxWidth:900 }}>
        <h2 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:"clamp(1.6rem,4vw,2.7rem)", color:"var(--pink-deep)", textAlign:"center", marginBottom:4 }}>
          {content.photosTitle}
        </h2>
        <p style={{ fontFamily:"var(--font-script)", fontSize:"clamp(1rem,2.5vw,1.35rem)", color:"var(--purple-mid)", textAlign:"center", marginBottom:26 }}>
          {content.photosSub}
        </p>

        <div style={{ display:"flex", gap:"clamp(16px,4vw,40px)", justifyContent:"center", flexWrap:"wrap", marginBottom:10 }}>
          {content.photos.map((photo, i) => (
            <Polaroid key={i} photo={photo} rot={i === 0 ? "-5deg" : "4deg"} delay={200 + i * 350} />
          ))}
        </div>

        <button className="cta-btn" onClick={onNext}>{content.nextToMsgBtn}</button>
      </div>
    </div>
  );
}
