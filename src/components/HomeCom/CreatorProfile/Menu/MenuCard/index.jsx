import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../../../theme";

import Gallery from "../../../Gallery";
import styles from "./styles";

const MenuCard = ({
  listing,
  creator,
  availability,
  onToggleLike,
  onToggleSave,
}) => {
  const router = useRouter();

  const liked = listing.liked ?? false;
  const saved = listing.saved ?? false;
  const likesCount = listing.likes ?? 0;

  //-----------------------------------------
  // Media
  //-----------------------------------------

  const media = useMemo(() => {
    return listing.media ?? [];
  }, [listing.media]);

  //-----------------------------------------
  // Badges
  //-----------------------------------------

  const badges = useMemo(() => {
    return listing.badges ?? [];
  }, [listing.badges]);

  //-----------------------------------------
  // Price
  //-----------------------------------------

  const formattedPrice = useMemo(() => {
    const price = Number(listing.price ?? 0);

    return new Intl.NumberFormat("en-NG", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  }, [listing.price]);

  //-----------------------------------------
  // Prep Time
  //-----------------------------------------

  const prepTime = useMemo(() => {
    if (!listing.prepTime) {
      return null;
    }

    return `${listing.prepTime} mins`;
  }, [listing.prepTime]);

  //-----------------------------------------
  // Creator
  //-----------------------------------------

  const creatorName = useMemo(() => {
    return creator?.name ?? "";
  }, [creator]);

  const creatorUsername = useMemo(() => {
    return creator?.username ?? "";
  }, [creator]);

  const verified = useMemo(() => {
    return creator?.verified ?? false;
  }, [creator]);

  //-----------------------------------------
  // Rating
  //-----------------------------------------

  const rating = useMemo(() => {
    return creator?.rating ?? 0;
  }, [creator]);

  const reviewCount = useMemo(() => {
    return creator?.reviewCount ?? 0;
  }, [creator]);

  //-----------------------------------------
  // Availability
  //-----------------------------------------

  const availabilityData = useMemo(() => {
    return (
      availability ?? {
        status: "NOT_AVAILABLE_TODAY",
      }
    );
  }, [availability]);

  //-----------------------------------------
  // Availability Label
  //-----------------------------------------

  const availabilityLabel = useMemo(() => {
    switch (availabilityData.status) {
      case "AVAILABLE_TODAY":
        return "Available Today";

      case "LOW_STOCK":
        return "Low Stock";

      case "PREORDER":
        return "Pre-order";

      case "COOKING":
        return "Cooking";

      case "SOLD_OUT":
        return "Sold Out";

      case "NOT_AVAILABLE_TODAY":
        return "Unavailable Today";

      default:
        return "Unavailable";
    }
  }, [availabilityData.status]);

  //-----------------------------------------
  // Availability Color
  //-----------------------------------------

  const availabilityColor = useMemo(() => {
    switch (availabilityData.status) {
      case "AVAILABLE_TODAY":
        return "success";

      case "LOW_STOCK":
        return "warning";

      case "PREORDER":
        return "primary";

      case "COOKING":
        return "primary";

      case "SOLD_OUT":
        return "danger";

      case "NOT_AVAILABLE_TODAY":
        return "muted";

      default:
        return "danger";
    }
  }, [availabilityData.status]);

  //-----------------------------------------
  // Navigation
  //-----------------------------------------

  const handleOpenListing = () => {
    router.push({
      pathname: "/home/listing-details",
      params: {
        listingId: listing.id,
      },
    });
  };

  //-----------------------------------------
  // Like
  //-----------------------------------------
  const handleLike = () => {
    onToggleLike?.(listing.id);
  };

  //-----------------------------------------
  // Save
  //-----------------------------------------

  const handleSave = () => {
    onToggleSave?.(listing.id);
  };

  //-----------------------------------------
  // Order
  //-----------------------------------------

  const handleOrder = () => {
    handleOpenListing();
  };

  //-----------------------------------------
  // Gallery Props
  //-----------------------------------------

  const galleryProps = useMemo(
    () => ({
      variant: "menu",

      media,
      listing,
      creator,

      liked,
      likesCount,
      saved,

      onLike: handleLike,
      onSave: handleSave,
      onPress: handleOpenListing,
    }),
    [
      media,
      listing,
      creator,
      liked,
      likesCount,
      saved,
      handleLike,
      handleSave,
      handleOpenListing,
    ],
  );

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <Gallery {...galleryProps} />

      <View style={styles.content}>
        {/* -------------------------------------
            Badges
        ------------------------------------- */}

        {badges.length > 0 && (
          <View style={styles.badgesContainer}>
            {badges.map((badge) => (
              <View key={badge} style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ))}
          </View>
        )}

        {/* -------------------------------------
            Title
        ------------------------------------- */}

        <Text style={styles.title}>{listing.title}</Text>

        {/* -------------------------------------
            Description
        ------------------------------------- */}

        {!!listing.shortDescription && (
          <Text style={styles.description} numberOfLines={2}>
            {listing.shortDescription}
          </Text>
        )}

        {/* -------------------------------------
            Creator
        ------------------------------------- */}

        <View style={styles.creatorContainer}>
          <View style={styles.creatorInfo}>
            <Text style={styles.creatorName}>{creatorName}</Text>

            {!!creatorUsername && (
              <Text style={styles.creatorUsername}>@{creatorUsername}</Text>
            )}
          </View>

          {verified && (
            <MaterialIcons name="verified" size={18} color={COLORS.verified} />
          )}
        </View>

        {/* -------------------------------------
            Rating
        ------------------------------------- */}

        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color="#FFC107" />

          <Text style={styles.rating}>{rating.toFixed(1)}</Text>

          <Text style={styles.reviewCount}>({reviewCount} reviews)</Text>
        </View>

        {/* -------------------------------------
            Divider
        ------------------------------------- */}

        <View style={styles.divider} />

        {/* -------------------------------------
            Price & Prep Time
        ------------------------------------- */}

        <View style={styles.priceRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Price</Text>

            <Text style={styles.price}>₦{formattedPrice}</Text>
          </View>

          {prepTime && (
            <View style={styles.prepContainer}>
              <Ionicons
                name="time-outline"
                size={18}
                color={COLORS.textSecondary}
              />

              <Text style={styles.prepTime}>{prepTime}</Text>
            </View>
          )}
        </View>

        {/* -------------------------------------
            Availability
        ------------------------------------- */}

        <View style={styles.availabilityRow}>
          <View style={[styles.availabilityBadge, styles[availabilityColor]]}>
            <Text style={styles.availabilityText}>{availabilityLabel}</Text>
          </View>
        </View>

        {/* -------------------------------------
            Order Button
        ------------------------------------- */}

        <View style={styles.actionsContainer}>
          <Pressable style={styles.orderButton} onPress={handleOrder}>
            <Ionicons
              name="bag-handle-outline"
              size={18}
              color={COLORS.primary}
            />

            <Text style={styles.orderButtonText}>Order Now</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default MenuCard;
