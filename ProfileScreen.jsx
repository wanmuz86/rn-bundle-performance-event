import React, { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native";
import { eventBus } from "./eventBus";

export default function ProfileScreen() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("🧩 ProfileScreen subscribed");

    const unsubscribe = eventBus.on("PROFILE_UPDATED", (payload) => {
  console.log("✅ ProfileScreen reacting", payload);
  setCount((c) => c + 1);
});


    return unsubscribe;
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <Text>Profile Screen updates: {count}</Text>

      <Pressable
        onPress={() =>
          eventBus.emit("PROFILE_UPDATED", { profileId: "123" })
        }
        style={{ marginTop: 12, padding: 10, backgroundColor: "#ddd" }}
      >
        <Text>Emit DATA_UPDATED</Text>
      </Pressable>
    </View>
  );
}
