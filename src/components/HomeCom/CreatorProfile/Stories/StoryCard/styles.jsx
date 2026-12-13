import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../../theme";

export default StyleSheet.create({
  //-----------------------------------------
  // Card
  //-----------------------------------------

  container: {
    height: 250,

    borderRadius: RADIUS.lg,

    overflow: "hidden",

    backgroundColor: COLORS.surface,

    ...SHADOWS.sm,
  },

  //-----------------------------------------
  // Cover
  //-----------------------------------------

  cover: {
    width: "100%",
    height: "100%",
  },

  //-----------------------------------------
  // Overlay
  //-----------------------------------------

  overlay: {
    position: "absolute",

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    justifyContent: "space-between",

    padding: SPACING.lg,

    backgroundColor: "rgba(0,0,0,0.28)",
  },

  //-----------------------------------------
  // Creator
  //-----------------------------------------

  creatorRow: {
    flexDirection: "row",

    alignItems: "center",
  },

  avatar: {
    width: 44,
    height: 44,

    borderRadius: 22,

    borderWidth: 2,
    borderColor: COLORS.white,
  },

  creatorInfo: {
    flex: 1,

    marginLeft: SPACING.md,
  },

  nameRow: {
    flexDirection: "row",

    alignItems: "center",

    gap: SPACING.xs,
  },

  creatorName: {
    fontSize: FONT.subheading,

    fontWeight: "700",

    color: COLORS.white,
  },

  time: {
    marginTop: 2,

    fontSize: FONT.label,

    color: "rgba(255,255,255,0.8)",
  },

  //-----------------------------------------
  // Story
  //-----------------------------------------

  title: {
    fontSize: FONT.h3,

    fontWeight: "700",

    color: COLORS.white,

    marginBottom: SPACING.xs,
  },

  description: {
    fontSize: FONT.body,

    color: "rgba(255,255,255,0.9)",

    lineHeight: 22,
  },
});
