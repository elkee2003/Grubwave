import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

const Availability = ({ availability, variant = "compact" }) => {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!availability) {
    return null;
  }

  //-----------------------------------------
  // Data
  //-----------------------------------------

  const {
    status,
    portionsAvailable,
    portionsSold,
    readyIn,
    nextAvailable,
    startTime,
    endTime,
  } = availability;

  //-----------------------------------------
  // Calculated Values
  //-----------------------------------------

  const portionsLeft = Math.max(portionsAvailable - portionsSold, 0);

  const progress = portionsAvailable > 0 ? portionsSold / portionsAvailable : 0;

  //-----------------------------------------
  // Status
  //-----------------------------------------

  const statusConfig = {
    AVAILABLE_TODAY: {
      color: COLORS.statusAvailable,
      label: "Available Today",
    },

    LOW_STOCK: {
      color: COLORS.statusLowStock,
      label: "Low Stock",
    },

    PREORDER: {
      color: COLORS.statusPreorder,
      label: "Pre-order",
    },

    SOLD_OUT: {
      color: COLORS.statusSoldOut,
      label: "Sold Out",
    },

    NOT_AVAILABLE_TODAY: {
      color: COLORS.statusUnavailable,
      label: "Not Available Today",
    },
  };

  const currentStatus = statusConfig[status];

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View
      style={[
        styles.container,

        variant === "full" ? styles.fullContainer : styles.compactContainer,
      ]}
    >
      {/*-------------------------------------
            Status
      -------------------------------------*/}

      <View
        style={[
          styles.statusBadge,
          {
            borderColor: currentStatus.color,
          },
        ]}
      >
        <MaterialCommunityIcons
          name="circle"
          size={9}
          color={currentStatus.color}
        />

        <Text
          style={[
            styles.status,
            {
              color: currentStatus.color,
            },
          ]}
        >
          {currentStatus.label}
        </Text>
      </View>

      {/*-------------------------------------
            Summary
      -------------------------------------*/}

      <View style={styles.summaryRow}>
        {readyIn !== null && (
          <View style={styles.summaryItem}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={15}
              color={COLORS.textSecondary}
            />

            <Text style={styles.summaryText}>{readyIn} min</Text>
          </View>
        )}

        {(status === "AVAILABLE_TODAY" || status === "LOW_STOCK") && (
          <View style={styles.summaryItem}>
            <MaterialCommunityIcons
              name="food"
              size={15}
              color={COLORS.textSecondary}
            />

            <Text style={styles.summaryText}>{portionsLeft} left</Text>
          </View>
        )}

        {status === "PREORDER" && nextAvailable && (
          <View style={styles.summaryItem}>
            <MaterialCommunityIcons
              name="calendar-clock"
              size={15}
              color={COLORS.textSecondary}
            />

            <Text style={styles.summaryText}>{nextAvailable}</Text>
          </View>
        )}
      </View>

      {/*-------------------------------------
            Full Variant
      -------------------------------------*/}

      {variant === "full" && (
        <View style={styles.detailsContainer}>
          {(status === "AVAILABLE_TODAY" || status === "LOW_STOCK") && (
            <>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${progress * 100}%`,
                      backgroundColor: currentStatus.color,
                    },
                  ]}
                />
              </View>

              <Text style={styles.progressText}>
                {portionsLeft} of {portionsAvailable} portions remaining
              </Text>
            </>
          )}

          {startTime && endTime && (
            <View style={styles.detailRow}>
              <MaterialCommunityIcons
                name="clock-time-four-outline"
                size={18}
                color={COLORS.primary}
              />

              <Text style={styles.detailText}>
                {startTime} - {endTime}
              </Text>
            </View>
          )}

          {nextAvailable && (
            <View style={styles.detailRow}>
              <MaterialCommunityIcons
                name="calendar"
                size={18}
                color={COLORS.primary}
              />

              <Text style={styles.detailText}>
                Next Available: {nextAvailable}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default Availability;
