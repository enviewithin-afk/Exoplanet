import { ScrollControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Noise } from "@react-three/postprocessing";
import { Experience } from "./components/Experience";
import { Overlay } from "./components/Overlay";
import { usePlay } from "./contexts/Play";

function App() {
  const { play, end } = usePlay();
  return (
    <>
      <Canvas>
        <color attach="background" args={["#ececec"]} />

        <ambientLight intensity={0} />

        <directionalLight position={[10, 10, 6]} intensity={4} />

        <ScrollControls
          pages={play && !end ? 20 : 0}
          damping={0.5}
          style={{
            top: "10px",
            left: "0px",
            bottom: "10px",
            right: "10px",
            width: "auto",
            height: "auto",
            animation: "fadeIn 2.4s ease-in-out 1.2s forwards",
            opacity: 0,
          }}
        >
          <Experience />
        </ScrollControls>
        <EffectComposer>
          <Noise opacity={0.08} />
        </EffectComposer>
      </Canvas>
      <Overlay />
      {/* SoundPlayer will play bg_sound.mp3 when play is true */}
      {<SoundPlayer />}
    </>
  );
}

import SoundPlayer from "./components/SoundPlayer";
export default App;
