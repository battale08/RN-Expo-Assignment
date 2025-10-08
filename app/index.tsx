import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Notification permissions are required.');
      }
    })();
  }, []);

  const scheduleNotification = async (title: string, body: string, delay: number) => {
    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger: { seconds: delay },
    });
  };

  const handleWebViewLoad = () => {
    scheduleNotification('WebView Loaded', 'The website has finished loading!', 2);
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://example.com' }}
        style={styles.webview}
        onLoad={handleWebViewLoad}
      />
      <View style={styles.buttonContainer}>
        <Button
          title="Trigger Notification 1"
          onPress={() => scheduleNotification('Hello!', 'This is the first notification.', 3)}
        />
        <Button
          title="Trigger Notification 2"
          onPress={() => scheduleNotification('Welcome!', 'This is the second notification.', 5)}
        />
        <Button
          title="Go to Video Player"
          onPress={() => router.push('/video-player')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginBottom: 50, },
  webview: { flex: 1 },
  buttonContainer: { padding: 10, gap: 10 },
});