import {
  Feather,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { Share, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../../theme";
import styles from "./styles";

const ActionButtons = ({
  listing,
  creator,

  liked,
  setLiked,

  likesCount,
  setLikesCount,

  saved,
  setSaved,

  onPressComments,
}) => {
  //-----------------------------------------
  // Like
  //-----------------------------------------

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikesCount((prev) => prev - 1);
    } else {
      setLiked(true);
      setLikesCount((prev) => prev + 1);
    }
  };

  //-----------------------------------------
  // Save
  //-----------------------------------------

  const handleSave = () => {
    setSaved(!saved);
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
      {/* Like */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.actionButton}
        onPress={handleLike}
      >
        <View style={styles.iconContainer}>
          <FontAwesome
            name={liked ? "heart" : "heart-o"}
            size={22}
            color={liked ? COLORS.danger : COLORS.white}
          />
        </View>

        <Text style={styles.count}>{likesCount.toLocaleString()}</Text>
      </TouchableOpacity>

      {/* Comments */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.actionButton}
        onPress={onPressComments}
      >
        <View style={styles.iconContainer}>
          <Ionicons name="chatbubble-outline" size={22} color={COLORS.white} />
        </View>

        <Text style={styles.count}>{listing.comments.toLocaleString()}</Text>
      </TouchableOpacity>

      {/* Save */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.actionButton}
        onPress={handleSave}
      >
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={24}
            color={saved ? COLORS.primary : COLORS.white}
          />
        </View>
      </TouchableOpacity>

      {/* Share */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.actionButton}
        onPress={handleShare}
      >
        <View style={styles.iconContainer}>
          <Feather name="send" size={20} color={COLORS.white} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ActionButtons;
