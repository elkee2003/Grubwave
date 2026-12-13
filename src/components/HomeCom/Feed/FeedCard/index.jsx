import { useState } from "react";
import { View } from "react-native";

import ActionButtons from "./ActionButtons";
import CreatorHeader from "./CreatorHeader";
import CreatorMedia from "./CreatorMedia";
import ListingInfo from "./ListingInfo";

import styles from "./styles";

const FeedCard = ({
  listing,
  creator,
  listingAvailability,
  comments,
  users,
  isActive,
  onOpenDiscussion,
}) => {
  //-----------------------------------------
  // State
  //-----------------------------------------

  const [liked, setLiked] = useState(false);

  const [likesCount, setLikesCount] = useState(listing.likes);

  const [saved, setSaved] = useState(false);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/* -------------------------------------
            Media Section
      ------------------------------------- */}

      <View style={styles.mediaContainer}>
        {/* Creator */}
        <View style={styles.headerContainer}>
          <CreatorHeader creator={creator} />
        </View>

        {/* Creator Media */}

        <CreatorMedia
          listing={listing}
          liked={liked}
          setLiked={setLiked}
          likesCount={likesCount}
          setLikesCount={setLikesCount}
          isActive={isActive}
        />

        {/* Floating Actions */}
        <View style={styles.actionsContainer}>
          <ActionButtons
            listing={listing}
            creator={creator}
            liked={liked}
            setLiked={setLiked}
            likesCount={likesCount}
            setLikesCount={setLikesCount}
            saved={saved}
            setSaved={setSaved}
            onPressComments={() => onOpenDiscussion(listing, comments)}
          />
        </View>
      </View>

      {/* -------------------------------------
            Bottom Listing Card
      ------------------------------------- */}

      <View style={styles.listingContainer}>
        <ListingInfo
          listing={listing}
          listingAvailability={listingAvailability}
        />
      </View>
    </View>
  );
};

export default FeedCard;
