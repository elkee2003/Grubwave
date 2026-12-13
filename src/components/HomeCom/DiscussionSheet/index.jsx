import BottomSheet, { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { useMemo, useState } from "react";
import { Text, View } from "react-native";

import CommentInput from "./CommentInput";
import CommentItem from "./CommentItem";

import styles from "./styles";

const DiscussionSheet = ({
  bottomSheetRef,
  listing,
  comments = [],
  users = [],
}) => {
  //-----------------------------------------
  // State
  //-----------------------------------------

  const [comment, setComment] = useState("");

  //-----------------------------------------
  // Bottom Sheet
  //-----------------------------------------

  const snapPoints = useMemo(() => ["65%", "95%"], []);

  //-----------------------------------------
  // Comments
  //-----------------------------------------

  const commentData = useMemo(() => {
    return comments.map((comment) => ({
      comment,
      user: users.find((user) => user.id === comment.userId),
    }));
  }, [comments, users]);

  //-----------------------------------------
  // Render Comment
  //-----------------------------------------

  const renderComment = ({ item }) => (
    <CommentItem comment={item.comment} user={item.user} />
  );

  //-----------------------------------------
  // Send Comment
  //-----------------------------------------

  const handleSend = () => {
    if (!comment.trim()) return;

    console.log(comment);

    setComment("");
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Discussion</Text>

        <Text style={styles.subtitle}>
          {listing?.comments?.toLocaleString()} Comments
        </Text>
      </View>

      <BottomSheetFlatList
        data={commentData}
        keyExtractor={(item) => item.comment.id}
        renderItem={renderComment}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      <CommentInput
        value={comment}
        onChangeText={setComment}
        onSend={handleSend}
      />
    </BottomSheet>
  );
};

export default DiscussionSheet;
