import { StyleSheet } from "react-native";

import { COLORS } from "../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Overlay
  //-----------------------------------------

  container: {
    position: "absolute",

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    backgroundColor: COLORS.background,

    zIndex: 10,
  },

  //-----------------------------------------
  // Thumbnail
  //-----------------------------------------

  image: {
    width: "100%",
    height: "100%",
  },
});

export default styles;
