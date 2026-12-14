// Navigation ref — lets the global hamburger drawer (rendered outside
// the NavigationContainer in App.js) navigate to stack/tab screens.
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function navigate(name, params) {
  if (navigationRef.isReady()) navigationRef.navigate(name, params);
}

export function navigateTab(tab) {
  if (navigationRef.isReady()) navigationRef.navigate('Main', { screen: tab });
}

export function goBack() {
  if (navigationRef.isReady() && navigationRef.canGoBack()) navigationRef.goBack();
}
