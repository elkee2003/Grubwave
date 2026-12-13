import { FontAwesome } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../theme";
import styles from "./styles";

const CommentItem = ({ comment, user }) => {
  if (!comment || !user) return null;

  const time = new Date(comment.createdAt).toLocaleDateString();

  const hasLikes = comment.likes > 0;

  return (
    <View style={styles.container}>
      <Image source={{ uri: user.profilePicture }} style={styles.avatar} />

      <View style={styles.content}>
        {/* Header */}

        <View style={styles.header}>
          <Text style={styles.username}>@{user.username}</Text>

          <Text style={styles.time}>{time}</Text>
        </View>

        {/* Comment */}

        <Text style={styles.comment}>{comment.comment}</Text>

        {/* Footer */}

        <View style={styles.footer}>
          <TouchableOpacity activeOpacity={0.8} style={styles.action}>
            <FontAwesome
              name="heart"
              size={15}
              color={hasLikes ? COLORS.primary : COLORS.textMuted}
            />

            <Text style={styles.actionText}>{comment.likes}</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8}>
            <Text style={styles.reply}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CommentItem;
