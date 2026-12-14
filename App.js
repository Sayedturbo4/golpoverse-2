import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext';
import { navigationRef } from './src/utils/navRef';
import NightScene from './src/components/NightScene';
import TabBar from './src/components/TabBar';
import Drawer from './src/components/Drawer';
import Toast from './src/components/Toast';
import AuthScreen, { ForgotStep1, ForgotStep2, ForgotStep3 } from './src/screens/AuthScreen';
import HomeScreen from './src/screens/HomeScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import PremiumScreen from './src/screens/PremiumScreen';
import StoryDetailScreen from './src/screens/StoryDetailScreen';
import ReaderScreen from './src/screens/ReaderScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import CoinHistoryScreen from './src/screens/CoinHistoryScreen';
import WalletScreen from './src/screens/WalletScreen';
import BadgesScreen from './src/screens/BadgesScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Transparent nav theme: the NightScene SVG (dark) or the soft off-white
// base (light) sits behind the whole navigator, so screens must not paint
// an opaque background.
const NavTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent', card: 'transparent' },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => (
        <TabBar navigation={navigation} active={state.routes[state.index].name} />
      )}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="Premium" component={PremiumScreen} />
    </Tab.Navigator>
  );
}

function Root() {
  const { user, loaded, theme, colors: c } = useApp();
  if (!loaded) {
    return (
      <View style={[styles.loading, { backgroundColor: c.bg }]}>
        <Text style={{ color: c.text }}>Golpoverse 2…</Text>
      </View>
    );
  }
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right', cardStyle: { backgroundColor: 'transparent' } }}>
      {user ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="StoryDetail" component={StoryDetailScreen} />
          <Stack.Screen name="Reader" component={ReaderScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="CoinHistory" component={CoinHistoryScreen} />
          <Stack.Screen name="Wallet" component={WalletScreen} />
          <Stack.Screen name="Badges" component={BadgesScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="Forgot1" component={ForgotStep1} />
          <Stack.Screen name="Forgot2" component={ForgotStep2} />
          <Stack.Screen name="Forgot3" component={ForgotStep3} />
        </>
      )}
    </Stack.Navigator>
  );
}

function Shell() {
  const { theme, colors: c } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      {/* Dark: the demo night scene behind everything. Light: the demo's
          soft off-white / sage-tinted base — the scene is hidden. */}
      {theme === 'dark' ? <NightScene /> : null}
      <StatusBar style={theme === 'light' ? 'dark' : 'light'} />
      <NavigationContainer theme={NavTheme} ref={navigationRef}>
        <Root />
      </NavigationContainer>
      <Drawer />
      <Toast />
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#0D2B1A' }}>
      <SafeAreaProvider>
        <AppProvider>
          <Shell />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
