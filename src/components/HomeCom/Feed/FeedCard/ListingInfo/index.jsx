import { Text, TouchableOpacity, View } from "react-native";

import Availability from "../../../Shared/Availability";

import styles from "./styles";

const ListingInfo = ({ listing, listingAvailability }) => {
  return (
    <View style={styles.container}>
      {/* -----------------------------------------
            Details
      ----------------------------------------- */}

      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {listing.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {listing.shortDescription}
        </Text>

        <Text style={styles.price}>₦{listing.price.toLocaleString()}</Text>

        <Availability availability={listingAvailability} />
      </View>

      {/* -----------------------------------------
            CTA
      ----------------------------------------- */}

      <TouchableOpacity activeOpacity={0.9} style={styles.button}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ListingInfo;
