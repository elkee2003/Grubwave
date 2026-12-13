import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

//-----------------------------------------
// Helpers
//-----------------------------------------

const getTimeAgo = (date) => {
  const now = new Date();

  const created = new Date(date);

  const difference = Math.floor((now - created) / 1000);

  if (difference < 60) {
    return `${difference}s`;
  }

  if (difference < 3600) {
    return `${Math.floor(difference / 60)}m`;
  }

  if (difference < 86400) {
    return `${Math.floor(difference / 3600)}h`;
  }

  return `${Math.floor(difference / 86400)}d`;
};

function StoryHeader({ creator, story, onClose }) {
  //-----------------------------------------
  // Metadata
  //-----------------------------------------

  const location =
    story?.location || creator?.location?.area || creator?.location?.city;

  const handleOpenProfile = () => {
    router.push({
      pathname: "/home/creator-profile",
      params: {
        creatorId: creator.id,
      },
    });
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/*---------------------------------------
            Left
      ---------------------------------------*/}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.left}
        onPress={handleOpenProfile}
      >
        <Image
          source={{
            uri: creator.profilePicture,
          }}
          style={styles.avatar}
        />

        <View style={styles.info}>
          {/* Name */}

          <View style={styles.nameRow}>
            <Text numberOfLines={1} style={styles.name}>
              {creator.name}
            </Text>

            {creator.verified && (
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={COLORS.primary}
                style={styles.verified}
              />
            )}
          </View>

          {/* Metadata */}

          <View style={styles.metaRow}>
            {!!location && (
              <>
                <Ionicons name="location" size={11} color={COLORS.textMuted} />

                <Text numberOfLines={1} style={styles.meta}>
                  {location}
                </Text>

                <Text style={styles.separator}>•</Text>
              </>
            )}

            <Text style={styles.meta}>{getTimeAgo(story.createdAt)}</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/*---------------------------------------
            Close
      ---------------------------------------*/}

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.closeButton}
        hitSlop={{
          top: 12,
          bottom: 12,
          left: 12,
          right: 12,
        }}
        onPress={onClose}
      >
        <Ionicons name="close" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
}

export default StoryHeader;
