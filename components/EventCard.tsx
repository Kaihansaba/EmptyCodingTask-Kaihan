import React, { useMemo, useState } from "react";
import { LayoutChangeEvent, StyleSheet, Text, View } from "react-native";

export type EventCardProps = {
  title: string;
  icon: string; 

};


const CARD_RADIUS = 20;
const CARD_PADDING = 8;
const GAP = 8;


const TITLE_HEIGHT = 25;

const TITLE_FONT_SIZE = 16;
const TITLE_FONT_WEIGHT = "700";

export default function EventCard({ title, icon }: EventCardProps) {
 
  const [iconSlot, setIconSlot] = useState({ w: 0, h: 0 });

  const onIconSlotLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setIconSlot((prev) => {
      if (prev.w === width && prev.h === height) return prev;
      return { w: width, h: height };
    });
  };

  const iconSize = useMemo(() => {
    
    return Math.max(0, Math.min(iconSlot.w, iconSlot.h));
  }, [iconSlot]);

  const emojiSize = useMemo(() => {
    // Emoji scales with the circle
    return Math.max(10, iconSize * 0.55);
  }, [iconSize]);

  const showIcon = iconSize >= 8; 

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
  
  card: {
    flex: 1,
    width: "100%",
    borderRadius: CARD_RADIUS,
    backgroundColor: "#755AFF",
    overflow: "hidden",
  },

 
  content: {
    flex: 1,
    padding: CARD_PADDING,
  },

 
  iconSlot: {
    flex: 1,
    minHeight: 0,
    alignItems: "center",
    justifyContent: "center",
  },


  iconCircle: {
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },

  emoji: {
    textAlign: "center",
  },

  
  titleSlot: {
    height: TITLE_HEIGHT,
    marginTop: GAP,
    alignItems: "center",
    justifyContent: "center",
  },

 
  title: {
    color: "white",
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_HEIGHT,
    fontWeight: TITLE_FONT_WEIGHT,
    textAlign: "center",
  },
});
