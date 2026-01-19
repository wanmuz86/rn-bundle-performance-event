import React, { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native";
import { eventBus } from "./eventBus";

export default function CustomerScreen() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("🧩 CustomerScreen subscribed");

    const unsubscribe = eventBus.on("DATA_UPDATED", () => {
      console.log("❌ CustomerScreen reacting to DATA_UPDATED");
      setCount((c) => c + 1);
    });

    return unsubscribe;
  }, []);

  return (
    <View style={{ padding: 16, borderBottomWidth: 1 }}>
      <Text>Customer Screen updates: {count}</Text>
    </View>
  );
}
