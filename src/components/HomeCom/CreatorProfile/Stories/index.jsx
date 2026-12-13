import { FlatList, Text, View } from "react-native";

import StoryCard from "./StoryCard";

import styles from "./styles";

function Stories({ creator, stories = [], onOpenStory }) {
  //-----------------------------------------
  // Empty State
  //-----------------------------------------

  if (stories.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No Stories Yet</Text>

        <Text style={styles.emptySubtitle}>
          {creator?.name} hasn't shared any stories yet.
        </Text>
      </View>
    );
  }

  //-----------------------------------------
  // Render Story
  //-----------------------------------------

  const renderStory = ({ item }) => (
    <StoryCard
      story={item}
      creator={creator}
      onPress={() => onOpenStory(item.id)}
    />
  );

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <FlatList
      data={stories}
      renderItem={renderStory}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={5}
      removeClippedSubviews
    />
  );
}

export default Stories;
