import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#7B2D3E", "#C1566B", "#E8A0AA", "#FADADD"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Decorative circles */}
      <View style={styles.circleTopLeft} />
      <View style={styles.circleBottomRight} />

      <View style={styles.overlay}>
        {/* Decorative top accent */}
        <View style={styles.accentBar} />

        <View style={styles.card}>
          {/* Top decorative line */}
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

          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={["#7B2D3E", "#C1566B", "#D4A5A5"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>✦ Mulai ✦</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Bottom decorative dots */}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  circleTopLeft: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    top: -60,
    left: -60,
  },

  circleBottomRight: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    bottom: -100,
    right: -80,
  },

  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  accentBar: {
    width: 60,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.6)",
    marginBottom: 24,
  },

  card: {
    width: "88%",
    backgroundColor: "rgba(255, 252, 253, 0.95)",
    padding: 32,
    borderRadius: 32,
    alignItems: "center",
    shadowColor: "#7B2D3E",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 28,
    elevation: 16,
    borderWidth: 1,
    borderColor: "rgba(183, 110, 121, 0.2)",
  },

  cardTopAccent: {
    position: "absolute",
    top: 0,
    left: 40,
    right: 40,
    height: 3,
    backgroundColor: "#C1566B",
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    opacity: 0.7,
  },

  badge: {
    fontSize: 10,
    fontWeight: "700",
    color: "#B76E79",
    letterSpacing: 3,
    marginBottom: 14,
    marginTop: 8,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
    color: "#7B2D3E",
    textAlign: "center",
    letterSpacing: 0.5,
    textShadowColor: "rgba(183, 110, 121, 0.2)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },

  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    width: "70%",
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E8B4B8",
  },

  dividerIcon: {
    fontSize: 14,
    color: "#B76E79",
    marginHorizontal: 8,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
    color: "#6D3D44",
    textAlign: "center",
    lineHeight: 26,
    letterSpacing: 0.2,
  },

  subtitle: {
    fontSize: 14,
    color: "#A07078",
    textAlign: "center",
    marginBottom: 28,
    letterSpacing: 0.8,
    fontStyle: "italic",
  },

  button: {
    paddingVertical: 15,
    paddingHorizontal: 52,
    borderRadius: 30,
    shadowColor: "#7B2D3E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 2,
  },

  dotsRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 22,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#B76E79",
  },
});
