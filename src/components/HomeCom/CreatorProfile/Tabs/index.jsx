import { Pressable, ScrollView, Text, View } from "react-native";

import styles from "./styles";

const TAB_LABELS = {
  VIDEOS: "Videos",
  LISTINGS: "Menu",
  STORIES: "Stories",
  REVIEWS: "Reviews",
};

const Tabs = ({ activeTab, setActiveTab, tabs }) => {
  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {Object.values(tabs).map((tab) => {
          const active = activeTab === tab;

          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, active && styles.activeTab]}
            >
              <Text style={[styles.tabText, active && styles.activeTabText]}>
                {TAB_LABELS[tab]}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default Tabs;
