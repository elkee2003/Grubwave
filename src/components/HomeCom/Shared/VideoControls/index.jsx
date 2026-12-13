import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

const VideoControls = ({
  remainingTime,
  playing,
  muted,
  onTogglePlay,
  onToggleMute,
}) => {
  //-----------------------------------------
  // Format Duration
  //-----------------------------------------

  const formatDuration = (seconds) => {
    if (seconds == null || Number.isNaN(seconds)) {
      return "0:00";
    }

    const total = Math.max(0, Math.ceil(seconds));

    const mins = Math.floor(total / 60);
    const secs = total % 60;

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View pointerEvents="box-none" style={styles.container}>
      {/* Remaining Time */}

      <Text style={styles.duration}>{formatDuration(remainingTime)}</Text>

      {/* Play / Pause */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.playPauseButton}
        onPress={onTogglePlay}
      >
        <Ionicons
          name={playing ? "pause" : "play"}
          size={22}
          color={COLORS.white}
        />
      </TouchableOpacity>

      {/* Mute */}

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.muteButton}
        onPress={onToggleMute}
      >
        <Ionicons
          name={muted ? "volume-mute" : "volume-high"}
          size={22}
          color={COLORS.white}
        />
      </TouchableOpacity>
    </View>
  );
};

export default VideoControls;
