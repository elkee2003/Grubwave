import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";

import ListingDetails from "./ListingDetailsMain";

import { availability } from "../../dummyData/availabilitydummydata";
import { creators } from "../../dummyData/creatordummydata";
import { listings } from "../../dummyData/listingsdummydata";
import { reviews } from "../../dummyData/reviewdummydata";
import { users } from "../../dummyData/usersdummydata";

const ListingDetailsScreen = () => {
  //-----------------------------------------
  // Route Params
  //-----------------------------------------

  const { listingId } = useLocalSearchParams();

  //-----------------------------------------
  // Data
  //-----------------------------------------

  const listing = listings.find((item) => item.id === listingId);

  const creator = creators.find((item) => item.id === listing?.creatorId);

  const listingAvailability = availability.find(
    (item) => item.listingId === listingId,
  );

  const listingReviews = reviews.filter((item) => item.listingId === listingId);

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={{ flex: 1 }}>
      <ListingDetails
        listing={listing}
        creator={creator}
        users={users}
        availability={listingAvailability}
        reviews={listingReviews}
      />
    </View>
  );
};

export default ListingDetailsScreen;
