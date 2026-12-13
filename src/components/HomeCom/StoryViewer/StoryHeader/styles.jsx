import { StyleSheet } from "react-native";

import { COLORS } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    position: "absolute",

    top: 55,

    left: 0,

    right: 0,

    zIndex: 5,

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    paddingHorizontal: 16,
  },

  //-----------------------------------------
  // Left
  //-----------------------------------------

  left: {
    flex: 1,

    flexDirection: "row",

    alignItems: "center",
  },

  //-----------------------------------------
  // Avatar
  //-----------------------------------------

  avatar: {
    width: 44,

    height: 44,

    borderRadius: 22,

    backgroundColor: COLORS.card,
  },

  //-----------------------------------------
  // Info
  //-----------------------------------------

  info: {
    flex: 1,

    marginLeft: 12,
  },

  //-----------------------------------------
  // Name
  //-----------------------------------------

  nameRow: {
    flexDirection: "row",

    alignItems: "center",
  },

  name: {
    color: COLORS.white,

    fontSize: 15,

    fontWeight: "700",
  },

  verified: {
    marginLeft: 6,
  },

  //-----------------------------------------
  // Metadata
  //-----------------------------------------

  metaRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 4,
  },

  meta: {
    color: COLORS.textMuted,

    fontSize: 12,

    fontWeight: "500",
  },

  separator: {
    marginHorizontal: 6,

    color: COLORS.textMuted,

    fontSize: 12,

    fontWeight: "600",
  },

  //-----------------------------------------
  // Close Button
  //-----------------------------------------

  closeButton: {
    width: 40,

    height: 40,

    justifyContent: "center",

    alignItems: "center",
  },
});

export default styles;
