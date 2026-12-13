import { useEffect, useMemo, useState } from "react";

import { Modal, StatusBar, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import StoryFooter from "./StoryFooter";
import StoryHeader from "./StoryHeader";
import StoryMedia from "./StoryMedia";
import StoryOverlay from "./StoryOverlay";
import StoryProgressBar from "./StoryProgressBar";

import styles from "./styles";

const StoryViewer = ({
  visible,

  creator,

  stories = [],

  initialIndex = 0,

  onClose,
}) => {
  //---------------------------------------
  // State
  //---------------------------------------

  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const [paused, setPaused] = useState(false);

  const [muted, setMuted] = useState(false);

  const [progress, setProgress] = useState(0);

  //---------------------------------------
  // Reset
  //---------------------------------------

  useEffect(() => {
    if (!visible) return;

    setCurrentIndex(initialIndex);

    setPaused(false);

    setProgress(0);
  }, [visible, initialIndex]);

  //---------------------------------------
  // Current Story
  //---------------------------------------

  const currentStory = useMemo(() => {
    return stories[currentIndex];
  }, [stories, currentIndex]);

  //---------------------------------------
  // Next Story
  //---------------------------------------

  const goToNextStory = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((previous) => previous + 1);

      setProgress(0);

      return;
    }

    onClose?.();
  };

  //---------------------------------------
  // Previous Story
  //---------------------------------------

  const goToPreviousStory = () => {
    if (currentIndex === 0) {
      return;
    }

    setCurrentIndex((previous) => previous - 1);

    setProgress(0);
  };

  //---------------------------------------
  // Loading
  //---------------------------------------

  if (!creator || !currentStory) {
    return null;
  }

  //---------------------------------------
  // Render
  //---------------------------------------

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      statusBarTranslucent
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <SafeAreaView style={styles.container}>
        {/* Media */}

        <View style={styles.mediaContainer}>
          <StoryMedia
            story={currentStory}
            paused={paused}
            muted={muted}
            onProgress={setProgress}
            onFinish={goToNextStory}
          />
        </View>

        {/* Overlay */}

        <StoryOverlay
          onPressLeft={goToPreviousStory}
          onPressRight={goToNextStory}
          onLongPress={() => setPaused(true)}
          onPressOut={() => setPaused(false)}
        />

        {/* Progress */}

        <StoryProgressBar
          stories={stories}
          currentIndex={currentIndex}
          progress={progress}
        />

        {/* Header */}

        <StoryHeader creator={creator} story={currentStory} onClose={onClose} />

        {/* Footer */}

        <StoryFooter story={currentStory} />
      </SafeAreaView>
    </Modal>
  );
};

export default StoryViewer;
