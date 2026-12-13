import { useEffect, useRef } from "react";
import { ActivityIndicator, Animated } from "react-native";

import { COLORS } from "../../../../theme";
import styles from "./styles";

const BufferingOverlay = ({ visible }) => {
  //-----------------------------------------
  // Animation
  //-----------------------------------------

  const opacity = useRef(new Animated.Value(0)).current;

  //-----------------------------------------
  // Animate
  //-----------------------------------------

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [visible, opacity]);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          opacity,
        },
      ]}
    >
      <ActivityIndicator size="large" color={COLORS.white} />
    </Animated.View>
  );
};

export default BufferingOverlay;
