import { useEffect } from "react";
import { Image, View } from "react-native";

import { useVideoPlayer, VideoView } from "expo-video";

import styles from "./styles";

const IMAGE_DURATION = 5000;

const StoryMedia = ({
  story,

  paused,

  muted,

  onProgress,

  onFinish,
}) => {
  //-----------------------------------------
  // Video Player
  //-----------------------------------------

  const player = useVideoPlayer(
    story?.type === "video" ? story.url : null,
    (player) => {
      player.loop = false;

      player.muted = muted;

      player.timeUpdateEventInterval = 0.05;
    },
  );

  //-----------------------------------------
  // Pause / Resume
  //-----------------------------------------

  useEffect(() => {
    if (!player || story?.type !== "video") {
      return;
    }

    player.muted = muted;

    if (paused) {
      player.pause();
    } else {
      player.play();
    }
  }, [paused, muted, player, story]);

  //-----------------------------------------
  // Video Progress
  //-----------------------------------------

  useEffect(() => {
    if (!player || story?.type !== "video") {
      return;
    }

    const interval = setInterval(() => {
      const duration = player.duration ?? 0;

      const currentTime = player.currentTime ?? 0;

      if (duration > 0) {
        onProgress?.(currentTime / duration);

        if (currentTime >= duration) {
          clearInterval(interval);

          onFinish?.();
        }
      }
    }, 40);

    return () => clearInterval(interval);
  }, [player, story, onProgress, onFinish]);

  //-----------------------------------------
  // Image Progress
  //-----------------------------------------

  useEffect(() => {
    if (story?.type !== "image") {
      return;
    }

    let elapsed = 0;

    const interval = setInterval(() => {
      if (paused) {
        return;
      }

      elapsed += 40;

      const progress = Math.min(elapsed / IMAGE_DURATION, 1);

      onProgress?.(progress);

      if (progress >= 1) {
        clearInterval(interval);

        onFinish?.();
      }
    }, 40);

    return () => clearInterval(interval);
  }, [story, paused, onProgress, onFinish]);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  if (!story) {
    return null;
  }

  //-----------------------------------------
  // Image
  //-----------------------------------------

  if (story.type === "image") {
    return (
      <View style={styles.container}>
        <Image
          source={{
            uri: story.url,
          }}
          resizeMode="cover"
          style={styles.media}
        />
      </View>
    );
  }

  //-----------------------------------------
  // Video
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        style={styles.media}
        nativeControls={false}
        contentFit="cover"
        allowsFullscreen={false}
        allowsPictureInPicture={false}
      />
    </View>
  );
};

export default StoryMedia;
