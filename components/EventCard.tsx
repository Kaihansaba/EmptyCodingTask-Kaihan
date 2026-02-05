import React from "react";
import { View, Text, StyleSheet } from "react-native";

type EventCardProps = {
  title: string;
  icon: string;
};

export default function EventCard({ title, icon }: EventCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <Text style={styles.emoji}>{icon}</Text>
      </View>

      <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    width: "100%",
    borderRadius: 20,
    backgroundColor: "#755AFF",
    padding: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 28,
    textAlign: "center",
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
