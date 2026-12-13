import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Pressable, Text, View } from "react-native";

import styles from "./styles";

function PostActions({ post, onToggleLike, onToggleSave }) {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!post) {
    return null;
  }

  //-----------------------------------------
  // Handlers
  //-----------------------------------------

  const handleLike = () => {
    onToggleLike?.(post.id);
  };

  const handleSave = () => {
    onToggleSave?.(post.id);
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/*---------------------------------------
            Like
      ---------------------------------------*/}

      <Pressable style={styles.action} onPress={handleLike}>
        <MaterialCommunityIcons
          name={post.liked ? "heart" : "heart-outline"}
          size={24}
          color={post.liked ? "#EF4444" : "#FFFFFF"}
        />

        <Text style={styles.text}>{post.likes}</Text>
      </Pressable>

      {/*---------------------------------------
            Comments
      ---------------------------------------*/}

      <Pressable style={styles.action}>
        <MaterialCommunityIcons
          name="comment-outline"
          size={24}
          color="#FFFFFF"
        />

        <Text style={styles.text}>{post.comments}</Text>
      </Pressable>

      {/*---------------------------------------
            Share
      ---------------------------------------*/}

      <Pressable style={styles.action}>
        <MaterialCommunityIcons
          name="share-outline"
          size={24}
          color="#FFFFFF"
        />

        <Text style={styles.text}>{post.shares}</Text>
      </Pressable>

      <View style={styles.spacer} />

      {/*---------------------------------------
            Save
      ---------------------------------------*/}

      <Pressable style={styles.action} onPress={handleSave}>
        <MaterialCommunityIcons
          name={post.saved ? "bookmark" : "bookmark-outline"}
          size={24}
          color="#FFFFFF"
        />
      </Pressable>
    </View>
  );
}

export default PostActions;
