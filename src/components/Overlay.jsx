// import { useProgress } from "@react-three/drei";
// import { usePlay } from "../contexts/Play";

// export const Overlay = () => {
//   const { progress } = useProgress();
//   const { play, end, setPlay, hasScroll } = usePlay();
//   return (
//     <div
//       className={`overlay ${play ? "overlay--disable" : ""} 
//       ${hasScroll ? "overlay--scrolled" : ""}`}
//     >
//       <div
//         className={`loader ${progress === 100 ? "loader--disappear" : ""}`}
//       />
//       {progress === 100 && (
//         <div className={`intro ${play ? "intro--disappear" : ""}`}>
//           <h1 className="logo">
//             Tomar bhalobasha?
//             <div className="spinner">
//               <div className="spinner__image" />
//             </div>
//           </h1>
//           <p className="intro__scroll">Hey Bituni, your ‘Marry Me’ dare’s a supernova spark! Scroll (slowly) to deduce why I’d say yes to my catalyst muse.

// </p>
//           <button
//             className="explore"
//             onClick={() => {
//               setPlay(true);
//             }}
//           >
//             Explore
//           </button>
//         </div>
//       )}
//       <div className={`outro ${end ? "outro--appear" : ""}`}>
//         <p className="outro__text">Dearest S,

// As I write beneath a starlit Kolkata sky, my heart wanders back to 2018, when our paths first intertwined in that noisy classroom, igniting a bond that feels like a quiet melody, soft and everlasting. Your giggles over our silly late-night debates, the glow of Durga Puja lights we chased until dawn, and those quirky Bangalore bakery moments—they’re the threads that weave my fondest memories. Life’s stretched us across cities, you with your brilliant chemistry and me tangled in code, and 2024 left a hollow pause where our laughter once echoed. Yet, your kindness, your radiant spirit, remains my guiding light, cutting through life’s chaos. You’re more than my best friend—you’re the one who makes every moment feel infinite.

// I long for us to meet again, perhaps sharing a chai under Kolkata’s evening glow or swapping cat memes like old times. Your warmth, your wit, your unshakable goodness—they’ve shaped me in ways I’ll always cherish. I’m forever grateful for you, for being the spark to my stars. I’m glad you got here, aligning all cues.

// With all my heart, A</p>
//       </div>
//     </div>
//   );
// };


import { useProgress } from "@react-three/drei";
import { usePlay } from "../contexts/Play";

export const Overlay = () => {
  const { progress } = useProgress();
  const { play, end, setPlay, hasScroll } = usePlay();
  return (
    <div
      className={`overlay ${play ? "overlay--disable" : ""} 
      ${hasScroll ? "overlay--scrolled" : ""}`}
    >
      <div
        className={`loader ${progress === 100 ? "loader--disappear" : ""}`}
      />
      {progress === 100 && (
        <div className={`intro ${play ? "intro--disappear" : ""}`}>
          <h1 className="logo">
            Tomar bhalobasha?
            <div className="spinner">
              <div className="spinner__image" />
            </div>
          </h1>
          <p className="intro__scroll">Hey Bituni, your ‘Marry Me’ dare’s a supernova spark! Scroll (slowly) to deduce why I’d say yes to my catalyst muse.</p>
          <button
            className="explore"
            onClick={() => {
              setPlay(true);
            }}
          >
            Explore
          </button>
        </div>
      )}
      <div className={`outro ${end ? "outro--appear" : ""}`}>
        <p className="outro__text" style={{ textAlign: 'center', padding: '2rem', fontSize: '0.9rem' }}>
          Dearest S,

          As I sit beneath Kolkata’s twinkling stars, my heart drifts to 2018, when we collided in that bustling classroom, sparking a bond that hums like a gentle cosmic pulse.

          Your laughter as we sneaked into Durga Puja pandals, our late-night rooftop talks dreaming beyond the skyline, and those quiet moments swapping cat sketches—they’re the threads of my brightest memories.

          Life’s pulled us to distant orbits, you weaving chemistry’s magic, me lost in code’s maze, and 2024 left a soft void where our banter once glowed.

          Yet, your radiant kindness, your unshakable spirit, remains my guiding comet, lighting up life’s darkest corners.

          You’re more than my best friend—you’re the one who makes every moment a constellation.

          Let’s meet again, maybe over a chai in Kolkata’s glow or giggling over Mitski’s tunes like old times.

          Your warmth, your brilliance, your heart—they’ve shaped me in ways I’ll always hold dear.

          I’m endlessly grateful for you, my spark in the stars.

          I’m glad you got here, aligning all cues.

          With all my heart,
          A
        </p>
      </div>
    </div>
  );
};