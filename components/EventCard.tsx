import React, { useMemo, useState } from "react";
import { LayoutChangeEvent, StyleSheet, Text, View } from "react-native";

export type EventCardProps = {
  title: string;
  icon: string; // using emoji for now
};

// From your Figma screenshot/details:
const CARD_RADIUS = 20;
const CARD_PADDING = 8;
const GAP = 16;

// Title in Figma shows ~30px height ("101 Hug × 30 Hug")
const TITLE_HEIGHT = 30;

// Title styling (Lexend in Figma; we keep RN default but match size/weight)
const TITLE_FONT_SIZE = 18;
const TITLE_FONT_WEIGHT = "700";

export default function EventCard({ title, icon }: EventCardProps) {
  // We measure ONLY the icon slot, so the title never gets affected.
  const [iconSlot, setIconSlot] = useState({ w: 0, h: 0 });

  const onIconSlotLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setIconSlot((prev) => {
      if (prev.w === width && prev.h === height) return prev;
      return { w: width, h: height };
    });
  };

  const iconSize = useMemo(() => {
    // Icon must be round, size = min(width, height) of icon slot
    return Math.max(0, Math.min(iconSlot.w, iconSlot.h));
  }, [iconSlot]);

  const emojiSize = useMemo(() => {
    // Emoji scales with the circle
    return Math.max(10, iconSize * 0.55);
  }, [iconSize]);

  const showIcon = iconSize >= 8; // avoid weird tiny rendering

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        {/* ICON AREA (flexible) */}
        <View style={styles.iconSlot} onLayout={onIconSlotLayout}>
          {showIcon && (
            <View
              style={[
                styles.iconCircle,
                {
                  width: iconSize,
                  height: iconSize,
                  borderRadius: iconSize / 2,
                },
              ]}
            >
              <Text style={[styles.emoji, { fontSize: emojiSize, lineHeight: emojiSize }]}>
                {icon}
              </Text>
            </View>
          )}
        </View>

        {/* TITLE AREA (stable) */}
        <View style={styles.titleSlot}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {title}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Put this on the OUTER container of the card
  card: {
    flex: 1,
    width: "100%",
    borderRadius: CARD_RADIUS,
    backgroundColor: "#755AFF",
    overflow: "hidden",
  },

  // Put this on the INNER wrapper (padding like Figma)
  content: {
    flex: 1,
    padding: CARD_PADDING,
  },

  // Put this on the icon region (takes remaining space)
  // IMPORTANT: minHeight: 0 prevents flex clipping issues on web
  iconSlot: {
    flex: 1,
    minHeight: 0,
    alignItems: "center",
    justifyContent: "center",
  },

  // Put this on the circle itself
  iconCircle: {
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },

  emoji: {
    textAlign: "center",
  },

  // Put this on the title region (fixed height like Figma: 30)
  titleSlot: {
    height: TITLE_HEIGHT,
    marginTop: GAP,
    alignItems: "center",
    justifyContent: "center",
  },

  // Put this on the title text
  title: {
    color: "white",
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_HEIGHT,
    fontWeight: TITLE_FONT_WEIGHT,
    textAlign: "center",
  },
});
