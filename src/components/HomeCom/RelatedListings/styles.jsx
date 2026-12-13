import { Dimensions, StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../theme";

const CARD_WIDTH = Dimensions.get("window").width * 0.65;

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    marginTop: SPACING.xxxl,

    marginBottom: SPACING.xxxxl,
  },

  //-----------------------------------------
  // Heading
  //-----------------------------------------

  heading: {
    marginBottom: SPACING.xl,

    paddingHorizontal: SPACING.xl,

    color: COLORS.white,

    fontSize: FONT.h3,

    fontWeight: "700",
  },

  //-----------------------------------------
  // List
  //-----------------------------------------

  list: {
    paddingHorizontal: SPACING.xl,
  },

  //-----------------------------------------
  // Card
  //-----------------------------------------

  card: {
    width: CARD_WIDTH,

    marginRight: SPACING.lg,

    borderRadius: RADIUS.xl,

    overflow: "hidden",

    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    ...SHADOWS.sm,
  },

  //-----------------------------------------
  // Image
  //-----------------------------------------

  image: {
    width: "100%",

    height: 180,

    backgroundColor: COLORS.background,
  },

  //-----------------------------------------
  // Content
  //-----------------------------------------

  content: {
    padding: SPACING.lg,
  },

  //-----------------------------------------
  // Title
  //-----------------------------------------

  title: {
    color: COLORS.white,

    fontSize: FONT.subheading,

    fontWeight: "700",
  },

  //-----------------------------------------
  // Price
  //-----------------------------------------

  price: {
    marginTop: SPACING.sm,

    marginBottom: SPACING.md,

    color: COLORS.primary,

    fontSize: FONT.body,

    fontWeight: "700",
  },
});

export default styles;
