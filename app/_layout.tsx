import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'WebView Page' }} />
      <Stack.Screen name="video-player" options={{ title: 'Video Player' }} />
    </Stack>
  );
}