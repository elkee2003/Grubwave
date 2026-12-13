import {
  Feather,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { router } from "expo-router";

import { Share, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

const GalleryHeaderActions = ({
  listing,
  creator,

  liked,
  likesCount,
  saved,

  reviewsCount = 0,

  onLike,
  onSave,
}) => {
  //-----------------------------------------
  // Back
  //-----------------------------------------

  const handleBack = () => {
    router.back();
  };

  //-----------------------------------------
  // Like
  //-----------------------------------------

  const handleLike = () => {
    onLike?.();
  };

  //-----------------------------------------
  // Save
  //-----------------------------------------

  const handleSave = () => {
    onSave?.();
  };

  //-----------------------------------------
  // Share
  //-----------------------------------------

  const handleShare = async () => {
    try {
      await Share.share({
        title: listing.title,

        message:
          `🍽️ Check out "${listing.title}" by ${creator?.name}.\n\n` +
          `${listing.shortDescription}\n\n` +
          `https://crave.app/listing/${listing.id}`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/* Back */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.leftButton}
        onPress={handleBack}
      >
        <Ionicons name="arrow-back" size={22} color={COLORS.white} />
      </TouchableOpacity>

      {/* Right Actions */}

      <View style={styles.rightContainer}>
        {/* Like */}

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.actionButton}
          onPress={handleLike}
        >
          <FontAwesome
            name={liked ? "heart" : "heart-o"}
            size={20}
            color={liked ? COLORS.danger : COLORS.white}
          />

          <Text style={styles.count}>{(likesCount ?? 0).toLocaleString()}</Text>
        </TouchableOpacity>

        {/* Reviews */}

        <TouchableOpacity activeOpacity={0.85} style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={20} color={COLORS.white} />

          <Text style={styles.count}>
            {(reviewsCount ?? 0).toLocaleString()}
          </Text>
        </TouchableOpacity>

        {/* Save */}

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.actionButton}
          onPress={handleSave}
        >
          <MaterialCommunityIcons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={saved ? COLORS.primary : COLORS.white}
          />
        </TouchableOpacity>

        {/* Share */}

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.actionButton}
          onPress={handleShare}
        >
          <Feather name="send" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GalleryHeaderActions;
