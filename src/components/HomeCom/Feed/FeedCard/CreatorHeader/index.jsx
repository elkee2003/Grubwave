import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../../theme";
import styles from "./styles";

const CreatorHeader = ({ creator }) => {
  if (!creator) return null;

  const location = `${creator.location.area}, ${creator.location.city}`;

  const handleOpenProfile = () => {
    router.push({
      pathname: "/home/creator-profile",
      params: {
        creatorId: creator.id,
      },
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.left}
        onPress={handleOpenProfile}
      >
        <Image source={{ uri: creator.profilePicture }} style={styles.avatar} />

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text numberOfLines={1} style={styles.name}>
              {creator.name}
            </Text>

            {creator.verified && (
              <MaterialIcons
                name="verified"
                size={16}
                color={COLORS.verified}
              />
            )}
          </View>

          <Text numberOfLines={1} style={styles.location}>
            {location}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity activeOpacity={0.85} style={styles.followButton}>
        <Text style={styles.followText}>Follow</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CreatorHeader;
