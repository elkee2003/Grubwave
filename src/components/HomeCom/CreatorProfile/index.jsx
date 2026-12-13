import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import StoryViewer from "../StoryViewer";
import CreatorProfile from "./CreatorProfileMain";

import { availability } from "../../../components/dummyData/availabilitydummydata";
import { creators } from "../../../components/dummyData/creatordummydata";
import { listings } from "../../../components/dummyData/listingsdummydata";
import { posts } from "../../../components/dummyData/postdummydata";
import { reviews } from "../../../components/dummyData/reviewdummydata";
import { stories } from "../../../components/dummyData/storiesdummydata";
import { users } from "../../../components/dummyData/usersdummydata";

const CreatorProfileScreen = () => {
  //-----------------------------------------
  // Params
  //-----------------------------------------

  const { creatorId } = useLocalSearchParams();

  // State
  const [storyViewerVisible, setStoryViewerVisible] = useState(false);

  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);

  //-----------------------------------------
  // Creator
  //-----------------------------------------

  const creator = creators.find((item) => item.id === creatorId);

  //-----------------------------------------
  // Creator Listings
  //-----------------------------------------

  const creatorListings = listings.filter(
    (item) => item.creatorId === creatorId,
  );

  //-----------------------------------------
  // Creator Posts
  //-----------------------------------------

  const creatorPosts = posts.filter((item) => item.creatorId === creatorId);

  //-----------------------------------------
  // Creator Stories
  //-----------------------------------------

  const creatorStories = stories.filter((item) => item.creatorId === creatorId);

  //-----------------------------------------
  // Creator Reviews
  //-----------------------------------------

  const creatorReviews = reviews.filter((item) => item.creatorId === creatorId);

  //-----------------------------------------
  // Creator Availability
  //-----------------------------------------

  const creatorAvailability = availability.filter(
    (item) => item.creatorId === creatorId,
  );

  //-----------------------------------------
  // Open Story function
  //-----------------------------------------

  const handleOpenStory = (storyId) => {
    const index = creatorStories.findIndex((story) => story.id === storyId);

    if (index === -1) return;

    setSelectedStoryIndex(index);

    setStoryViewerVisible(true);
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={{ flex: 1 }}>
      <CreatorProfile
        creator={creator}
        users={users}
        posts={creatorPosts}
        listings={creatorListings}
        stories={creatorStories}
        reviews={creatorReviews}
        availability={creatorAvailability}
        onOpenStory={handleOpenStory}
      />

      <StoryViewer
        visible={storyViewerVisible}
        creator={creator}
        stories={creatorStories}
        initialIndex={selectedStoryIndex}
        onClose={() => setStoryViewerVisible(false)}
      />
    </View>
  );
};

export default CreatorProfileScreen;
