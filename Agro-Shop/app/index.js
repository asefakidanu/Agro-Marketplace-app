
import React, { useEffect, useState } from "react";
import { Redirect } from "expo-router";
import { View, ActivityIndicator } from "react-native";

import { useAuth } from "../src/context/AuthContext";

export default function Index() {
  const { user, loading } = useAuth();

  const [minimumTimePassed, setMinimumTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinimumTimePassed(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (loading || !minimumTimePassed) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F5F8F2",
        }}
      >
        <ActivityIndicator size="large" color="#18852F" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/start" />;
  }

  return <Redirect href="/(tabs)" />;
}
