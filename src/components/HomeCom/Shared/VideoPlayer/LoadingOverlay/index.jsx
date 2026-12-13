import { ActivityIndicator, View } from "react-native";

import { COLORS } from "../../../../theme";
import styles from "./styles";

const LoadingOverlay = ({ loading }) => {
  //-----------------------------------------
  // Render
  //-----------------------------------------

  if (!loading) {
    return null;
  }

  return (
    <View pointerEvents="none" style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.white} />
    </View>
  );
};

export default LoadingOverlay;
