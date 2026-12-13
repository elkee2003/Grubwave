import { View } from "react-native";

import styles from "./styles";

const StoryProgressBar = ({
  stories = [],

  currentIndex,

  progress = 0,
}) => {
  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      {stories.map((story, index) => {
        //-------------------------------------
        // Finished Stories
        //-------------------------------------

        if (index < currentIndex) {
          return (
            <View key={story.id} style={styles.track}>
              <View style={styles.completed} />
            </View>
          );
        }

        //-------------------------------------
        // Current Story
        //-------------------------------------

        if (index === currentIndex) {
          return (
            <View key={story.id} style={styles.track}>
              <View
                style={[
                  styles.current,
                  {
                    width: `${Math.min(progress, 1) * 100}%`,
                  },
                ]}
              />
            </View>
          );
        }

        //-------------------------------------
        // Upcoming Stories
        //-------------------------------------

        return <View key={story.id} style={styles.track} />;
      })}
    </View>
  );
};

export default StoryProgressBar;
