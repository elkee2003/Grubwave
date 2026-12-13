import { Pressable, View } from "react-native";

import styles from "./styles";

const StoryOverlay = ({
  onPressLeft,
  onPressRight,
  onLongPress,
  onPressOut,
}) => {
  return (
    <View pointerEvents="box-none" style={styles.container}>
      {/* Left Side */}

      <Pressable
        style={styles.left}
        onPress={onPressLeft}
        onLongPress={onLongPress}
        onPressOut={onPressOut}
        delayLongPress={200}
      />

      {/* Right Side */}

      <Pressable
        style={styles.right}
        onPress={onPressRight}
        onLongPress={onLongPress}
        onPressOut={onPressOut}
        delayLongPress={200}
      />
    </View>
  );
};

export default StoryOverlay;
