import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

const AVATAR_SIZE = 104;

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    backgroundColor: COLORS.background,

    paddingBottom: SPACING.lg,
  },

  //-----------------------------------------
  // Cover
  //-----------------------------------------

  coverContainer: {
    position: "relative",

    height: 245,
  },

  coverPhoto: {
    width: "100%",

    height: 200,

    backgroundColor: COLORS.card,
  },

  //-----------------------------------------
  // Header Buttons
  //-----------------------------------------

  backButton: {
    position: "absolute",

    top: SPACING.xl,

    left: SPACING.lg,

    width: 44,

    height: 44,

    borderRadius: 22,

    backgroundColor: "rgba(0,0,0,0.35)",

    justifyContent: "center",

    alignItems: "center",
  },

  shareButton: {
    position: "absolute",

    top: SPACING.xl,

    right: SPACING.lg,

    width: 44,

    height: 44,

    borderRadius: 22,

    backgroundColor: "rgba(0,0,0,0.35)",

    justifyContent: "center",

    alignItems: "center",
  },

  //-----------------------------------------
  // Identity
  //-----------------------------------------

  identitySection: {
    marginTop: -90,

    paddingHorizontal: SPACING.xl,
  },

  avatar: {
    width: AVATAR_SIZE,

    height: AVATAR_SIZE,

    borderRadius: AVATAR_SIZE / 2,

    borderWidth: 4,

    borderColor: COLORS.background,

    backgroundColor: COLORS.card,

    ...SHADOWS.lg,
  },

  identityInfo: {
    marginTop: SPACING.md,
  },

  //-----------------------------------------
  // Name
  //-----------------------------------------

  nameRow: {
    flexDirection: "row",

    alignItems: "center",
  },

  name: {
    color: COLORS.text,

    fontSize: 32,

    fontWeight: "800",
  },

  verifiedIcon: {
    marginLeft: 6,
  },

  //-----------------------------------------
  // Username
  //-----------------------------------------

  username: {
    marginTop: 4,

    color: COLORS.textSecondary,

    fontSize: FONT.body,
  },

  //-----------------------------------------
  // Location
  //-----------------------------------------

  locationRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 6,
  },

  location: {
    marginLeft: 5,

    color: COLORS.textMuted,

    fontSize: FONT.body,
  },

  //-----------------------------------------
  // Bio
  //-----------------------------------------

  bio: {
    marginTop: SPACING.lg,

    color: COLORS.text,

    fontSize: FONT.body,

    lineHeight: 24,
  },

  specialty: {
    marginTop: 6,

    color: COLORS.primary,

    fontSize: FONT.body,

    fontWeight: "700",
  },

  //-----------------------------------------
  // Rating
  //-----------------------------------------

  ratingContainer: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: SPACING.lg,

    paddingHorizontal: SPACING.xl,
  },

  ratingText: {
    marginLeft: 5,

    color: COLORS.text,

    fontSize: FONT.body,

    fontWeight: "700",
  },

  reviewText: {
    marginLeft: 5,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Stats
  //-----------------------------------------

  statsRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    marginTop: SPACING.xl,

    marginHorizontal: SPACING.xl,

    paddingVertical: SPACING.lg,

    borderTopWidth: 1,

    borderBottomWidth: 1,

    borderColor: COLORS.border,
  },

  stat: {
    flex: 1,

    alignItems: "center",
  },

  statValue: {
    color: COLORS.text,

    fontSize: 26,

    fontWeight: "800",
  },

  statLabel: {
    marginTop: 5,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Follow Button
  //-----------------------------------------

  followButton: {
    marginTop: SPACING.xl,

    marginHorizontal: SPACING.xl,

    height: 56,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.primary,

    justifyContent: "center",

    alignItems: "center",

    ...SHADOWS.md,
  },

  followingButton: {
    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,
  },

  followButtonText: {
    color: COLORS.white,

    fontSize: FONT.body,

    fontWeight: "700",
  },

  followingButtonText: {
    color: COLORS.text,
  },

  //-----------------------------------------
  // Badges
  //-----------------------------------------

  badgesContainer: {
    paddingHorizontal: SPACING.xl,

    paddingTop: SPACING.lg,

    paddingBottom: SPACING.sm,

    gap: SPACING.sm,
  },

  badge: {
    paddingHorizontal: SPACING.lg,

    paddingVertical: 10,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,
  },

  badgeText: {
    color: COLORS.primary,

    fontSize: FONT.label,

    fontWeight: "600",
  },
});

export default styles;
