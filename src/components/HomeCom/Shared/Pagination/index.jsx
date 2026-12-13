import { View } from "react-native";

import styles from "./styles";

const Pagination = ({ total, currentIndex }) => {
  if (total <= 1) {
    return null;
  }

  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[styles.dot, index === currentIndex && styles.activeDot]}
        />
      ))}
    </View>
  );
};

export default Pagination;
