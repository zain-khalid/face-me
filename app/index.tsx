import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function Index() {
  const hero = {
    uri: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80&auto=format&fit=crop",
  };

  const avatar1 = { uri: "https://randomuser.me/api/portraits/men/32.jpg" };
  const avatar2 = { uri: "https://randomuser.me/api/portraits/women/44.jpg" };
  const avatar3 = { uri: "https://randomuser.me/api/portraits/women/68.jpg" };

  const router = useRouter();

  function openCamera() {
    router.push("/camera");
  }

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground source={hero} style={styles.hero} imageStyle={styles.heroImage}>
        <View style={styles.headerRow}>
          <Text style={styles.logo}>Face Me</Text>
          <View style={styles.profilePlaceholder} />
        </View>

        <View style={styles.quickScanWrapper}>
          <View style={styles.lightning} />
          <Text style={styles.quickScanText}>Quick Scan</Text>
        </View>

        <View style={styles.faceFrameContainer} pointerEvents="none">
          <View style={styles.faceFrame}>
            {/* grid lines */}
            <View style={styles.gridRow} />
            <View style={[styles.gridCol, { left: "33.33%" }]} />
            <View style={[styles.gridCol, { left: "66.66%" }]} />
            <View style={[styles.gridRow, styles.gridRowMiddle]} />
          </View>
        </View>

        <Image source={avatar1} style={[styles.avatar, styles.avatarLeftTop]} />
        <Image source={avatar2} style={[styles.avatar, styles.avatarRightTop]} />
        <Image source={avatar3} style={[styles.avatar, styles.avatarRightBottom]} />
      </ImageBackground>

      <View style={styles.bottomCard}>
        <Text style={styles.title}>Recognize your
          <Text style={styles.titleAccent}> personality</Text>
        </Text>

        <Text style={styles.subtitle} numberOfLines={2}>
          Detect and compare human faces. Recognize age, gender, and emotions in the photo.
        </Text>

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.9} onPress={openCamera}>
            <Text style={styles.primaryButtonText}>Scan Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const PINK = "#ff8fb3";
const DARK = "#0b0d1a";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK,
  },
  hero: {
    height: height * 0.58,
    width: "100%",
    justifyContent: "flex-start",
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  heroImage: {
    resizeMode: "cover",
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "#111",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    fontWeight: "600",
  },
  profilePlaceholder: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  quickScanWrapper: {
    position: "absolute",
    left: 28,
    top: 82,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 3,
  },
  lightning: {
    width: 18,
    height: 18,
    backgroundColor: PINK,
    borderRadius: 6,
    marginRight: 8,
  },
  quickScanText: {
    fontWeight: "600",
  },
  faceFrameContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  faceFrame: {
    width: width * 0.62,
    height: width * 0.62,
    borderWidth: 2,
    borderColor: "rgba(150,150,255,0.95)",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  gridRow: {
    position: "absolute",
    top: "33%",
    height: 1,
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  gridRowMiddle: {
    top: "66%",
  },
  gridCol: {
    position: "absolute",
    top: 0,
    height: "100%",
    width: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: "white",
    position: "absolute",
  },
  avatarLeftTop: {
    left: 12,
    top: height * 0.38 - 30,
  },
  avatarRightTop: {
    right: 18,
    top: height * 0.2,
  },
  avatarRightBottom: {
    right: 26,
    top: height * 0.48,
  },
  bottomCard: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 36,
    justifyContent: "flex-start",
    backgroundColor: "#0b0d1a",
  },
  title: {
    color: "white",
    fontSize: 40,
    fontWeight: "700",
    lineHeight: 46,
  },
  titleAccent: {
    color: PINK,
  },
  subtitle: {
    color: "#a8b0c8",
    marginTop: 12,
    fontSize: 15,
  },
  buttonsRow: {
    flexDirection: "row",
    marginTop: 22,
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: PINK,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    marginRight: 14,
    flex: 1,
    alignItems: "center",
  },
  primaryButtonText: {
    color: DARK,
    fontWeight: "700",
  },
  secondaryButton: {
    borderWidth: 1.4,
    borderColor: "rgba(255,255,255,0.3)",
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "white",
    fontWeight: "700",
  },
});

