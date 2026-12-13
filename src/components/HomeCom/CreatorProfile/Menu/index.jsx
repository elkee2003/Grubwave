import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import MenuCard from "./MenuCard";

import { COLORS } from "../../../theme";

import styles from "./styles";

const Menu = ({
  listings = [],
  creator,
  availability = [],
  onToggleLike,
  onToggleSave,
}) => {
  //-----------------------------------------
  // State
  //-----------------------------------------

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");

  //-----------------------------------------
  // Categories
  //-----------------------------------------

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(listings.map((listing) => listing.category).filter(Boolean)),
    ];

    return ["All", ...uniqueCategories];
  }, [listings]);

  //-----------------------------------------
  // Filtered Listings
  //-----------------------------------------

  const filteredListings = useMemo(() => {
    let results = [...listings];

    //---------------------------------------
    // Category
    //---------------------------------------

    if (selectedCategory !== "All") {
      results = results.filter(
        (listing) => listing.category === selectedCategory,
      );
    }

    //---------------------------------------
    // Search
    //---------------------------------------

    const query = search.trim().toLowerCase();

    if (query.length > 0) {
      results = results.filter((listing) => {
        //-----------------------------------
        // Search Fields
        //-----------------------------------

        const title = listing.title?.toLowerCase() ?? "";

        const shortDescription = listing.shortDescription?.toLowerCase() ?? "";

        const category = listing.category?.toLowerCase() ?? "";

        const subCategory = listing.subCategory?.toLowerCase() ?? "";

        const tags = listing.tags?.join(" ").toLowerCase() ?? "";

        return (
          title.includes(query) ||
          shortDescription.includes(query) ||
          category.includes(query) ||
          subCategory.includes(query) ||
          tags.includes(query)
        );
      });
    }

    return results;
  }, [listings, selectedCategory, search]);

  //-----------------------------------------
  // Availability Map
  //-----------------------------------------

  const availabilityMap = useMemo(() => {
    return Object.fromEntries(
      availability.map((item) => [item.listingId, item]),
    );
  }, [availability]);

  //-----------------------------------------
  // Search
  //-----------------------------------------

  const handleSearch = (value) => {
    setSearch(value);
  };

  //-----------------------------------------
  // Category
  //-----------------------------------------

  const handleCategoryPress = (category) => {
    setSelectedCategory(category);
  };

  //-----------------------------------------
  // Render Search Bar
  //-----------------------------------------

  const renderSearchBar = () => (
    <>
      <Text style={styles.heading}>Menu</Text>

      <TextInput
        value={search}
        onChangeText={handleSearch}
        placeholder="Search meals..."
        placeholderTextColor={COLORS.textMuted}
        style={styles.searchInput}
      />
    </>
  );

  //-----------------------------------------
  // Render Categories
  //-----------------------------------------

  const renderCategories = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoriesContainer}
    >
      {categories.map((category) => {
        const active = category === selectedCategory;

        return (
          <Pressable
            key={category}
            style={[styles.categoryChip, active && styles.activeCategoryChip]}
            onPress={() => handleCategoryPress(category)}
          >
            <Text
              style={[styles.categoryText, active && styles.activeCategoryText]}
            >
              {category}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );

  //-----------------------------------------
  // Render Empty
  //-----------------------------------------

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="restaurant-outline" size={54} color={COLORS.textMuted} />

      <Text style={styles.emptyTitle}>No meals found</Text>

      <Text style={styles.emptySubtitle}>
        Try searching another meal or choose another category.
      </Text>
    </View>
  );
  //-----------------------------------------
  // Render Listing
  //-----------------------------------------

  const renderListing = ({ item }) => (
    <MenuCard
      listing={item}
      creator={creator}
      availability={availabilityMap[item.id]}
      onToggleLike={onToggleLike}
      onToggleSave={onToggleSave}
    />
  );

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <FlatList
      data={filteredListings}
      keyExtractor={(item) => item.id}
      renderItem={renderListing}
      ListHeaderComponent={
        <>
          {renderSearchBar()}

          {renderCategories()}
        </>
      }
      ListEmptyComponent={renderEmpty}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.contentContainer,
        filteredListings.length === 0 && styles.emptyContentContainer,
      ]}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={5}
      removeClippedSubviews
    />
  );
};

export default Menu;
