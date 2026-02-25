import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef } from "react";
import {
    Animated,
    Easing,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import styles from "../../assets/styles/Login.Styles";

const tags = ["📚 Membaca", "✈️ Travelling", "🍜 Makan", "🌟 Tantangan Baru"];

function TagChip({ label, delay }: { label: string; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: 1,
      delay,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [delay]);

  return (
    <Animated.View
      style={[
        styles.chip,
        {
          opacity: anim,
          transform: [
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
            {
              scale: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.85, 1],
              }),
            },
          ],
        },
      ]}
    >
      <Text style={styles.chipText}>{label}</Text>
    </Animated.View>
  );
}

export default function SecondScreen() {
  const [fontsLoaded] = useFonts({
    JakartaRegular: require("../../assets/fonts/static/PlusJakartaSans-Regular.ttf"),
    JakartaBold: require("../../assets/fonts/static/PlusJakartaSans-Bold.ttf"),
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const avatarScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!fontsLoaded) return;

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 40,
        friction: 9,
        useNativeDriver: true,
      }),
      Animated.spring(avatarScale, {
        toValue: 1,
        delay: 200,
        tension: 50,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LinearGradient
      colors={["#7B2D3E", "#C1566B", "#E8A0AA", "#FADADD"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.blobTopRight} />
      <View style={styles.blobBottomLeft} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Animated.View
          style={[
            styles.avatarWrapper,
            { transform: [{ scale: avatarScale }] },
          ]}
        >
          <LinearGradient
            colors={["#D4A5A5", "#7B2D3E"]}
            style={styles.avatarRing}
          >
            <View style={styles.avatarInner}>
              <Text style={styles.avatarEmoji}>👩‍💻</Text>
            </View>
          </LinearGradient>

          <View style={styles.badgeSmall}>
            <Text style={styles.badgeText}>MI-4A</Text>
          </View>
        </Animated.View>

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            alignItems: "center",
          }}
        >
          <Text style={styles.greeting}>Haii, Guys! 👋</Text>
          <Text style={styles.subGreeting}>Semoga harimu menyenangkan ☀️</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.nameLabel}>Nama Saya</Text>
              <Text style={styles.name}>Syafitri Uswatun Hasanah</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.bio}>
            Saya suka membaca, travelling, makan, dan mencoba hal-hal baru.
            Tantangan baru membuat hidup saya lebih berwarna 🌈
          </Text>

          <Text style={styles.sectionTitle}>Kesukaan Saya</Text>

          <View style={styles.chipsRow}>
            {tags.map((tag, i) => (
              <TagChip key={tag} label={tag} delay={400 + i * 120} />
            ))}
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, marginTop: 20 }}>
          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={["#7B2D3E", "#C1566B", "#D4A5A5"]}
              style={styles.ctaButton}
            >
              <Text style={styles.ctaText}>Mari Kenalan Denganku 🤝😊</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}
