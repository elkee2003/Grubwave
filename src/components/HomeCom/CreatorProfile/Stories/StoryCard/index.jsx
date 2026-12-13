import { Image, Pressable, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { COLORS } from "../../../../theme";

import styles from "./styles";

const StoryCard = ({ story, creator, onPress }) => {
  //-----------------------------------------
  // Router
  //-----------------------------------------

  const router = useRouter();

  //-----------------------------------------
  // Media
  //-----------------------------------------

  const cover =
    story.cover ??
    story.thumbnail ??
    story.media?.[0]?.thumbnail ??
    story.media?.[0]?.url;

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
      android_ripple={{ color: "#EEEEEE" }}
    >
      {/* -------------------------------------
          Cover
      ------------------------------------- */}

      <Image source={{ uri: cover }} style={styles.cover} />

      {/* -------------------------------------
          Overlay
      ------------------------------------- */}

      <View style={styles.overlay}>
        {/* Creator */}

        <View style={styles.creatorRow}>
          <Image
            source={{ uri: creator?.profilePicture }}
            style={styles.avatar}
          />

          <View style={styles.creatorInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.creatorName}>{creator?.name}</Text>

              {creator?.verified && (
                <Ionicons
                  name="checkmark-circle"
                  size={16}
                  color={COLORS.verified}
                />
              )}
            </View>

            <Text style={styles.time}>{story.timeAgo}</Text>
          </View>
        </View>

        {/* Story */}

        <View>
          <Text style={styles.title}>{story.title}</Text>

          {!!story.description && (
            <Text style={styles.description} numberOfLines={2}>
              {story.description}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
};

export default StoryCard;
