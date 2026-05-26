import { useState, useCallback } from "react";
import Particles    from "./components/Particles";
import MusicBtn     from "./components/MusicBtn";
import Transition   from "./components/Transition";
import PageLanding  from "./components/PageLanding";
import PagePhotos   from "./components/PagePhotos";
import PageMessage  from "./components/PageMessage";
import PageSurprise from "./components/PageSurprise";
import { useMusic } from "./hooks/useMusic";
import "./index.css";

const PAGES = [PageLanding, PagePhotos, PageMessage, PageSurprise];

export default function App() {
  const [page, setPage]         = useState(0);
  const [transitioning, setTrans] = useState(false);
  const { playing, toggle }     = useMusic();

  const goToPage = useCallback((idx) => {
    if (transitioning || idx === page) return;
    setTrans(true);
    setTimeout(() => {
      setPage(idx);
      setTrans(false);
    }, 450);
  }, [page, transitioning]);

  const CurrentPage = PAGES[page];

  return (
    <>
      <Particles />
      <MusicBtn playing={playing} onToggle={toggle} />
      <Transition active={transitioning} />

      {/* render only current page */}
      <CurrentPage
        onNext={() => goToPage(page + 1)}
      />
    </>
  );
}
