import React, { useMemo, useState, useEffect } from "react";
import { LayoutChangeEvent, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  icon: string;
};

const CARD_RADIUS = 20;
const CARD_PADDING = 8;

const TITLE_FONT_SIZE = 18;
const TITLE_LINE_HEIGHT = 22;
const TITLE_HEIGHT = 30;

const GAP_VERTICAL = 8;
const GAP_HORIZONTAL = 16;

const HORIZONTAL_ICON_MAX = 64;

// ✅ Your “switch later” tuning (width-based)
const BREAKPOINT_ENTER = 180; // go horizontal when card width <= this
const BREAKPOINT_EXIT = 220;  // go back vertical only when card width >= this

// ✅ NEW: switch also when vertical icon becomes too small (top/bottom resize)
const VERTICAL_ICON_TOO_SMALL = 36; // tweak 32–44 if you want

const MIN_HORIZONTAL_ICON_PX = 24;

export default function EventCard({ title, icon }: Props) {
  const [cardSize, setCardSize] = useState<{ w: number; h: number } | null>(null);
  const [measuredTitleWidth, setMeasuredTitleWidth] = useState<number>(0);
  const [mode, setMode] = useState<"vertical" | "horizontal">("vertical");

  const onCardLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setCardSize((prev) => {
      if (prev && Math.abs(prev.w - width) < 0.5 && Math.abs(prev.h - height) < 0.5) return prev;
      return { w: width, h: height };
    });
  };

  const onMeasureTitleLayout = (e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    setMeasuredTitleWidth((prev) => (Math.abs(prev - width) < 0.5 ? prev : width));
  };

  const sizes = useMemo(() => {
    if (!cardSize) return { iconVertical: 0, iconHorizontal: 0 };

    const w = Math.max(0, cardSize.w - CARD_PADDING * 2);
    const h = Math.max(0, cardSize.h - CARD_PADDING * 2);

    // Vertical icon (reserve title area)
    const iconVertical = Math.max(0, Math.min(w, h - TITLE_HEIGHT - GAP_VERTICAL));

    // Horizontal icon (reserve title width)
    const reservedForTitle = Math.max(measuredTitleWidth, 80);
    const iconHorizontalRaw = Math.max(0, Math.min(h, w - GAP_HORIZONTAL - reservedForTitle));
    const iconHorizontal = Math.min(iconHorizontalRaw, HORIZONTAL_ICON_MAX);

    return { iconVertical, iconHorizontal };
  }, [cardSize, measuredTitleWidth]);

  useEffect(() => {
    if (!cardSize) return;

    const canUseHorizontal = sizes.iconHorizontal >= MIN_HORIZONTAL_ICON_PX;

    // ✅ Enter horizontal if:
    // 1) width is narrow enough (your original behavior), OR
    // 2) vertical icon becomes too small (h got smaller by top/bottom resize)
    const shouldEnterHorizontal =
      canUseHorizontal &&
      (cardSize.w <= BREAKPOINT_ENTER || sizes.iconVertical <= VERTICAL_ICON_TOO_SMALL);

    // ✅ Exit back to vertical only when width is clearly wide again
    // AND vertical icon is no longer “too small” (prevents flip-flop on tiny sizes)
    const shouldExitToVertical =
      cardSize.w >= BREAKPOINT_EXIT && sizes.iconVertical > VERTICAL_ICON_TOO_SMALL + 8;

    setMode((prev) => {
      if (prev === "vertical" && shouldEnterHorizontal) return "horizontal";
      if (prev === "horizontal" && shouldExitToVertical) return "vertical";
      return prev;
    });
  }, [cardSize, sizes.iconHorizontal, sizes.iconVertical]);

  const iconSize = mode === "horizontal" ? sizes.iconHorizontal : sizes.iconVertical;
  const emojiSize = Math.max(12, iconSize * 0.55);

  return (
    <View style={styles.card} onLayout={onCardLayout}>
      {/* invisible title measurement */}
      <View style={styles.measure}>
        <Text style={styles.titleVertical} numberOfLines={1} onLayout={onMeasureTitleLayout}>
          {title}
        </Text>
      </View>

      {mode === "horizontal" ? (
        <View style={styles.contentHorizontal}>
          <View style={styles.iconSlotHorizontal}>
            <View style={[styles.iconCircle, { width: iconSize, height: iconSize, borderRadius: iconSize / 2 }]}>
              <Text style={[styles.emoji, { fontSize: emojiSize }]}>{icon}</Text>
            </View>
          </View>

          <View style={styles.titleSlotHorizontal}>
            <Text style={styles.titleHorizontal} numberOfLines={1} ellipsizeMode="tail">
              {title}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.contentVertical}>
          <View style={styles.iconSlotVertical}>
            <View style={[styles.iconCircle, { width: iconSize, height: iconSize, borderRadius: iconSize / 2 }]}>
              <Text style={[styles.emoji, { fontSize: emojiSize }]}>{icon}</Text>
            </View>
          </View>

          <View style={styles.titleSlotVertical}>
            <Text style={styles.titleVertical} numberOfLines={1} ellipsizeMode="tail">
              {title}
            </Text>
          </View>
        </View>
      )}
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

  measure: {
    position: "absolute",
    opacity: 0,
    left: -9999,
    top: -9999,
  },

  iconCircle: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#747474",
    alignItems: "center",
    justifyContent: "center",
  },

  emoji: {
    textAlign: "center",
  },

  // Vertical
  contentVertical: {
    flex: 1,
    padding: CARD_PADDING,
    alignItems: "center",
    justifyContent: "center",
  },
  iconSlotVertical: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: GAP_VERTICAL,
  },
  titleSlotVertical: {
    height: TITLE_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  titleVertical: {
    color: "#FFFFFF",
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    fontWeight: "700",
    textAlign: "center",
  },

  // Horizontal
  contentHorizontal: {
    flex: 1,
    padding: CARD_PADDING,
    flexDirection: "row",
    alignItems: "center",
  },
  iconSlotHorizontal: {
    alignItems: "center",
    justifyContent: "center",
    marginRight: GAP_HORIZONTAL,
  },
  titleSlotHorizontal: {
    height: TITLE_HEIGHT,
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  titleHorizontal: {
    color: "#FFFFFF",
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_LINE_HEIGHT,
    fontWeight: "700",
    textAlign: "left",
  },
});