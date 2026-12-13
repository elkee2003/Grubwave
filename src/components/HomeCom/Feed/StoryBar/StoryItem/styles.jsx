import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    width: 82,

    alignItems: "center",

    marginRight: SPACING.md,
  },

  //-----------------------------------------
  // Avatar Ring
  //-----------------------------------------

  avatarContainer: {
    width: 74,

    height: 74,

    borderRadius: 37,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: COLORS.card,
  },

  unseenStory: {
    borderWidth: 3,

    borderColor: COLORS.primary,
  },

  //-----------------------------------------
  // Profile Picture
  //-----------------------------------------

  profilePicture: {
    width: 66,

    height: 66,

    borderRadius: 33,

    borderWidth: 2,

    borderColor: COLORS.background,
  },

  //-----------------------------------------
  // Availability Badge
  //-----------------------------------------

  statusBadge: {
    position: "absolute",

    right: 2,

    bottom: 2,

    width: 20,

    height: 20,

    borderRadius: RADIUS.round,

    justifyContent: "center",

    alignItems: "center",

    borderWidth: 2,

    borderColor: COLORS.background,
  },

  //-----------------------------------------
  // Name
  //-----------------------------------------

  name: {
    marginTop: SPACING.sm,

    color: COLORS.text,

    fontSize: FONT.small,

    fontWeight: "600",

    textAlign: "center",
  },
});

export default styles;
