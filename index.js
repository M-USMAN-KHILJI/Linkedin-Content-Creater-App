/**
 * @format
 */

import './src/utils/interactionManagerShim';
import { AppRegistry } from 'react-native';
import { getMessaging, setBackgroundMessageHandler } from '@react-native-firebase/messaging';
import App from './App';
import { name as appName } from './app.json';

// Required by @react-native-firebase/messaging: handles a push notification
// that arrives while the app is backgrounded or killed. The OS already shows
// the system notification banner; no action is needed here unless we later
// want to update local state before the user taps it.
setBackgroundMessageHandler(getMessaging(), async () => {});

AppRegistry.registerComponent(appName, () => App);
