import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  /* ================= HOME SCREEN ================= */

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
    fontFamily: "JakartaBold",
    color: "#B76E79",
    letterSpacing: 3,
    marginBottom: 14,
    marginTop: 8,
  },

  title: {
    fontSize: 26,
    fontFamily: "JakartaBold",
    marginBottom: 16,
    color: "#7B2D3E",
    textAlign: "center",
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
    fontFamily: "JakartaRegular",
    color: "#B76E79",
    marginHorizontal: 8,
  },

  name: {
    fontSize: 17,
    fontFamily: "JakartaBold",
    marginBottom: 10,
    color: "#6D3D44",
    textAlign: "center",
    lineHeight: 26,
  },

  subtitle: {
    fontSize: 14,
    fontFamily: "JakartaRegular",
    color: "#A07078",
    textAlign: "center",
    marginBottom: 28,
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
    fontFamily: "JakartaBold",
    letterSpacing: 2,
  },

  dotsRow: {
    flexDirection: "row",
    marginTop: 22,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#B76E79",
    marginHorizontal: 3,
  },

  /* ================= SECOND PAGE ================= */

  scroll: {
    alignItems: "center",
    paddingVertical: 60,
    paddingHorizontal: 24,
  },

  blobTopRight: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#FADADD",
    opacity: 0.25,
  },

  blobBottomLeft: {
    position: "absolute",
    bottom: 40,
    left: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#7B2D3E",
    opacity: 0.2,
  },

  avatarWrapper: {
    marginBottom: 24,
    alignItems: "center",
  },

  avatarRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    padding: 3,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarInner: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: "#f5e6e8",
    alignItems: "center",
    justifyContent: "center",
  },

  avatarEmoji: {
    fontSize: 52,
  },

  badgeSmall: {
    position: "absolute",
    bottom: -4,
    right: -8,
    backgroundColor: "#7B2D3E",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    elevation: 6,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 12,
  },

  greeting: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 6,
  },

  subGreeting: {
    fontSize: 15,
    color: "rgba(255,255,255,0.75)",
    marginBottom: 28,
  },

  bio: {
    fontSize: 14.5,
    color: "#7A4E57",
    lineHeight: 22,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 11,
    color: "#B76E79",
    fontWeight: "700",
    textTransform: "uppercase",
    marginBottom: 12,
  },

  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  chip: {
    backgroundColor: "rgba(183, 110, 121, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(183, 110, 121, 0.35)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  chipText: {
    color: "#8B4F5A",
    fontSize: 13,
    fontWeight: "600",
  },

  ctaButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 50,
    elevation: 8,
  },

  ctaText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  nameLabel: {
    fontSize: 11,
    color: "#B76E79",
    fontWeight: "700",
    textTransform: "uppercase",
    textAlign: "center",
  },
});

export default styles;
