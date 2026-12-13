import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated } from "react-native";

import { COLORS } from "../../../../theme";
import styles from "./styles";

const PlayPauseOverlay = ({ visible, type, onFinish }) => {
  //-----------------------------------------
  // Animation
  //-----------------------------------------

  const opacity = useRef(new Animated.Value(0)).current;

  const scale = useRef(new Animated.Value(0.7)).current;

  //-----------------------------------------
  // Animate
  //-----------------------------------------

  useEffect(() => {
    if (!visible) return;

    opacity.setValue(1);

    scale.setValue(0.7);

    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),

      Animated.sequence([
        Animated.delay(350),

        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      onFinish?.();
    });
  }, [visible, opacity, scale, onFinish]);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Ionicons
        name={type === "play" ? "play" : "pause"}
        size={64}
        color={COLORS.white}
      />
    </Animated.View>
  );
};

export default PlayPauseOverlay;
