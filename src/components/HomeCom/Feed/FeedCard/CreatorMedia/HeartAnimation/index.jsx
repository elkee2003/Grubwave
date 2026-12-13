import { FontAwesome } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated } from "react-native";

import { COLORS } from "../../../../../theme";
import styles from "./styles";

const HeartAnimation = ({ visible, onFinish }) => {
  //-----------------------------------------
  // Animation
  //-----------------------------------------

  const scale = useRef(new Animated.Value(0)).current;

  const opacity = useRef(new Animated.Value(0)).current;

  //-----------------------------------------
  // Animate
  //-----------------------------------------

  useEffect(() => {
    if (!visible) {
      return;
    }

    scale.setValue(0.3);
    opacity.setValue(1);

    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 120,
        useNativeDriver: true,
      }),

      Animated.sequence([
        Animated.delay(500),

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
      <FontAwesome name="heart" size={100} color={COLORS.white} />
    </Animated.View>
  );
};

export default HeartAnimation;
