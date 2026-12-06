
import { Redirect } from "expo-router";
import { View, ActivityIndicator } from "react-native";

import { useAuth } from "../src/context/AuthContext";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="green" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/welcome" />;
  }

  return <Redirect href="/(tabs)" />;
}
