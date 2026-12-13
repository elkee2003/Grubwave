import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../Header";
import Menu from "../Menu";
import Reviews from "../Reviews";
import Stories from "../Stories";
import Tabs from "../Tabs";
import Videos from "../Videos";

import styles from "./styles";

const TABS = {
  VIDEOS: "VIDEOS",
  LISTINGS: "LISTINGS",
  STORIES: "STORIES",
  REVIEWS: "REVIEWS",
};

function CreatorProfileMain({
  creator,
  users,
  posts: initialPosts = [],
  listings: initialListings = [],
  stories = [],
  reviews = [],
  availability = [],
  onOpenStory,
}) {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!creator) {
    return null;
  }

  //-----------------------------------------
  // State
  //-----------------------------------------

  const [posts, setPosts] = useState(initialPosts);

  const [listings, setListings] = useState(initialListings);
  const [activeTab, setActiveTab] = useState(TABS.VIDEOS);

  //-----------------------------------------
  // Handle Toggler
  //-----------------------------------------

  // Listings
  const handleToggleLike = (listingId) => {
    setListings((previous) =>
      previous.map((listing) => {
        if (listing.id !== listingId) {
          return listing;
        }

        const liked = !listing.liked;

        return {
          ...listing,
          liked,
          likes: listing.likes + (liked ? 1 : -1),
        };
      }),
    );
  };

  const handleToggleSave = (listingId) => {
    setListings((previous) =>
      previous.map((listing) =>
        listing.id === listingId
          ? {
              ...listing,
              saved: !listing.saved,
            }
          : listing,
      ),
    );
  };

  // Posts
  const handleTogglePostLike = (postId) => {
    setPosts((previous) =>
      previous.map((post) => {
        if (post.id !== postId) {
          return post;
        }

        const liked = !post.liked;

        return {
          ...post,
          liked,
          likes: post.likes + (liked ? 1 : -1),
        };
      }),
    );
  };

  const handleTogglePostSave = (postId) => {
    setPosts((previous) =>
      previous.map((post) =>
        post.id === postId
          ? {
              ...post,
              saved: !post.saved,
            }
          : post,
      ),
    );
  };

  //-----------------------------------------
  // Current Tab
  //-----------------------------------------

  const tabContent = useMemo(() => {
    switch (activeTab) {
      case TABS.LISTINGS:
        return (
          <Menu
            creator={creator}
            listings={listings}
            availability={availability}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
          />
        );

      case TABS.STORIES:
        return (
          <Stories
            creator={creator}
            stories={stories}
            onOpenStory={onOpenStory}
          />
        );

      case TABS.REVIEWS:
        return (
          <Reviews
            creator={creator}
            users={users}
            listings={listings}
            reviews={reviews}
          />
        );

      case TABS.VIDEOS:
      default:
        return (
          <Videos
            creator={creator}
            posts={posts}
            onToggleLike={handleTogglePostLike}
            onToggleSave={handleTogglePostSave}
          />
        );
    }
  }, [
    activeTab,
    creator,
    posts,
    listings,
    stories,
    reviews,
    availability,
    onOpenStory,
  ]);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* -----------------------------------------
              Header
          ----------------------------------------- */}

          <Header creator={creator} />

          {/* -----------------------------------------
              Tabs
          ----------------------------------------- */}

          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} tabs={TABS} />

          {/* -----------------------------------------
              Active Tab
          ----------------------------------------- */}

          <View style={styles.tabContainer}>{tabContent}</View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

export default CreatorProfileMain;
