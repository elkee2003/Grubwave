import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import EmptyFeed from "./EmptyFeed";
import FeedCard from "./FeedCard";
import LoadingFooter from "./LoadingFooter";
import SkeletonCard from "./SkeletonCard";
import StoryBar from "./StoryBar";

import { COLORS } from "../../theme";
import styles from "./styles";

const Feed = ({
  listings,
  creators,
  availability,
  stories,
  comments,
  users,
  onOpenStory,
  onOpenDiscussion,
  isFeedFocused,
}) => {
  //-----------------------------------------
  // Feed State
  //-----------------------------------------

  const [feedListings, setFeedListings] = useState([]);

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [loadingMore, setLoadingMore] = useState(false);

  const [hasMore, setHasMore] = useState(true);

  const [activeListingId, setActiveListingId] = useState(null);

  //-----------------------------------------
  // Initial Load
  //-----------------------------------------

  const loadFeed = useCallback(async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setFeedListings(listings);

    if (listings.length > 0) {
      setActiveListingId(listings[0].id);
    }

    setLoading(false);
  }, [listings]);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  //-----------------------------------------
  // Pull To Refresh
  //-----------------------------------------

  const handleRefresh = useCallback(async () => {
    if (refreshing) return;

    setRefreshing(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Later:
    // const refreshedFeed = await API.fetchFeed();

    setFeedListings(listings);

    if (listings.length > 0) {
      setActiveListingId(listings[0].id);
    }

    setRefreshing(false);
  }, [refreshing, listings]);

  //-----------------------------------------
  // Infinite Scroll
  //-----------------------------------------

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || !hasMore) {
      return;
    }

    setLoadingMore(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    //---------------------------------------
    // Dummy Data
    //---------------------------------------

    // Prevent endless loading while
    // using dummy data.

    setHasMore(false);

    setLoadingMore(false);

    //---------------------------------------
    // Later with API
    //---------------------------------------

    // const nextPage = await fetchNextPage();
    //
    // if(nextPage.length === 0){
    //     setHasMore(false);
    // }else{
    //     setFeedListings(prev => [
    //         ...prev,
    //         ...nextPage,
    //     ]);
    // }
  }, [loadingMore, hasMore, listings]);

  //-----------------------------------------
  // Active Feed Card
  //-----------------------------------------

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0 && viewableItems[0].item) {
      setActiveListingId(viewableItems[0].item.id);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 70,
  }).current;

  //-----------------------------------------
  // Story Data
  //-----------------------------------------

  const storyData = useMemo(() => {
    return stories
      .map((story) => {
        const creator = creators.find((item) => item.id === story.creatorId);

        if (!creator) {
          console.warn(
            `Creator not found for story ${story.id}. creatorId=${story.creatorId}`,
          );

          return null;
        }

        const creatorAvailability = availability.find(
          (item) => item.creatorId === creator.id,
        );

        return {
          story,
          creator,
          status: creatorAvailability?.status ?? "NOT_AVAILABLE_TODAY",
        };
      })
      .filter(Boolean);
  }, [stories, creators, availability]);

  //-----------------------------------------
  // Story Header
  //-----------------------------------------

  const headerComponent = useMemo(
    () => <StoryBar stories={storyData} onOpenStory={onOpenStory} />,
    [storyData, onOpenStory],
  );

  //-----------------------------------------
  // Render Feed Card
  //-----------------------------------------

  const renderFeedCard = useCallback(
    ({ item }) => {
      const creator = creators.find((creator) => creator.id === item.creatorId);

      const listingAvailability = availability.find(
        (availability) => availability.listingId === item.id,
      );

      const listingComments = comments.filter(
        (comment) => comment.listingId === item.id,
      );

      return (
        <FeedCard
          listing={item}
          creator={creator}
          listingAvailability={listingAvailability}
          comments={listingComments}
          users={users}
          onOpenDiscussion={onOpenDiscussion}
          isActive={isFeedFocused && activeListingId === item.id}
        />
      );
    },
    [
      creators,
      availability,
      comments,
      users,
      activeListingId,
      isFeedFocused,
      onOpenDiscussion,
    ],
  );

  //-----------------------------------------
  // Skeleton
  //-----------------------------------------

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </View>
    );
  }

  //-----------------------------------------
  // Empty Feed
  //-----------------------------------------

  if (feedListings.length === 0) {
    return <EmptyFeed />;
  }

  //-----------------------------------------
  // Feed
  //-----------------------------------------

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      data={feedListings}
      keyboardShouldPersistTaps="handled"
      scrollEventThrottle={16}
      renderItem={renderFeedCard}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={headerComponent}
      ListFooterComponent={loadingMore ? <LoadingFooter /> : null}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={COLORS.primary}
          colors={[COLORS.primary]}
          progressBackgroundColor={COLORS.background}
        />
      }
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      initialNumToRender={2}
      maxToRenderPerBatch={2}
      windowSize={3}
      removeClippedSubviews
      updateCellsBatchingPeriod={50}
    />
  );
};

export default Feed;
