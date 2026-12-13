import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../../theme";
import styles from "./styles";

const StoryItem = ({ story, creator, status, onPress }) => {
  if (!story || !creator) {
    return null;
  }

  //-----------------------------------------
  // Availability Status
  //-----------------------------------------

  const statusColors = {
    AVAILABLE_TODAY: COLORS.statusAvailable,
    LOW_STOCK: COLORS.statusLowStock,
    PREORDER: COLORS.statusPreorder,
    SOLD_OUT: COLORS.statusSoldOut,
    NOT_AVAILABLE_TODAY: COLORS.statusUnavailable,
  };

  const statusColor = statusColors[status] ?? COLORS.statusUnavailable;

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.container}
      onPress={onPress}
    >
      <View
        style={[styles.avatarContainer, !story.viewed && styles.unseenStory]}
      >
        <Image
          source={{
            uri: creator.profilePicture,
          }}
          style={styles.profilePicture}
        />

        {/* Availability Badge */}

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: statusColor,
            },
          ]}
        >
          <MaterialCommunityIcons
            name="chef-hat"
            size={10}
            color={COLORS.white}
          />
        </View>
      </View>

      <Text numberOfLines={1} style={styles.name}>
        {creator.name}
      </Text>
    </TouchableOpacity>
  );
};

export default StoryItem;
