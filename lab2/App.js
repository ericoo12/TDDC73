// App.js: root component of lab 2. index.js registers it with Expo.
// It only provides the safe area (keeps content away from the status bar
// and notches) and renders the credit card screen.
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import CreditCardScreen from "./CreditCardScreen";

export default function App() {
  return (
    <SafeAreaProvider>
    <SafeAreaView style={{ flex: 1 }}>
      <CreditCardScreen />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}