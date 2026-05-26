export default function Transition({ active }) {
  return (
    <div style={{
      position:"fixed", inset:0, zIndex:9990,
      background:"radial-gradient(ellipse at center,#f9c4d2,#fff8f2)",
      opacity: active ? 1 : 0,
      pointerEvents: active ? "all" : "none",
      transition:"opacity .45s cubic-bezier(0.4,0,0.2,1)",
    }} />
  );
}
