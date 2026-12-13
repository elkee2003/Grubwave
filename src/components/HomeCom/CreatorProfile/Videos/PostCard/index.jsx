import { View } from "react-native";

import Gallery from "../../../Gallery";

import PostActions from "./PostActions";
import PostInfo from "./PostInfo";

import styles from "./styles";

function PostCard({ creator, post, onToggleLike, onToggleSave }) {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!post) {
    return null;
  }

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/*---------------------------------------
            Media
      ---------------------------------------*/}

      <Gallery creator={creator} media={post.media} variant="post" />

      {/*---------------------------------------
            Information
      ---------------------------------------*/}

      <PostInfo post={post} />

      {/*---------------------------------------
            Actions
      ---------------------------------------*/}

      <PostActions
        post={post}
        onToggleLike={onToggleLike}
        onToggleSave={onToggleSave}
      />
    </View>
  );
}

export default PostCard;
