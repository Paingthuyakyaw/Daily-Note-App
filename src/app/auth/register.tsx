import { Link } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const register = () => {
  return (
    <SafeAreaView>
      <View>
        <Text>register</Text>
        <Link href={"/auth"}>Go To Sign in</Link>
      </View>
    </SafeAreaView>
  );
};

export default register;
