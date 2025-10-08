# React Native Expo Assignment

## Overview
This is a React Native (Expo) app built with TypeScript and Expo Router, featuring:
- A WebView page embedding a website with two buttons to trigger local notifications.
- A Video Player page to play an HLS video stream.
- File-based routing using Expo Router.
- Bonus feature: A notification triggered when the WebView finishes loading.

## Requirements Met
1. **WebView Page**:
   - Embeds `https://example.com` using `react-native-webview`.
   - Includes two buttons to trigger distinct notifications with delays (3s and 5s).
   - A third button navigates to the Video Player page.
2. **Notifications**:
   - Uses `expo-notifications` for local notifications.
   - Two distinct notifications with custom titles and bodies.
   - Bonus: Notification on WebView load completion.
3. **Video Player Page**:
   - Plays an HLS video stream from `https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8`.
   - Uses `expo-av` with native controls for play, pause, and fullscreen.
4. **Navigation**:
   - Uses Expo Router for file-based routing between `index` and `video-player` screens.

## Setup Instructions
1. **Prerequisites**:
   - Node.js and npm/yarn installed.
   - Expo CLI: `npm install -g expo-cli`.
   - Expo Go app on your mobile device.
2. **Installation**:
   ```bash
   npm install