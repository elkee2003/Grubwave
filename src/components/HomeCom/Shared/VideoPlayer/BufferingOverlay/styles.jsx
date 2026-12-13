import { StyleSheet } from "react-native";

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

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "rgba(0,0,0,0.18)",

    zIndex: 25,
  },
});

export default styles;
