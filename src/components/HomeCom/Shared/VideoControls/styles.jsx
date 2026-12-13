import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    zIndex: 100,

    pointerEvents: "box-none",
  },

  //-----------------------------------------
  // Duration
  //-----------------------------------------

  duration: {
    position: "absolute",

    left: SPACING.lg,
    bottom: 145,

    color: COLORS.white,

    fontSize: FONT.small,
    fontWeight: "600",

    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,

    borderRadius: RADIUS.sm,

    backgroundColor: COLORS.overlay,

    overflow: "hidden",
  },

  //-----------------------------------------
  // Play / Pause
  //-----------------------------------------

  playPauseButton: {
    position: "absolute",

    left: SPACING.lg,
    bottom: 84,

    width: 44,
    height: 44,

    borderRadius: RADIUS.round,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "rgba(0,0,0,0.45)",
  },

  //-----------------------------------------
  // Mute
  //-----------------------------------------

  muteButton: {
    position: "absolute",

    left: SPACING.lg,
    bottom: 30,

    width: 44,
    height: 44,

    borderRadius: RADIUS.round,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "rgba(0,0,0,0.45)",
  },
});

export default styles;
