import { useCallback, useMemo, useRef, useState } from "react";
import { FlatList, Image, View } from "react-native";

import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";

import Pagination from "../Shared/Pagination";
import VideoControls from "../Shared/VideoControls";
import VideoPlayer from "../Shared/VideoPlayer";

import GalleryHeaderActions from "./GalleryHeaderActions";

import styles from "./styles";

const DEFAULT_HEIGHT = 300;
const CARD_HEIGHT = 290;

const Gallery = ({
  //-----------------------------------------
  // Variant
  //-----------------------------------------

  variant = "details",
  height,

  //-----------------------------------------
  // Data
  //-----------------------------------------

  media = [],
  listing,
  creator,

  //-----------------------------------------
  // Social
  //-----------------------------------------

  reviewsCount = 0,

  liked,
  likesCount,
  saved,

  onLike,
  onSave,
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

  const [playing, setPlaying] = useState(false);

  const [muted, setMuted] = useState(false);

  const [remainingTime, setRemainingTime] = useState(0);

  //-----------------------------------------
  // Variant
  //-----------------------------------------

  const isDetails = variant === "details";

  const isMenu = variant === "menu";

  //-----------------------------------------
  // Gallery Height
  //-----------------------------------------

  const galleryHeight = useMemo(() => {
    return height ?? (isMenu ? CARD_HEIGHT : DEFAULT_HEIGHT);
  }, [height, isMenu]);

  //-----------------------------------------
  // Horizontal Paging
  //-----------------------------------------

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (!viewableItems.length) return;

    setCurrentIndex(viewableItems[0].index);
  }).current;

  //-----------------------------------------
  // Toggle Play
  //-----------------------------------------

  const handleTogglePlay = () => {
    const currentMedia = media[currentIndex];

    if (!currentMedia) return;

    if (currentMedia.type !== "video") return;

    videoRefs.current[currentMedia.id]?.togglePlay();
  };

  //-----------------------------------------
  // Toggle Mute
  //-----------------------------------------

  const handleToggleMute = () => {
    const currentMedia = media[currentIndex];

    if (!currentMedia) return;

    if (currentMedia.type !== "video") return;

    videoRefs.current[currentMedia.id]?.toggleMute();
  };

  //-----------------------------------------
  // Single Tap
  //-----------------------------------------

  const handleSingleTap = useCallback(() => {
    handleTogglePlay();
  }, []);

  //-----------------------------------------
  // Gesture
  //-----------------------------------------

  const singleTapGesture = useMemo(
    () =>
      Gesture.Tap()
        .maxDuration(250)
        .maxDistance(8)
        .onEnd((_, success) => {
          if (success) {
            runOnJS(handleSingleTap)();
          }
        }),
    [handleSingleTap],
  );

  //-----------------------------------------
  // Render Media
  //-----------------------------------------

  const renderMedia = ({ item, index }) => (
    <View
      style={[
        styles.mediaContainer,
        {
          height: galleryHeight,
        },
      ]}
    >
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
          isListingActive
          isCurrentMedia={currentIndex === index}
          onPlayingChange={setPlaying}
          onMutedChange={setMuted}
          onRemainingTimeChange={setRemainingTime}
        />
      ) : (
        <Image
          source={{ uri: item.url }}
          resizeMode="cover"
          style={[
            styles.media,
            {
              height: galleryHeight,
            },
          ]}
        />
      )}
    </View>
  );

  //-----------------------------------------
  // Current Media
  //-----------------------------------------

  const currentMedia = media[currentIndex];

  const isVideo = currentMedia?.type === "video";

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View
      style={[
        styles.container,
        {
          height: galleryHeight,
        },
      ]}
    >
      <GestureDetector gesture={singleTapGesture}>
        <View style={{ flex: 1 }}>
          <FlatList
            style={{ height: galleryHeight }}
            ref={flatListRef}
            horizontal
            pagingEnabled
            nestedScrollEnabled
            data={media}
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

      {isDetails && (
        <GalleryHeaderActions
          listing={listing}
          creator={creator}
          liked={liked}
          likesCount={likesCount}
          saved={saved}
          reviewsCount={reviewsCount}
          onLike={onLike}
          onSave={onSave}

          // setLiked={setLiked}
          // setLikesCount={setLikesCount}
          // setSaved={setSaved}
        />
      )}

      {isDetails && isVideo && (
        <VideoControls
          remainingTime={remainingTime}
          playing={playing}
          muted={muted}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
        />
      )}

      <Pagination total={media.length} currentIndex={currentIndex} />
    </View>
  );
};

export default Gallery;
