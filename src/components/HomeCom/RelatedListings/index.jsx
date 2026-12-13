import { router } from "expo-router";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";

import Availability from "../Shared/Availability";

import { availability as availabilityData } from "../../dummyData/availabilitydummydata";
import { listings } from "../../dummyData/listingsdummydata";

import styles from "./styles";

function RelatedListings({ creator, currentListingId }) {
  //-----------------------------------------
  // Data
  //-----------------------------------------

  const creatorListings = listings.filter(
    (listing) =>
      listing.creatorId === creator?.id && listing.id !== currentListingId,
  );

  //-----------------------------------------
  // Empty
  //-----------------------------------------

  if (creatorListings.length === 0) {
    return null;
  }

  //-----------------------------------------
  // Open Listing
  //-----------------------------------------

  const handleOpenListing = (listingId) => {
    router.push({
      pathname: "/(tabs)/home/listing-details",

      params: {
        listingId,
      },
    });
  };

  //-----------------------------------------
  // Render Item
  //-----------------------------------------

  const renderItem = ({ item }) => {
    const listingAvailability = availabilityData.find(
      (availability) => availability.listingId === item.id,
    );

    const thumbnail =
      item.media.find((media) => media.type === "image")?.url ??
      item.media[0]?.thumbnail;

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.card}
        onPress={() => handleOpenListing(item.id)}
      >
        <Image
          source={{ uri: thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.content}>
          <Text numberOfLines={1} style={styles.title}>
            {item.title}
          </Text>

          <Text style={styles.price}>₦{item.price.toLocaleString()}</Text>

          <Availability availability={listingAvailability} variant="compact" />
        </View>
      </TouchableOpacity>
    );
  };

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>More from {creator?.name}</Text>

      <FlatList
        horizontal
        data={creatorListings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

export default RelatedListings;
