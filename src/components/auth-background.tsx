import { BlurView } from "expo-blur";
import { Image } from "expo-image";
import type { ReactNode } from "react";
import { Platform, StyleSheet, View } from "react-native";

type AuthBackgroundProps = {
  children: ReactNode;
};

export function AuthBackground({ children }: AuthBackgroundProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/bg.png")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={200}
      />
      <BlurView
        intensity={Platform.OS === "android" ? 72 : 48}
        tint="dark"
        experimentalBlurMethod={
          Platform.OS === "android" ? "dimezisBlurView" : undefined
        }
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
