const post = {
    blocks: [
        { type: "p", text: "Flutter and React Native solve the same problem in opposite ways. Flutter draws every pixel itself. React Native describes the UI in React and lets the platform's own views draw it. Most of the practical differences follow from that one decision." },

        { type: "h2", text: "How each one puts pixels on screen" },
        { type: "flow", caption: "React Native ends in real platform views. Flutter replaces the last three steps with its own rendering engine.", steps: [
            ["React component", "JavaScript or TypeScript"],
            ["React Native renderer", "Fabric"],
            ["Native views", "UIView, android.view"],
            ["Screen"],
        ] },
        { type: "p", text: "React Native's newer architecture lets JavaScript call native code directly through JSI instead of sending JSON messages over a bridge. That removed the main cause of older performance complaints." },

        { type: "h2", text: "A list screen" },
        { type: "code", lang: "tsx", code: `import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

type Task = { id: string; title: string };

export function TasksScreen({ loadTasks }: { loadTasks: () => Promise<Task[]> }) {
  const [tasks, setTasks] = useState<Task[] | null>(null);

  useEffect(() => {
    let active = true;
    loadTasks().then((result) => {
      if (active) setTasks(result);
    });
    return () => {
      active = false; // ignore a result that arrives after leaving the screen
    };
  }, [loadTasks]);

  if (!tasks) return <ActivityIndicator />;

  return (
    <FlatList
      data={tasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text>{item.title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 16 },
});` },

        { type: "h2", text: "Side by side" },
        { type: "table", head: ["Topic", "Flutter", "React Native"], rows: [
            ["Language", "Dart", "JavaScript or TypeScript"],
            ["Look", "Identical on every platform", "Follows the platform's own views"],
            ["Layout", "Constraints and widgets", "Flexbox, column by default"],
            ["Long lists", "ListView.builder", "FlatList or FlashList"],
            ["Over-the-air updates", "Shorebird", "EAS Update and similar"],
            ["Sharing with web", "Flutter web, canvas based", "Shares logic and skills with React"],
        ] },

        { type: "h2", text: "Habits that keep React Native fast" },
        { type: "ul", items: [
            ["Use FlatList, not ScrollView with map", "ScrollView renders every row at once."],
            ["Give rows stable keys and memoize heavy ones", "otherwise one change re-renders the whole list."],
            ["Run animations on the UI thread", "use Reanimated, so a busy JavaScript thread can't make them stutter."],
            ["Test release builds", "debug builds are far slower and will mislead you."],
        ] },

        { type: "h2", text: "Which one to choose" },
        { type: "ul", items: [
            ["Choose React Native", "when the team already works in React, or the app should feel like a standard platform app."],
            ["Choose Flutter", "when the design is custom and must match everywhere, or when animation is a big part of the product."],
            ["Either is fine", "for most form, list and API apps. Team experience matters more than the framework."],
        ] },
    ],
};

export default post;
