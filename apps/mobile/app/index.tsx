import { Text, View } from "react-native";
import { add } from "@repo/math/add"

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>math/add子包:{add(1, 2)}</Text>
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
