import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../../../theme";

import styles from "./styles";

const PurchaseBar = ({
  listing,
  availability,

  onAddToCart,
}) => {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!listing) {
    return null;
  }

  //-----------------------------------------
  // Data
  //-----------------------------------------

  const readyIn = availability?.readyIn;

  const status = availability?.status;

  //-----------------------------------------
  // Status Label
  //-----------------------------------------

  const statusConfig = {
    AVAILABLE_TODAY: {
      label: "Available Today",
      color: COLORS.statusAvailable,
    },

    LOW_STOCK: {
      label: "Low Stock",
      color: COLORS.statusLowStock,
    },

    PREORDER: {
      label: "Pre-order",
      color: COLORS.statusPreorder,
    },

    SOLD_OUT: {
      label: "Sold Out",
      color: COLORS.statusSoldOut,
    },

    NOT_AVAILABLE_TODAY: {
      label: "Unavailable Today",
      color: COLORS.statusUnavailable,
    },
  };

  const currentStatus =
    statusConfig[status] ?? statusConfig.NOT_AVAILABLE_TODAY;

  //-----------------------------------------
  // Disabled
  //-----------------------------------------

  const disabled = status === "SOLD_OUT" || status === "NOT_AVAILABLE_TODAY";

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {/* -------------------------------------
            Price
      ------------------------------------- */}

      <View style={styles.leftSection}>
        <Text style={styles.price}>₦{listing.price.toLocaleString()}</Text>

        <View style={styles.statusRow}>
          <MaterialCommunityIcons
            name="circle"
            size={10}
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

          {readyIn !== null && readyIn !== undefined && (
            <>
              <Text style={styles.separator}>•</Text>

              <MaterialCommunityIcons
                name="clock-outline"
                size={15}
                color={COLORS.textSecondary}
              />

              <Text style={styles.readyText}>{readyIn} mins</Text>
            </>
          )}
        </View>
      </View>

      {/* -------------------------------------
            Button
      ------------------------------------- */}

      <TouchableOpacity
        activeOpacity={0.9}
        disabled={disabled}
        onPress={onAddToCart}
        style={[styles.button, disabled && styles.disabledButton]}
      >
        <MaterialCommunityIcons
          name="cart-plus"
          size={20}
          color={COLORS.white}
        />

        <Text style={styles.buttonText}>
          {disabled ? "Unavailable" : "Add to Cart"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default PurchaseBar;
