import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { availability } from "../dummyData/availabilitydummydata";
import { comments } from "../dummyData/commentsdummydata";
import { creators } from "../dummyData/creatordummydata";
import { listings } from "../dummyData/listingsdummydata";
import { stories } from "../dummyData/storiesdummydata";
import { users } from "../dummyData/usersdummydata";

import DiscussionSheet from "./DiscussionSheet";
import Feed from "./Feed";
import StoryViewer from "./StoryViewer";

import styles from "./styles";

const HomeComponent = () => {
  //---------------------------------------
  // Story Viewer State
  //---------------------------------------

  const [storyViewerVisible, setStoryViewerVisible] = useState(false);

  const [selectedCreator, setSelectedCreator] = useState(null);

  const [selectedStories, setSelectedStories] = useState([]);

  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);

  const bottomSheetRef = useRef(null);

  const [selectedListing, setSelectedListing] = useState(null);

  const [selectedComments, setSelectedComments] = useState([]);

  const [isFeedFocused, setIsFeedFocused] = useState(true);

  //---------------------------------------
  // Open Story Viewer
  //---------------------------------------

  const handleOpenStory = (creator, storyId) => {
    const creatorStories = stories.filter(
      (story) => story.creatorId === creator.id,
    );

    const initialIndex = creatorStories.findIndex(
      (story) => story.id === storyId,
    );

    setSelectedCreator(creator);

    setSelectedStories(creatorStories);

    setSelectedStoryIndex(initialIndex >= 0 ? initialIndex : 0);

    setStoryViewerVisible(true);
  };

  //---------------------------------------
  // Close Story Viewer
  //---------------------------------------

  const handleCloseStory = () => {
    setStoryViewerVisible(false);
  };

  //---------------------------------------
  // Open Discussion
  //---------------------------------------

  const handleOpenDiscussion = (listing, comments) => {
    setSelectedListing(listing);
    setSelectedComments(comments);

    bottomSheetRef.current?.snapToIndex(0);
  };

  //---------------------------------------
  // Feed Focus for videos
  //---------------------------------------
  useFocusEffect(
    useCallback(() => {
      setIsFeedFocused(true);

      return () => {
        setIsFeedFocused(false);
      };
    }, []),
  );

  //---------------------------------------
  // Render
  //---------------------------------------

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Feed
          listings={listings}
          creators={creators}
          availability={availability}
          stories={stories}
          comments={comments}
          users={users}
          onOpenStory={handleOpenStory}
          onOpenDiscussion={handleOpenDiscussion}
          isFeedFocused={isFeedFocused}
        />

        <StoryViewer
          visible={storyViewerVisible}
          creator={selectedCreator}
          stories={selectedStories}
          initialIndex={selectedStoryIndex}
          onClose={handleCloseStory}
        />

        <DiscussionSheet
          bottomSheetRef={bottomSheetRef}
          listing={selectedListing}
          comments={selectedComments}
          users={users}
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeComponent;
