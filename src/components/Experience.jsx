import { Float, PerspectiveCamera, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Euler, Group, Vector3 } from "three";
import { usePlay } from "../contexts/Play";
import { fadeOnBeforeCompile } from "../utils/fadeMaterial";
import { Rocket } from "./Spacecraft";
import { Background } from "./Background";
import { Exoplanet } from "./Exoplanet"; 
import { TextSection } from "./TextSection";


const LINE_NB_POINTS = 1000;
const CURVE_DISTANCE = 250;
const CURVE_AHEAD_CAMERA = 0.008;
const CURVE_AHEAD_ROCKET = 0.02;
const ROCKET_MAX_ANGLE = 45;
const FRICTION_DISTANCE = 42;

export const Experience = () => {
  
  // Define curve points
  const curvePoints = useMemo(
    () => [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -CURVE_DISTANCE),
      new THREE.Vector3(100, 0, -2 * CURVE_DISTANCE),
      new THREE.Vector3(-100, 0, -3 * CURVE_DISTANCE),
      new THREE.Vector3(100, 0, -4 * CURVE_DISTANCE),
      new THREE.Vector3(0, 0, -5 * CURVE_DISTANCE),
      new THREE.Vector3(0, 0, -6 * CURVE_DISTANCE),
      new THREE.Vector3(0, 0, -7 * CURVE_DISTANCE),
    ],
    []
  );
  

  // References and Refs
  const sceneOpacity = useRef(0);
  const lineMaterialRef = useRef();
  
  const { play, setHasScroll, end, setEnd } = usePlay();
  
  // Create the curve
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(curvePoints, false, "catmullrom", 0.5);
  }, []);

  // Define text sections
  const textSections = useMemo(() => {
  return [
    // Welcome Section
    {
      cameraRailDist: -1,
      position: new Vector3(
        curvePoints[1].x - 4,
        curvePoints[1].y-1,
        curvePoints[1].z
      ),
      title: `Why It’s an Absolute WIN: "Small Things, Big Stars"

`,
    },
    // 1. Proxima Centauri b
    {
      cameraRailDist: 1.5,
      position: new Vector3(
        curvePoints[2].x -3,
        curvePoints[2].y +0.5,
        curvePoints[2].z +60
      ),
      title: "Polypeptides & Cosmic Code",
      subtitle: `Dr. Sampurna, your Java-encrypted DNA test outsmarted my CSE brain. Our 2024 silence? A glitch. Your valence charm’s my enthalpy—we’re a mating WIN.

`,
    },
    // 2. Barnard's Star b
    {
      cameraRailDist: -1,
      position: new Vector3(
        curvePoints[2].x -5,
        curvePoints[2].y +0.5,
        curvePoints[2].z - 20
      ),
      title: "Our Starlit Forever",
      subtitle: `Like The God of Small Things’s whispered secrets, our Bangalore bakery laughs and chai-fueled cat chats weave a bond no galaxy can break.`,
    },
    // 3. Luhman 16B b
    {
      cameraRailDist: 1.5,
      position: new Vector3(
        curvePoints[3].x + 16,
        curvePoints[3].y-2,
        curvePoints[3].z +58
      ),
      title: "Celestial Quill",
      subtitle: `Dearest Sam anna, thy words paint me an angel in starry verse. My NASA-clad heart orbits thy quill—scroll to etch our cosmic tale`,
    },
    // 4. Ross 128 b
    {
      cameraRailDist: -1,
      position: new Vector3(
        curvePoints[3].x +7,
        curvePoints[3].y - 1,
        curvePoints[3].z + 40
      ),
      title: "RCosmic Equation",
      subtitle: `my Sherlock heart solves thy equation—our spark, from clubbing with that weird friend to Kolkata’s glow, is our orbital constant. Cats, chai, forever thine.`,
    },
    // 5. Wolf 1061c
    {
      cameraRailDist: 1.5,
      position: new Vector3(
        curvePoints[4].x -2,
        curvePoints[4].y-2,
        curvePoints[4].z +10
      ),
      title: "MSC & CSE Symphony",
      subtitle: `Thy MSC brilliance sparks my code, a carbon-oxygen bond no enthalpy breaks. Our ‘Would You Rather’ nights sing a poison-free Beethoven WIN.`,
    },
    // 6. TRAPPIST-1e
    {
      cameraRailDist: -1,
      position: new Vector3(
        curvePoints[4].x -3,
        curvePoints[4].y + 1,
        curvePoints[4].z - 50
      ),
      title: "Taylor’s Cosmic Redemption",
      subtitle: `Salty to cemetery, our paths orbit back to that class 10 classroom.  Thy molar glow codes my enthalpy heart—zero displacement WIN.`,
    },
    // 7. TRAPPIST-1f
    
    // 8. TRAPPIST-1g
    
    // 9. TRAPPIST-1c
    {
      cameraRailDist: 1.5,
      position: new Vector3(
        curvePoints[6].x - 6,
        curvePoints[6].y,
        curvePoints[6].z - 110
      ),
      title: "Cosmic Harmony",
      subtitle: `lORDE, my Sherlock heart picks thee—our 2018 spark, ‘Would You Rather’ nights, syncs my 22 to thy 23. Cats, chai, and our wedding plan—forever thine..`,
    },
    // 10. HD 209458 b (Osiris)
    {
      cameraRailDist: -1,
      position: new Vector3(
        curvePoints[6].x +1,
        curvePoints[6].y - 1,
        curvePoints[6].z - 160
      ),
      title: "The Vows",
      subtitle: `chai-soaked cat dreams. 2024’s byte glitch fades; my Sherlock heart picks thee, my catalyst muse, for our cosmic sync. I’m glad you got here aligning all cues.`,
    },
    // 11. Kepler-22b
    // {
    //   cameraRailDist: 1.5,
    //   position: new Vector3(
    //     curvePoints[7].x + 5,
    //     curvePoints[7].y,
    //     curvePoints[7].z - 30
    //   ),
    //   title: "Kepler-22b",
    //   subtitle: `Equilibrium Temperature: ~262 K (-11 °C)\nDistance: ~620 light-years\nOne of the first confirmed exoplanets within the habitable zone of its star, potentially allowing liquid water to exist.`,
    // },
    // 12. WASP-12b
    // {
    //   cameraRailDist: -1,
    //   position: new Vector3(
    //     curvePoints[7].x - 5,
    //     curvePoints[7].y + 1,
    //     curvePoints[7].z - 35
    //   ),
    //   title: "WASP-12b",
    //   subtitle: `Equilibrium Temperature: ~2,100 K (1,827 °C)\nDistance: ~870 light-years\nAn ultra-hot Jupiter known for its extremely high temperatures and atmospheric characteristics.`,
    // },
  ];
}, []);


  // Define Exoplanets (previously Clouds)
  const exoplanets = useMemo(
    () => [
      {
        position: new Vector3(-3.5, -3.2, -7),
        color1: "#E33B19",
        color2: "#661201",
      },
      {
        position: new Vector3(3.5, -4, -10),
        color1: "#64F51B",
        color2: "#226003",
      },
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(-18, 0.2, -68),
        rotation: new Euler(-Math.PI / 5, Math.PI / 6, 0),
        color1: "#9999ff",
        color2: "#0101D6",
      },
      {
        scale: new Vector3(2.5, 2.5, 2.5),
        position: new Vector3(10, -1.2, -52),
        color1: "#FFFF49",
        color2: "#7F7F01",
      },
      // FIRST POINT
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(
          curvePoints[1].x + 10,
          curvePoints[1].y - 4,
          curvePoints[1].z + 64
        ),
        color1: "#ff99ff",
        color2: "#ff00ff",
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[1].x - 20,
          curvePoints[1].y + 4,
          curvePoints[1].z + 28
        ),
        rotation: new Euler(0, Math.PI / 7, 0),
        color1: "#99ffff",
        color2: "#00ffff",
      },
      {
        rotation: new Euler(0, Math.PI / 7, Math.PI / 5),
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[1].x - 13,
          curvePoints[1].y + 4,
          curvePoints[1].z - 62
        ),
        color1: "#ffcc99",
        color2: "#ff6600",
      },
      {
        rotation: new Euler(Math.PI / 2, Math.PI / 2, Math.PI / 3),
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[1].x + 54,
          curvePoints[1].y + 2,
          curvePoints[1].z - 82
        ),
        color1: "#99ccff",
        color2: "#0066ff",
      },
      {
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[1].x + 8,
          curvePoints[1].y - 14,
          curvePoints[1].z - 22
        ),
        color1: "#cc99ff",
        color2: "#6600ff",
      },
      // SECOND POINT
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[2].x + 6,
          curvePoints[2].y - 7,
          curvePoints[2].z + 50
        ),
        color1: "#505A5B",//proxinma
        color2: "#819C8C",
      },
      {
        scale: new Vector3(2, 2, 2),
        position: new Vector3(
          curvePoints[2].x - 2,
          curvePoints[2].y + 4,
          curvePoints[2].z - 26
        ),
        color1: "#9C745E",//barnard
        color2: "#5F4D44",
      },
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(
          curvePoints[2].x + 12,
          curvePoints[2].y + 1,
          curvePoints[2].z - 86
        ),
        rotation: new Euler(Math.PI / 4, 0, Math.PI / 3),
        color1: "#6699ff",
        color2: "#0033ff",
      },
      // THIRD POINT
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[3].x + 3,
          curvePoints[3].y - 10,
          curvePoints[3].z + 50
        ),
        color1: "#D8B38D",//luhman
        color2: "#845D41",
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[3].x - 10,
          curvePoints[3].y,
          curvePoints[3].z + 30
        ),
        rotation: new Euler(Math.PI / 4, 0, Math.PI / 5),
        color1: "#6A7F80", //ross
        color2: "#AEB9B8",
      },
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(
          curvePoints[3].x - 20,
          curvePoints[3].y - 5,
          curvePoints[3].z - 8
        ),
        rotation: new Euler(Math.PI, 0, Math.PI / 5),
        color1: "#ffcc66",
        color2: "#ff9900",
      },
      {
        scale: new Vector3(10,10,10),
        position: new Vector3(
          curvePoints[3].x,
          curvePoints[3].y - 5,
          curvePoints[3].z - 98
        ),
        rotation: new Euler(0, Math.PI / 3, 0),
        color1: "#cc66ff",
        color2: "#9900ff",
      },
      // FOURTH POINT
      {
        scale: new Vector3(4,4,4),
        position: new Vector3(
          curvePoints[4].x + 6,
          curvePoints[4].y - 2,
          curvePoints[4].z + 2
        ),
        color1: "#4A3A32",//wolf
        color2: "#7D5F48",
      },
      {
        scale: new Vector3(12,12,12),
        position: new Vector3(
          curvePoints[4].x + 24,
          curvePoints[4].y - 6,
          curvePoints[4].z - 42
        ),
        rotation: new Euler(Math.PI / 4, 0, Math.PI / 5),
        color1: "#66ff66",
        color2: "#00cc00",
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[4].x - 4,
          curvePoints[4].y + 5,
          curvePoints[4].z - 62
        ),
        rotation: new Euler(Math.PI / 3, 0, Math.PI / 3),
        color1: "#586B73 ",//trappist-1e
        color2: "#0000cc",
      },
      // FINAL
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[7].x - 12,
          curvePoints[7].y + 5,
          curvePoints[7].z + 120
        ),
        rotation: new Euler(-Math.PI / 4, -Math.PI / 6, 0),
        color1: "#9A8374 ",//trappist-1c
        color2: "#564F3F  ",
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[7].x + 12,
          curvePoints[7].y - 5,
          curvePoints[7].z + 60
        ),
        rotation: new Euler(Math.PI / 4, Math.PI / 6, 0),
        color1: "#88A7D9 ",//HD
        color2: "#6C7EA1 ",
      },
    ],
    [curvePoints]
  );

  // Define shape for extrude geometry
  const shape = useMemo(() => 
    {
      const shape = new THREE.Shape();
      shape.moveTo(0, -0.08);
      shape.lineTo(0, 0.08);

      return shape;
    }, [curve]);

    const cameraGroup = useRef();
  const cameraRail = useRef();
  const camera = useRef();
  const scroll = useScroll();
  const lastScroll = useRef(0);

  // Refs for Rocket and Timelines
  const rocket = useRef();

  // Timelines using GSAP
  const tl = useRef();
  const backgroundColors = useRef({
    colorA: "#151515",
    colorB: "#abaadd",
  });

  const rocketInTl = useRef();
  const rocketOutTl = useRef();

  useLayoutEffect(() => {
    // Background color transitions
    tl.current = gsap.timeline();

    tl.current.to(backgroundColors.current, {
      duration: 1,
      colorA: "#151515",
      colorB: "#0B4BC2",
    });
    tl.current.to(backgroundColors.current, {
      duration: 1,
      colorA: "#151515",
      colorB: "#ffcc00",
    });
    tl.current.to(backgroundColors.current, {
      duration: 1,
      colorA: "#151515",
      colorB: "#5500DE",
    });

    tl.current.pause();

    // Rocket entrance animation
    rocketInTl.current = gsap.timeline();
    rocketInTl.current.pause();
    rocketInTl.current.from(rocket.current.position, {
      duration: 3,
      z: 5,
      y: -2,
    });

    // Rocket exit animation
    rocketOutTl.current = gsap.timeline();
    rocketOutTl.current.pause();

    rocketOutTl.current.to(
      rocket.current.position,
      {
        duration: 10,
        z: -250,
        y: 10,
      },
      0
    );
    rocketOutTl.current.to(
      cameraRail.current.position,
      {
        duration: 8,
        y: 12,
      },
      0
    );
    rocketOutTl.current.to(rocket.current.position, {
      duration: 1,
      z: -1000,
    });
  }, []);

  useEffect(() => {
    if (play) {
      rocketInTl.current.play();
    }
  }, [play]);

  // Animation frame updates
  useFrame((_state, delta) => {
    // Adjust camera based on screen orientation
    if (window.innerWidth > window.innerHeight) {
      // LANDSCAPE
      camera.current.fov = 30;
      camera.current.position.z = 5;
    } else {
      // PORTRAIT
      camera.current.fov = 80;
      camera.current.position.z = 2;
    }

    // Update scroll state
    if (lastScroll.current <= 0 && scroll.offset > 0) {
      setHasScroll(true);
    }

    // Handle scene opacity based on play and end states
    if (play && !end && sceneOpacity.current < 1) {
      sceneOpacity.current = THREE.MathUtils.lerp(
        sceneOpacity.current,
        1,
        delta * 0.1
      );
    }

    if (end && sceneOpacity.current > 0) {
      sceneOpacity.current = THREE.MathUtils.lerp(
        sceneOpacity.current,
        0,
        delta
      );
    }

    // Update line material opacity
    lineMaterialRef.current.opacity = sceneOpacity.current;

    if (end) {
      return;
    }

    const scrollOffset = Math.max(0, scroll.offset);

    let friction = 1;
    let resetCameraRail = true;

    // Adjust camera rail based on proximity to text sections
    textSections.forEach((textSection) => {
      const distance = textSection.position.distanceTo(
        cameraGroup.current.position
      );

      if (distance < FRICTION_DISTANCE) {
        friction = Math.max(distance / FRICTION_DISTANCE, 0.1);
        const targetCameraRailPosition = new Vector3(
          (1 - distance / FRICTION_DISTANCE) * textSection.cameraRailDist,
          0,
          0
        );
        cameraRail.current.position.lerp(targetCameraRailPosition, delta);
        resetCameraRail = false;
      }
    });


    if (resetCameraRail) {
      const targetCameraRailPosition = new Vector3(0, 0, 0);
      cameraRail.current.position.lerp(targetCameraRailPosition, delta);
    }

    // Calculate lerped scroll offset with friction
    let lerpedScrollOffset = THREE.MathUtils.lerp(
      lastScroll.current,
      scrollOffset,
      delta * friction
    );
    // PROTECT BELOW 0 AND ABOVE 1
    lerpedScrollOffset = Math.min(lerpedScrollOffset, 1);
    lerpedScrollOffset = Math.max(lerpedScrollOffset, 0);

    lastScroll.current = lerpedScrollOffset;
    tl.current.seek(lerpedScrollOffset * tl.current.duration());

    const curPoint = curve.getPoint(lerpedScrollOffset);

    // Move the camera towards the current point on the curve
    cameraGroup.current.position.lerp(curPoint, delta * 24);

    // Calculate lookAt point slightly ahead on the curve
    const lookAtPoint = curve.getPoint(
      Math.min(lerpedScrollOffset + CURVE_AHEAD_CAMERA, 1)
    );

    // Determine the direction for the camera to look at
    const currentLookAt = cameraGroup.current.getWorldDirection(
      new THREE.Vector3()
    );
    const targetLookAt = new THREE.Vector3()
      .subVectors(curPoint,lookAtPoint, curPoint)
      .normalize();

    const lookAt = currentLookAt.lerp(targetLookAt, delta * 24);
    cameraGroup.current.lookAt(
      cameraGroup.current.position.clone().add(lookAt)
    );

    // Calculate tangent for Rocket orientation
    const tangent = curve.getTangent(lerpedScrollOffset + CURVE_AHEAD_ROCKET);

    // Create a temporary group to determine rotation
    const nonLerpLookAt = new Group();
    nonLerpLookAt.position.copy(curPoint);
    nonLerpLookAt.lookAt(nonLerpLookAt.position.clone().add(targetLookAt));

    // Adjust tangent based on temporary group's rotation
    tangent.applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      -nonLerpLookAt.rotation.y
    );

    let angle = Math.atan2(-tangent.z, tangent.x);
    angle = -Math.PI / 2 + angle;

    let angleDegrees = (angle * 180) / Math.PI;
    angleDegrees *= 2.4; // Apply stronger angle

    // LIMIT ROCKET ANGLE
    if (angleDegrees < 0) {
      angleDegrees = Math.max(angleDegrees, -ROCKET_MAX_ANGLE);
    }
    if (angleDegrees > 0) {
      angleDegrees = Math.min(angleDegrees, ROCKET_MAX_ANGLE);
    }

    // Convert back to radians
    angle = (angleDegrees * Math.PI) / 180;

    // Set target quaternion for Rocket
    const targetRocketQuaternion = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(
        rocket.current.rotation.x,
        rocket.current.rotation.y,
        angle
      )
    );

    rocket.current.quaternion.slerp(targetRocketQuaternion, delta * 2);

    // Check if the camera has reached the end of the curve
    if (
      cameraGroup.current.position.z <
      curvePoints[curvePoints.length - 1].z + 100
    ) {
      setEnd(true);
      rocketOutTl.current.play();
    }
  });

  return useMemo(
    () => (
      <>
        <directionalLight position={[0, 3, 1]} intensity={0.1} />
        
        {/* <OrbitControls /> */}
        <group ref={cameraGroup}>
          <Background backgroundColors={backgroundColors} />
          <group ref={cameraRail}>
            <PerspectiveCamera
              ref={camera}
              position={[0, 0, 5]}
              fov={30}
              makeDefault
            />
          </group>
          <group ref={rocket}>
            <Float floatIntensity={1} speed={1.5} rotationIntensity={0.5}>
              <Rocket
                rotation-y={Math.PI / 2}
                scale={[0.2, 0.2, 0.2]}
                position-y={0.1}
              />
            </Float>
          </group>
        </group>
        {/* TEXT */}
        {textSections.map((textSection, index) => (
          <TextSection {...textSection} key={index} camera={camera} />
        ))}

        {/* LINE */}
        <group position-y={-2}>
          <mesh>
            <extrudeGeometry
              args={[
                shape,
                {
                  steps: LINE_NB_POINTS,
                  bevelEnabled: false,
                  extrudePath: curve,
                },
              ]}
            />
            <meshStandardMaterial
              color={"white"}
              ref={lineMaterialRef}
              transparent
              envMapIntensity={2}
              onBeforeCompile={fadeOnBeforeCompile}
            />
          </mesh>
        </group>

        {/* EXOPLANETS */}
        {exoplanets.map((exoplanet, index) => (
        <Exoplanet
          key={index}
          sceneOpacity={sceneOpacity}
          position={exoplanet.position}
          scale={exoplanet.scale || new Vector3(1, 1, 1)}
          rotation={exoplanet.rotation || new Euler(0, 0, 0)}
          color1={exoplanet.color1}
          color2={exoplanet.color2}
        />
      ))}
      </>
    ),
    []
  );
};
