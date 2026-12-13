import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Gallery from "../../Gallery";
import Nutrition from "../../Nutrition";
import RelatedListings from "../../RelatedListings";
import Availability from "../../Shared/Availability";
import PurchaseBar from "../PurchaseBar";
import Reviews from "../Reviews";

import styles from "./styles";

function ListingDetailsMain({
  listing,
  creator,
  users,
  availability,
  reviews = [],
}) {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!listing) {
    return null;
  }

  //-----------------------------------------
  // State
  //-----------------------------------------

  const [liked, setLiked] = useState(listing.liked ?? false);

  const [likesCount, setLikesCount] = useState(listing.likes ?? 0);

  const [saved, setSaved] = useState(listing.saved ?? false);

  //-----------------------------------------
  // Like
  //-----------------------------------------

  const handleLike = () => {
    if (liked) {
      setLiked(false);

      setLikesCount((previous) => Math.max(0, previous - 1));
    } else {
      setLiked(true);

      setLikesCount((previous) => previous + 1);
    }
  };

  //-----------------------------------------
  // Save
  //-----------------------------------------

  const handleSave = () => {
    setSaved((previous) => !previous);
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* -----------------------------------------
            Gallery
        ----------------------------------------- */}

          <Gallery
            variant="details"
            media={listing.media}
            listing={listing}
            creator={creator}
            liked={liked}
            likesCount={likesCount}
            saved={saved}
            reviewsCount={reviews.length}
            onLike={handleLike}
            onSave={handleSave}
          />

          {/* -----------------------------------------
            Basic Information
        ----------------------------------------- */}

          <View style={styles.section}>
            <Text style={styles.title}>{listing.title}</Text>

            <Text style={styles.price}>
              {listing.currency === "NGN"
                ? `₦${listing.price.toLocaleString()}`
                : `${listing.currency} ${listing.price}`}
            </Text>

            <Text style={styles.shortDescription}>
              {listing.shortDescription}
            </Text>
          </View>

          {/* -----------------------------------------
            Availability
        ----------------------------------------- */}

          <Availability availability={availability} variant="full" />

          {/* -----------------------------------------
            Description
        ----------------------------------------- */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>

            <Text style={styles.bodyText}>{listing.description}</Text>
          </View>

          {/* -----------------------------------------
            Ingredients
        ----------------------------------------- */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>

            <View style={styles.chipsContainer}>
              {listing.ingredients.map((ingredient) => (
                <View key={ingredient} style={styles.chip}>
                  <Text style={styles.chipText}>{ingredient}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* -----------------------------------------
            Allergens
        ----------------------------------------- */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Allergens</Text>

            {listing.allergens.length === 0 ? (
              <Text style={styles.bodyText}>No known allergens.</Text>
            ) : (
              <View style={styles.chipsContainer}>
                {listing.allergens.map((item) => (
                  <View key={item} style={styles.allergenChip}>
                    <Text style={styles.allergenText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* -----------------------------------------
            Badges
        ----------------------------------------- */}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Badges</Text>

            <View style={styles.chipsContainer}>
              {listing.badges?.map((badge) => (
                <View key={badge} style={styles.badge}>
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* -----------------------------------------
            Nutrition
        ----------------------------------------- */}

          <Nutrition
            nutrition={listing.nutrition}
            prepTime={listing.prepTime}
            servingSize={listing.servingSize}
          />

          {/* -----------------------------------------
            Reviews
        ----------------------------------------- */}

          <Reviews reviews={reviews} creator={creator} users={users} />

          {/* -----------------------------------------
            Related Listings
        ----------------------------------------- */}

          <RelatedListings creator={creator} currentListingId={listing.id} />
        </ScrollView>
        <PurchaseBar listing={listing} availability={availability} />
      </View>
    </SafeAreaView>
  );
}

export default ListingDetailsMain;
