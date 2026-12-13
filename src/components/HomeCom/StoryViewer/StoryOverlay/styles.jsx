import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  //---------------------------------------
  // Overlay
  //---------------------------------------

  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    zIndex: 2,
  },

  //---------------------------------------
  // Left
  //---------------------------------------

  left: {
    flex: 1,
  },

  //---------------------------------------
  // Right
  //---------------------------------------

  right: {
    flex: 1,
  },
});

export default styles;
