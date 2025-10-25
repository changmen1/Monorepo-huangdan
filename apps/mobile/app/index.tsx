import { Text, View, StyleSheet, Button, Alert } from "react-native";
import { add } from "@repo/math/add"
import { Link } from 'expo-router'

export default function Index() {
  return (
    <View
      style={styles.view}
    >
      <Text>math/add子包:{add(1, 2)}</Text>
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Link
        href={'/login'}
        style={styles.navButton}
      >登录</Link>
      <Button
        title="Press me"
        onPress={() => Alert.alert('Simple Button pressed')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  navButton: {
    width: 100,
    height: 20,
    backgroundColor: 'pink',
    borderRadius: 8,
    textAlign: 'center'
  }
})