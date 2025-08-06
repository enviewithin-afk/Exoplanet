// TextSection.jsx
import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { fadeOnBeforeCompileFlat } from "../utils/fadeMaterial";

export const TextSection = ({ title, subtitle, camera, ...props }) => {
  const group = useRef();

  // Ensures the text always faces the camera
  useFrame(() => {
    if (group.current && camera.current) {
      group.current.lookAt(camera.current.position);
    }
  });

  return (
    <group ref={group} {...props}>
      {title && (
        <Text
          color="white"
          anchorX="left"
          anchorY="bottom"
          fontSize={0.52}
          maxWidth={5.6}
          lineHeight={1}
          font="./fonts/Pixelon-OGALo.ttf"
        >
          {title}
          <meshStandardMaterial
            // color="white"
            onBeforeCompile={fadeOnBeforeCompileFlat}
          />
        </Text>
      )}

      {subtitle && (
        <Text
          color="white"
        
          anchorX="left"
          anchorY="top"
          fontSize={0.2}
          maxWidth={4}
          lineHeight={1.2}
          font="./fonts/Pixelon-OGALo.ttf"
          position-y={-0.2}  // Adjust this value to change the vertical spacing between title and subtitle
        >
          {subtitle}
          <meshStandardMaterial
            // color="white"
            onBeforeCompile={fadeOnBeforeCompileFlat}
          />
        </Text>
      )}
    </group>
  );
};
