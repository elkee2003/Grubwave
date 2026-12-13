import { Dimensions, StyleSheet } from "react-native";

import { COLORS, RADIUS, SHADOWS, SPACING } from "../../../theme";

const { width } = Dimensions.get("window");

const PLACEHOLDER = COLORS.border;

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    marginBottom: SPACING.xxxl,
  },

  //-----------------------------------------
  // Media Card
  //-----------------------------------------

  mediaContainer: {
    position: "relative",

    overflow: "hidden",

    borderRadius: RADIUS.xl,

    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    ...SHADOWS.sm,
  },

  //-----------------------------------------
  // Header
  //-----------------------------------------

  header: {
    position: "absolute",

    top: 0,

    left: 0,

    right: 0,

    zIndex: 20,

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: SPACING.lg,

    paddingVertical: SPACING.lg,
  },

  avatar: {
    width: 48,

    height: 48,

    borderRadius: 24,

    backgroundColor: PLACEHOLDER,
  },

  headerText: {
    flex: 1,

    marginLeft: SPACING.md,
  },

  name: {
    width: 140,

    height: 15,

    borderRadius: RADIUS.sm,

    backgroundColor: PLACEHOLDER,
  },

  subtitle: {
    marginTop: SPACING.sm,

    width: 90,

    height: 12,

    borderRadius: RADIUS.sm,

    backgroundColor: PLACEHOLDER,
  },

  //-----------------------------------------
  // Media
  //-----------------------------------------

  media: {
    width: "100%",

    height: 500,

    backgroundColor: PLACEHOLDER,
  },

  //-----------------------------------------
  // Floating Actions
  //-----------------------------------------

  actions: {
    position: "absolute",

    right: SPACING.md,

    bottom: SPACING.xxl,

    alignItems: "center",
  },

  actionCircle: {
    width: 52,

    height: 52,

    borderRadius: 26,

    backgroundColor: PLACEHOLDER,

    marginBottom: SPACING.lg,
  },

  bookmark: {
    width: 52,

    height: 52,

    borderRadius: 26,

    backgroundColor: PLACEHOLDER,
  },

  //-----------------------------------------
  // Floating Listing Card
  //-----------------------------------------

  listingCard: {
    marginTop: -30,

    marginHorizontal: SPACING.md,

    padding: SPACING.lg,

    borderRadius: RADIUS.xl,

    backgroundColor: COLORS.surface,

    borderWidth: 1,

    borderColor: COLORS.border,

    ...SHADOWS.md,

    zIndex: 40,
  },

  title: {
    width: "65%",

    height: 20,

    borderRadius: RADIUS.sm,

    backgroundColor: PLACEHOLDER,

    marginBottom: SPACING.lg,
  },

  lineLarge: {
    width: "100%",

    height: 12,

    borderRadius: RADIUS.sm,

    backgroundColor: PLACEHOLDER,

    marginBottom: SPACING.md,
  },

  lineMedium: {
    width: "85%",

    height: 12,

    borderRadius: RADIUS.sm,

    backgroundColor: PLACEHOLDER,

    marginBottom: SPACING.md,
  },

  lineSmall: {
    width: "45%",

    height: 12,

    borderRadius: RADIUS.sm,

    backgroundColor: PLACEHOLDER,

    marginBottom: SPACING.xl,
  },

  //-----------------------------------------
  // Button Placeholder
  //-----------------------------------------

  button: {
    height: 52,

    borderRadius: RADIUS.round,

    backgroundColor: PLACEHOLDER,
  },
});

export default styles;
