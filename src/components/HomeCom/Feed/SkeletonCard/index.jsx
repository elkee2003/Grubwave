import { View } from "react-native";

import styles from "./styles";

const SkeletonCard = () => {
  return (
    <View style={styles.container}>
      {/* -----------------------------------------
            Media Card
      ----------------------------------------- */}

      <View style={styles.mediaContainer}>
        {/* Header */}

        <View style={styles.header}>
          <View style={styles.avatar} />

          <View style={styles.headerText}>
            <View style={styles.name} />

            <View style={styles.subtitle} />
          </View>
        </View>

        {/* Media */}

        <View style={styles.media} />

        {/* Floating Actions */}

        <View style={styles.actions}>
          <View style={styles.actionCircle} />

          <View style={styles.actionCircle} />

          <View style={styles.actionCircle} />

          <View style={styles.bookmark} />
        </View>
      </View>

      {/* -----------------------------------------
            Floating Listing Card
      ----------------------------------------- */}

      <View style={styles.listingCard}>
        <View style={styles.title} />

        <View style={styles.lineLarge} />

        <View style={styles.lineMedium} />

        <View style={styles.lineSmall} />

        <View style={styles.button} />
      </View>
    </View>
  );
};

export default SkeletonCard;
