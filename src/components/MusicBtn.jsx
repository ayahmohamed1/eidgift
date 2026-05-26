export default function MusicBtn({ playing, onToggle }) {
  return (
    <button
      onClick={onToggle}
      title="Toggle Music"
      style={{
        position:"fixed", top:18, right:18, zIndex:9999,
        width:46, height:46, borderRadius:"50%", border:"none",
        background:"rgba(255,255,255,0.55)",
        backdropFilter:"blur(12px)",
        fontSize:20, cursor:"pointer",
        boxShadow:"0 8px 40px rgba(224,112,144,0.18)",
        display:"flex", alignItems:"center", justifyContent:"center",
        transition:"transform .3s",
        animation: playing ? "spinMusic 4s linear infinite" : "none",
      }}
    >
      {playing ? "🔊" : "🎵"}
    </button>
  );
}
