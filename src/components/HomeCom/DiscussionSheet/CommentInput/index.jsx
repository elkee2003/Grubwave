import { Feather } from "@expo/vector-icons";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import { TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../theme";
import styles from "./styles";

const CommentInput = ({ value, onChangeText, onSend }) => {
  const hasText = value.trim().length > 0;

  return (
    <View style={styles.container}>
      <BottomSheetTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Write a comment..."
        placeholderTextColor={COLORS.textMuted}
        style={styles.input}
        multiline
        maxLength={500}
      />

      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.sendButton, hasText && styles.sendButtonActive]}
        onPress={onSend}
        disabled={!hasText}
      >
        <Feather
          name="send"
          size={18}
          color={hasText ? COLORS.white : COLORS.textMuted}
        />
      </TouchableOpacity>
    </View>
  );
};

export default CommentInput;
