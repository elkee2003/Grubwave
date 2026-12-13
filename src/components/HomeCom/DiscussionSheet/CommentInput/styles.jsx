import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    flexDirection: "row",

    alignItems: "flex-end",

    paddingHorizontal: SPACING.lg,

    paddingVertical: SPACING.md,

    borderTopWidth: 1,

    borderTopColor: COLORS.border,

    backgroundColor: COLORS.surface,
  },

  //-----------------------------------------
  // Input
  //-----------------------------------------

  input: {
    flex: 1,

    minHeight: 44,

    maxHeight: 120,

    backgroundColor: COLORS.input,

    borderRadius: RADIUS.round,

    paddingHorizontal: SPACING.lg,

    paddingVertical: SPACING.md,

    marginRight: SPACING.md,

    color: COLORS.text,

    fontSize: FONT.body,
  },

  //-----------------------------------------
  // Send Button
  //-----------------------------------------

  sendButton: {
    width: 44,

    height: 44,

    borderRadius: RADIUS.round,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: COLORS.card,
  },

  sendButtonActive: {
    backgroundColor: COLORS.primary,
  },
});

export default styles;
