import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------
  container: {
    marginTop: SPACING.lg,
  },

  compactContainer: {
    marginTop: SPACING.lg,
  },

  fullContainer: {
    marginTop: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },

  //-----------------------------------------
  // Status Badge
  //-----------------------------------------

  statusBadge: {
    alignSelf: "flex-start",

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: SPACING.md,

    paddingVertical: SPACING.xs,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.surface,

    borderWidth: 1,
  },

  status: {
    marginLeft: SPACING.xs,

    fontSize: FONT.label,

    fontWeight: "700",
  },

  //-----------------------------------------
  // Summary
  //-----------------------------------------

  summaryRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: SPACING.md,

    flexWrap: "wrap",
  },

  summaryItem: {
    flexDirection: "row",

    alignItems: "center",

    marginRight: SPACING.lg,

    marginBottom: SPACING.sm,
  },

  summaryText: {
    marginLeft: SPACING.xs,

    color: COLORS.textSecondary,

    fontSize: FONT.label,

    fontWeight: "500",
  },

  //-----------------------------------------
  // Full Details
  //-----------------------------------------

  detailsContainer: {
    marginTop: SPACING.xl,
  },

  //-----------------------------------------
  // Progress
  //-----------------------------------------

  progressTrack: {
    height: 8,

    borderRadius: 999,

    backgroundColor: COLORS.border,

    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
  },

  progressText: {
    marginTop: SPACING.sm,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Detail Row
  //-----------------------------------------

  detailRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: SPACING.lg,
  },

  detailText: {
    marginLeft: SPACING.sm,

    color: COLORS.text,

    fontSize: FONT.body,
  },
});

export default styles;
