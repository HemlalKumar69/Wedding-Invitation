import { useState, useRef } from "react";
import Cover from "./components/Cover";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Events from "./components/Events";
import BlessingsVenue from "./components/BlessingsVenue";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import MusicButton from "./components/MusicButton";
import Petals from "./components/Petals";

function App() {
  const [opened, setOpened] = useState(false);
  const audioRef = useRef(null);

  const handleOpen = () => {
    setOpened(true);

    setTimeout(() => {
      audioRef.current?.play().catch(() => {});
    }, 500);
  };

  return (
    <div className="bg-royal text-white min-h-screen relative overflow-x-hidden">
      <audio ref={audioRef} src="/music.mpeg" loop />

      {!opened && <Cover onOpen={handleOpen} />}

      {opened && (
        <>
          {/* 🌸 Flower Rain */}
          <Petals />

          {/* 🎵 Music Control */}
          <MusicButton audioRef={audioRef} />

          <Hero />
          <Story />
          <Events />
          <BlessingsVenue />
          <RSVP />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;