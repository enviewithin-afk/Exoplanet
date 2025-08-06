import { useEffect, useRef } from "react";
import bgSound from "../assets/sounds/Taylor Swift - Lover (Official Music Video).mp3";
import { usePlay } from "../contexts/Play";

const SoundPlayer = () => {
  const { play } = usePlay();
  const audioRef = useRef(null);

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.play();
    } else if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [play]);

  return <audio ref={audioRef} src={bgSound} loop />;
};

export default SoundPlayer;
