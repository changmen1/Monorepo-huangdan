import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "主页" }} />
      <Stack.Screen name="login" options={{ title: "登录" }} />
    </Stack>
  );
}
