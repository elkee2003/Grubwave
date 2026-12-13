import { ActivityIndicator, View } from "react-native";

import { COLORS } from "../../../theme";
import styles from "./styles";

const LoadingFooter = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color={COLORS.primary} />
    </View>
  );
};

export default LoadingFooter;
