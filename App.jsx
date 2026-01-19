import React from "react";
import { View } from "react-native";
import CustomerScreen from "./CustomerScreen";
import ProfileScreen from "./ProfileScreen";

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <CustomerScreen />
      <ProfileScreen />
    </View>
  );
}
