import { useState } from "react";

const MusicButton = ({ audioRef }) => {
  const [playing, setPlaying] = useState(true);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 bg-gold text-royal w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition duration-300"
    >
      {playing ? (
        <span className="text-xl">🎵</span>
      ) : (
        <span className="text-xl font-bold">✕</span>
      )}
    </button>
  );
};

export default MusicButton;