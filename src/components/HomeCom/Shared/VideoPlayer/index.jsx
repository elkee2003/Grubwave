import { useEvent } from "expo";
import { VideoView, useVideoPlayer } from "expo-video";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import { View } from "react-native";

import BufferingOverlay from "./BufferingOverlay";
import LoadingOverlay from "./LoadingOverlay";
import PlayPauseOverlay from "./PlayPauseOverlay";
import ThumbnailOverlay from "./ThumbnailOverlay";

import styles from "./styles";

const VideoPlayer = forwardRef(
  (
    {
      source,
      thumbnail,

      isListingActive,
      isCurrentMedia,

      onPlayingChange,
      onMutedChange,
      onRemainingTimeChange,
    },
    ref,
  ) => {
    //---------------------------------------
    // State
    //---------------------------------------

    const [playing, setPlaying] = useState(false);

    const [muted, setMuted] = useState(false);

    const [userPaused, setUserPaused] = useState(false);

    const [hasStarted, setHasStarted] = useState(false);

    const [playPauseVisible, setPlayPauseVisible] = useState(false);

    const [playPauseType, setPlayPauseType] = useState("play");

    const [currentTime, setCurrentTime] = useState(0);

    const [duration, setDuration] = useState(0);

    //---------------------------------------
    // Refs
    //---------------------------------------

    const mounted = useRef(true);

    //---------------------------------------
    // Player
    //---------------------------------------

    const player = useVideoPlayer(source, (player) => {
      player.loop = true;

      player.muted = false;

      player.pause();

      player.timeUpdateEventInterval = 0.25;
    });

    //---------------------------------------
    // Player Status
    //---------------------------------------

    const { status } = useEvent(player, "statusChange", {
      status: player.status,
    });

    //---------------------------------------
    // Mount / Unmount
    //---------------------------------------

    useEffect(() => {
      mounted.current = true;

      return () => {
        mounted.current = false;
      };
    }, [player]);

    //---------------------------------------
    // Ready
    //---------------------------------------

    useEffect(() => {
      if (status === "readyToPlay") {
        setHasStarted(true);
      }
    }, [status]);

    //---------------------------------------
    // Playback Progress
    //---------------------------------------

    useEffect(() => {
      const interval = setInterval(() => {
        if (!mounted.current) {
          return;
        }

        setCurrentTime(player.currentTime ?? 0);

        if (player.duration) {
          setDuration(player.duration);
        }
      }, 250);

      return () => clearInterval(interval);
    }, [player]);

    //---------------------------------------
    // Remaining Time
    //---------------------------------------

    const remainingTime = Math.max(duration - currentTime, 0);

    useEffect(() => {
      if (!isCurrentMedia) {
        return;
      }

      onRemainingTimeChange?.(remainingTime);
    }, [remainingTime, isCurrentMedia, onRemainingTimeChange]);

    //---------------------------------------
    // Mute
    //---------------------------------------

    useEffect(() => {
      player.muted = muted;
    }, [muted, player]);

    useEffect(() => {
      if (!isCurrentMedia) {
        return;
      }

      onMutedChange?.(muted);
    }, [muted, isCurrentMedia, onMutedChange]);

    //---------------------------------------
    // Playing Callback
    //---------------------------------------

    useEffect(() => {
      if (!isCurrentMedia) {
        return;
      }

      onPlayingChange?.(playing);
    }, [playing, isCurrentMedia, onPlayingChange]);

    //---------------------------------------
    // Auto Playback Lifecycle
    //---------------------------------------

    useEffect(() => {
      //-----------------------------------
      // Feed card left the screen
      //-----------------------------------

      if (!isListingActive) {
        player.pause();

        setPlaying(false);

        setUserPaused(false);

        setCurrentTime(0);

        player.currentTime = 0;

        return;
      }

      //-----------------------------------
      // User swiped horizontally
      //-----------------------------------

      if (!isCurrentMedia) {
        player.pause();

        setPlaying(false);

        return;
      }

      //-----------------------------------
      // User manually paused
      //-----------------------------------

      if (userPaused) {
        return;
      }

      //-----------------------------------
      // Auto play
      //-----------------------------------

      player.play();

      setPlaying(true);
    }, [isListingActive, isCurrentMedia, userPaused, player]);

    //---------------------------------------
    // Player Controls
    //---------------------------------------

    const play = () => {
      player.play();

      setPlaying(true);

      setUserPaused(false);

      setPlayPauseType("play");

      setPlayPauseVisible(true);
    };

    const pause = () => {
      player.pause();

      setPlaying(false);

      setUserPaused(true);

      setPlayPauseType("pause");

      setPlayPauseVisible(true);
    };

    const togglePlay = () => {
      if (playing) {
        pause();
      } else {
        play();
      }
    };

    //---------------------------------------
    // Mute
    //---------------------------------------

    const toggleMute = () => {
      setMuted((previous) => !previous);
    };

    //---------------------------------------
    // Expose Methods
    //---------------------------------------

    useImperativeHandle(
      ref,
      () => ({
        play,
        pause,
        togglePlay,
        toggleMute,
      }),
      [playing, muted],
    );

    //---------------------------------------
    // Loading / Buffering
    //---------------------------------------

    const isLoading = status === "loading";

    // Expo Video currently doesn't expose a reliable buffering
    // flag across every platform, so we'll keep this for now.
    const isBuffering = false;

    //---------------------------------------
    // Thumbnail Logic
    //---------------------------------------

    /**
     * Instagram / TikTok behaviour
     *
     * Before the video has EVER started:
     *      show thumbnail
     *
     * Once playback starts:
     *      never show thumbnail again.
     *
     * Horizontal swipe:
     *      pause video
     *      keep last frame
     *
     * Buffering:
     *      keep last frame
     *
     * Vertical swipe:
     *      VideoPlayer is recreated
     *      hasStarted becomes false again
     *      thumbnail returns.
     */

    const showThumbnail = !hasStarted;

    //---------------------------------------
    // Render
    //---------------------------------------

    return (
      <View style={styles.container}>
        <VideoView
          player={player}
          style={styles.video}
          nativeControls={false}
          contentFit="cover"
          allowsFullscreen={false}
          allowsPictureInPicture={false}
          startsPictureInPictureAutomatically={false}
        />

        <ThumbnailOverlay thumbnail={thumbnail} visible={showThumbnail} />

        <LoadingOverlay loading={isLoading && !hasStarted} />

        <BufferingOverlay visible={isBuffering} />

        <PlayPauseOverlay
          visible={playPauseVisible}
          type={playPauseType}
          onFinish={() => setPlayPauseVisible(false)}
        />
      </View>
    );
  },
);

VideoPlayer.displayName = "VideoPlayer";

export default VideoPlayer;
