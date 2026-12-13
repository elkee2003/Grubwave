import { useCallback } from "react";
import { FlatList, View } from "react-native";

import StoryItem from "./StoryItem";

import styles from "./styles";

const StoryBar = ({ stories, onOpenStory }) => {
  //-----------------------------------------
  // Render Story
  //-----------------------------------------

  const renderStory = useCallback(
    ({ item }) => (
      <StoryItem
        story={item.story}
        creator={item.creator}
        status={item.status}
        onPress={() => onOpenStory(item.creator, item.story.id)}
      />
    ),
    [onOpenStory],
  );

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={stories}
        renderItem={renderStory}
        keyExtractor={(item) => item.story.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={5}
        removeClippedSubviews
      />
    </View>
  );
};

export default StoryBar;
