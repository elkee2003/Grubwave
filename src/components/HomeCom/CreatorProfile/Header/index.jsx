import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

function Header({ creator }) {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!creator) {
    return null;
  }

  //-----------------------------------------
  // State
  //-----------------------------------------

  const [following, setFollowing] = useState(false);

  //-----------------------------------------
  // Helpers
  //-----------------------------------------

  const formatNumber = (number) => {
    if (number >= 1000000) {
      return `${(number / 1000000).toFixed(1)}M`;
    }

    if (number >= 1000) {
      return `${(number / 1000).toFixed(1)}K`;
    }

    return number.toString();
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/*-----------------------------------------
            Cover
      -----------------------------------------*/}

      <View style={styles.coverContainer}>
        <Image
          source={{
            uri: creator.coverPhoto,
          }}
          style={styles.coverPhoto}
        />

        {/* Back */}

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color={COLORS.white} />
        </Pressable>

        {/* Share */}

        <Pressable style={styles.shareButton}>
          <Ionicons
            name="share-social-outline"
            size={22}
            color={COLORS.white}
          />
        </Pressable>
      </View>

      {/*-----------------------------------------
            Identity
      -----------------------------------------*/}

      <View style={styles.identitySection}>
        <Image
          source={{
            uri: creator.profilePicture,
          }}
          style={styles.avatar}
        />

        <View style={styles.identityInfo}>
          {/* Name */}

          <View style={styles.nameRow}>
            <Text style={styles.name}>{creator.name}</Text>

            {creator.verified && (
              <MaterialIcons
                name="verified"
                size={20}
                color={COLORS.verified}
                style={styles.verifiedIcon}
              />
            )}
          </View>

          {/* Username */}

          <Text style={styles.username}>@{creator.username}</Text>

          {/* Location */}

          <View style={styles.locationRow}>
            <Ionicons name="location" size={14} color={COLORS.textMuted} />

            <Text style={styles.location}>
              {creator.location.area}, {creator.location.city}
            </Text>
          </View>

          {/* Bio */}

          {!!creator.bio && <Text style={styles.bio}>{creator.bio}</Text>}

          {/* Specialty */}

          {!!creator.specialty && (
            <Text style={styles.specialty}>{creator.specialty}</Text>
          )}
        </View>
      </View>

      {/*-----------------------------------------
            Rating
      -----------------------------------------*/}

      <View style={styles.ratingContainer}>
        <Ionicons name="star" size={17} color="#FFD54F" />

        <Text style={styles.ratingText}>{creator.rating}</Text>

        <Text style={styles.reviewText}>
          ({creator.reviewCount.toLocaleString()} Reviews)
        </Text>
      </View>

      {/*-----------------------------------------
            Stats
      -----------------------------------------*/}

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{creator.totalListings}</Text>

          <Text style={styles.statLabel}>Posts</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {formatNumber(creator.followers)}
          </Text>

          <Text style={styles.statLabel}>Followers</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {formatNumber(creator.totalLikes)}
          </Text>

          <Text style={styles.statLabel}>Likes</Text>
        </View>
      </View>

      {/*-----------------------------------------
            Follow
      -----------------------------------------*/}

      <Pressable
        style={[styles.followButton, following && styles.followingButton]}
        onPress={() => setFollowing((previous) => !previous)}
      >
        <Text
          style={[
            styles.followButtonText,
            following && styles.followingButtonText,
          ]}
        >
          {following ? "Following" : "Follow"}
        </Text>
      </Pressable>

      {/*-----------------------------------------
            Badges
      -----------------------------------------*/}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.badgesContainer}
      >
        {creator.badges.map((badge) => (
          <View key={badge} style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default Header;
