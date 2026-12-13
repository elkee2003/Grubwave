// For Videos, These are the creator's content. Think TikTok profile: Burger Recipe, Kitchen BTS, Moringing Prep, Customer Reaction. Not every video has to sell food, some are simply content that helps the creator grow.
import { FlatList, Text, View } from "react-native";

import PostCard from "./PostCard";

import styles from "./styles";

function Videos({ creator, posts = [], onToggleLike, onToggleSave }) {
  //-----------------------------------------
  // Empty State
  //-----------------------------------------

  if (posts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No Videos Yet</Text>

        <Text style={styles.emptySubtitle}>
          {creator?.name} hasn't shared any content yet.
        </Text>
      </View>
    );
  }

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <PostCard
          creator={creator}
          post={item}
          onToggleLike={onToggleLike}
          onToggleSave={onToggleSave}
        />
      )}
    />
  );
}

export default Videos;
