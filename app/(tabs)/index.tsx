import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "../../assets/styles/Login.Styles";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#7B2D3E", "#C1566B", "#E8A0AA", "#FADADD"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.circleTopLeft} />
      <View style={styles.circleBottomRight} />

      <View style={styles.overlay}>
        <View style={styles.accentBar} />

        <View style={styles.card}>
          <View style={styles.cardTopAccent} />

          <Text style={styles.badge}>✦ WELCOME ✦</Text>

          <Text style={styles.title}>✨ My First App ✨</Text>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerIcon}>❀</Text>
            <View style={styles.dividerLine} />
          </View>

          <Text style={styles.name}>My Name is Syafitri Uswatun Hasanah</Text>

          <Text style={styles.subtitle}>My Experience in Web Dev</Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/second")}
          >
            <LinearGradient
              colors={["#7B2D3E", "#C1566B", "#D4A5A5"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>✦ Mulai ✦</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.dotsRow}>
            <View style={[styles.dot, { opacity: 0.3 }]} />
            <View style={[styles.dot, { opacity: 0.6 }]} />
            <View style={styles.dot} />
            <View style={[styles.dot, { opacity: 0.6 }]} />
            <View style={[styles.dot, { opacity: 0.3 }]} />
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}
