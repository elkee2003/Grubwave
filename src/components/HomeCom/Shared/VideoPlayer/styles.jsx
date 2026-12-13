import { StyleSheet } from "react-native";

import { COLORS } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    flex: 1,

    position: "relative",

    backgroundColor: COLORS.background,
  },

  //-----------------------------------------
  // Video
  //-----------------------------------------

  video: {
    flex: 1,
  },
});

export default styles;
