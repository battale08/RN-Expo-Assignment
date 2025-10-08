import { Video } from 'expo-av';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function VideoPlayerScreen() {
  return (
    <View style={styles.container}>
      <Video
        source={{ uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' }}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        isLooping
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  video: { width: '100%', height: 300 },
});