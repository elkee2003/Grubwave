import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

const StoryFooter = ({ story }) => {
  if (!story) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Caption */}

      {story.caption ? (
        <Text style={styles.caption}>{story.caption}</Text>
      ) : null}

      {/* Location */}

      {story.location ? (
        <View style={styles.locationRow}>
          <Ionicons name="location" size={14} color={COLORS.white} />

          <Text style={styles.location}>{story.location}</Text>
        </View>
      ) : null}

      {/* Hint */}

      {story.listingId && (
        <View style={styles.hintContainer}>
          <Text style={styles.hint}>↑ Swipe up to view listing</Text>
        </View>
      )}
    </View>
  );
};

export default StoryFooter;
