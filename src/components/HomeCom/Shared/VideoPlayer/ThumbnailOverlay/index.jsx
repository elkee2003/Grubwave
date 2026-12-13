import { useEffect, useRef } from "react";
import { Animated, Image } from "react-native";

import styles from "./styles";

const ThumbnailOverlay = ({ thumbnail, visible }) => {
  //-----------------------------------------
  // Animation
  //-----------------------------------------

  const opacity = useRef(new Animated.Value(1)).current;

  //-----------------------------------------
  // Fade
  //-----------------------------------------

  useEffect(() => {
    if (visible) {
      opacity.setValue(1);
      return;
    }

    Animated.timing(opacity, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [visible, opacity]);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  if (!thumbnail) {
    return null;
  }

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
      <Image
        source={{
          uri: thumbnail,
        }}
        style={styles.image}
        resizeMode="cover"
      />
    </Animated.View>
  );
};

export default ThumbnailOverlay;
