import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

function Reviews({ reviews = [], creator, users = [] }) {
  //-----------------------------------------
  // Average Rating
  //-----------------------------------------

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/*---------------------------------------
            Header
      ---------------------------------------*/}

      <View style={styles.header}>
        <View style={styles.ratingRow}>
          <FontAwesome name="star" size={22} color={COLORS.primary} />

          <Text style={styles.rating}>{averageRating}</Text>
        </View>

        <Text style={styles.reviewCount}>
          {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
        </Text>
      </View>

      {/*---------------------------------------
            Empty State
      ---------------------------------------*/}

      {reviews.length === 0 && (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={34}
            color={COLORS.textSecondary}
          />

          <Text style={styles.emptyTitle}>No Reviews Yet</Text>

          <Text style={styles.emptyText}>
            Be the first person to review this meal.
          </Text>
        </View>
      )}

      {/*---------------------------------------
            Reviews
      ---------------------------------------*/}

      {reviews.map((review) => {
        //-------------------------------------
        // Reviewer
        //-------------------------------------

        const reviewer = users.find((user) => user.id === review.userId);

        return (
          <View key={review.id} style={styles.reviewCard}>
            {/*-----------------------------------
                  Reviewer
            -----------------------------------*/}

            <View style={styles.userRow}>
              <Image
                source={{
                  uri: reviewer?.profilePicture,
                }}
                style={styles.avatar}
              />

              <View style={styles.userInfo}>
                <Text style={styles.name}>
                  {reviewer?.firstName} {reviewer?.lastName}
                </Text>

                <Text style={styles.username}>@{reviewer?.username}</Text>
              </View>
            </View>

            {/*-----------------------------------
                  Stars
            -----------------------------------*/}

            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <FontAwesome
                  key={star}
                  name={star <= review.rating ? "star" : "star-o"}
                  size={15}
                  color={COLORS.primary}
                />
              ))}
            </View>

            {/*-----------------------------------
                  Review
            -----------------------------------*/}

            <Text style={styles.review}>{review.review}</Text>

            {/*-----------------------------------
                  Helpful
            -----------------------------------*/}

            <Text style={styles.helpful}>
              👍 {review.helpfulCount} people found this helpful
            </Text>

            {/*-----------------------------------
                  Creator Reply
            -----------------------------------*/}

            {review.creatorReply?.replied && (
              <View style={styles.replyContainer}>
                <Text style={styles.replyTitle}>{creator?.name} replied</Text>

                <Text style={styles.reply}>{review.creatorReply.message}</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

export default Reviews;
