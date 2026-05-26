import { useState, useRef, useCallback } from "react";

const MELODY = [523.25,659.25,783.99,1046.50,783.99,659.25,523.25,440,523.25,659.25,880,1046.50,880,659.25];

export function useMusic() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const intervalRef = useRef(null);
  const idxRef = useRef(0);

  const playNote = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const freq = MELODY[idxRef.current % MELODY.length];
    idxRef.current++;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.5);
  }, []);

  const toggle = useCallback(() => {
    if (playing) {
      clearInterval(intervalRef.current);
      ctxRef.current?.close();
      ctxRef.current = null;
      idxRef.current = 0;
      setPlaying(false);
    } else {
      try {
        ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        playNote();
        intervalRef.current = setInterval(playNote, 520);
        setPlaying(true);
      } catch (e) { console.warn("Audio not supported", e); }
    }
  }, [playing, playNote]);

  return { playing, toggle };
}
