import { Text, View } from "react-native";

import styles from "./styles";

//-----------------------------------------
// Category Labels
//-----------------------------------------

const CATEGORY_LABELS = {
  LIVE_ANNOUNCEMENT: "🔴 Live",
  TIP: "💡 Tip",
  BEHIND_THE_SCENES: "🎬 Behind the Scenes",
  EQUIPMENT: "🍳 Equipment",
  QNA: "❓ Q&A",
  GENERAL: "📝 Update",
};

function PostInfo({ post }) {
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
            Category
      ---------------------------------------*/}

      <View style={styles.categoryBadge}>
        <Text style={styles.category}>
          {CATEGORY_LABELS[post.category] ?? post.category}
        </Text>
      </View>

      {/*---------------------------------------
            Title
      ---------------------------------------*/}

      {!!post.title && <Text style={styles.title}>{post.title}</Text>}

      {/*---------------------------------------
            Caption
      ---------------------------------------*/}

      {!!post.caption && <Text style={styles.caption}>{post.caption}</Text>}
    </View>
  );
}

export default PostInfo;
