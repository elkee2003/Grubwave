import { router } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { FlatList, Image, View } from "react-native";

import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";

import Pagination from "../../../Shared/Pagination";
import VideoControls from "../../../Shared/VideoControls";
import VideoPlayer from "../../../Shared/VideoPlayer";
import HeartAnimation from "./HeartAnimation";

import styles from "./styles";

const CreatorMedia = ({
  listing,

  isActive,

  liked,
  setLiked,

  likesCount,
  setLikesCount,
}) => {
  //-----------------------------------------
  // Refs
  //-----------------------------------------

  const flatListRef = useRef(null);

  const videoRefs = useRef({});

  //-----------------------------------------
  // State
  //-----------------------------------------

  const [currentIndex, setCurrentIndex] = useState(0);

  const [showHeartAnimation, setShowHeartAnimation] = useState(false);

  const [playing, setPlaying] = useState(false);

  const [muted, setMuted] = useState(false);

  const [remainingTime, setRemainingTime] = useState(0);

  //-----------------------------------------
  // Horizontal Paging
  //-----------------------------------------

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (!viewableItems.length) return;

    setCurrentIndex(viewableItems[0].index);
  }).current;

  //-----------------------------------------
  // Video Controls
  //-----------------------------------------

  const handleTogglePlay = useCallback(() => {
    const currentMedia = listing.media[currentIndex];

    videoRefs.current[currentMedia.id]?.togglePlay();
  }, [listing.media, currentIndex]);

  const handleToggleMute = useCallback(() => {
    const currentMedia = listing.media[currentIndex];

    videoRefs.current[currentMedia.id]?.toggleMute();
  }, [listing.media, currentIndex]);

  //-----------------------------------------
  // Like
  //-----------------------------------------

  const handleDoubleTap = useCallback(() => {
    console.log("Double tap on", listing.id);

    if (!liked) {
      setLiked(true);

      setLikesCount((previous) => previous + 1);
    }

    setShowHeartAnimation(true);
  }, [liked, setLiked, setLikesCount]);

  //-----------------------------------------
  // Navigation
  //-----------------------------------------

  const handleOpenListing = useCallback(() => {
    router.push({
      pathname: "/(tabs)/home/listing-details",
      params: {
        listingId: listing.id,
      },
    });
  }, [listing.id]);

  //-----------------------------------------
  // Gestures
  //-----------------------------------------

  const gesture = useMemo(() => {
    const singleTapGesture = Gesture.Tap()
      .numberOfTaps(1)
      .maxDuration(300)
      .maxDistance(10)
      .onEnd((_event, success) => {
        if (success) {
          runOnJS(handleOpenListing)();
        }
      });

    const doubleTapGesture = Gesture.Tap()
      .numberOfTaps(2)
      .maxDuration(300)
      .maxDelay(300)
      .maxDistance(10)
      .onEnd((_event, success) => {
        if (success) {
          runOnJS(handleDoubleTap)();
          console.log("DOUBLE TAP");
          console.log("CreatorMedia", listing.id);
        }
      });

    return Gesture.Exclusive(doubleTapGesture, singleTapGesture);
  }, [handleOpenListing, handleDoubleTap]);

  //-----------------------------------------
  // Render Media
  //-----------------------------------------

  const renderMedia = ({ item, index }) => (
    <View style={styles.mediaContainer}>
      {item.type === "video" ? (
        <VideoPlayer
          ref={(reference) => {
            if (reference) {
              videoRefs.current[item.id] = reference;
            } else {
              delete videoRefs.current[item.id];
            }
          }}
          source={item.url}
          thumbnail={item.thumbnail}
          isListingActive={isActive}
          isCurrentMedia={currentIndex === index}
          onPlayingChange={setPlaying}
          onMutedChange={setMuted}
          onRemainingTimeChange={setRemainingTime}
        />
      ) : (
        <Image
          source={{ uri: item.url }}
          style={styles.media}
          resizeMode="cover"
        />
      )}
    </View>
  );

  const currentMedia = listing.media[currentIndex];

  const isVideo = currentMedia?.type === "video";

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <GestureDetector gesture={gesture}>
        <View style={{ flex: 1 }}>
          <FlatList
            ref={flatListRef}
            horizontal
            pagingEnabled
            nestedScrollEnabled
            data={listing.media}
            renderItem={renderMedia}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            initialNumToRender={1}
            windowSize={3}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={{
              itemVisiblePercentThreshold: 80,
            }}
          />
        </View>
      </GestureDetector>

      {isVideo && (
        <VideoControls
          remainingTime={remainingTime}
          playing={playing}
          muted={muted}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
        />
      )}

      <Pagination total={listing.media.length} currentIndex={currentIndex} />

      <HeartAnimation
        visible={showHeartAnimation}
        onFinish={() => setShowHeartAnimation(false)}
      />
    </View>
  );
};

export default CreatorMedia;
