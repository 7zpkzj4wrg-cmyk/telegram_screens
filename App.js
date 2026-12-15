import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppearanceProvider } from './AppearanceContext';

import Welcome from './screens/welcome';
import PhoneNumber from './screens/PhoneNumber';
import VerificationCode from './screens/VerificationCode';
import ChatList from './screens/ChatList';
import GlobalSearch from './screens/GlobalSearch';
import Contacts from './screens/Contacts';
import NewMessage from './screens/NewMessage';
import PrivateChat from './screens/PrivateChat';
import ContactProfile from './screens/ContactProfile';
import ShardMedia from './screens/ShardMedia';
import MediaViewer from './screens/MediaViewer';
import GroupChat from './screens/GroupChat';
import GroupInfo from './screens/GroupInfo';
import NewGroup from './screens/NewGroup';
import GroupDetails from './screens/GroupDetails';
import ChannelFeed from './screens/ChannelFeed';
import ChannelInfo from './screens/ChannelInfo';
import NewChannel from './screens/NewChannel';
import Settings from './screens/Settings';
import ChatAppearance from './screens/ChatAppearance';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AppearanceProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="PhoneNumber" component={PhoneNumber} />
          <Stack.Screen name="VerificationCode" component={VerificationCode} />
          <Stack.Screen name="ChatList" component={ChatList} />
          <Stack.Screen name="GlobalSearch" component={GlobalSearch} />
          <Stack.Screen name="Contacts" component={Contacts} />
          <Stack.Screen name="NewMessage" component={NewMessage} />
          <Stack.Screen name="PrivateChat" component={PrivateChat} />
          <Stack.Screen name="ContactProfile" component={ContactProfile} />
          <Stack.Screen name="ShardMedia" component={ShardMedia} />
          <Stack.Screen name="MediaViewer" component={MediaViewer} />
          <Stack.Screen name="GroupChat" component={GroupChat} />
          <Stack.Screen name="GroupInfo" component={GroupInfo} />
          <Stack.Screen name="NewGroup" component={NewGroup} />
          <Stack.Screen name="GroupDetails" component={GroupDetails} />
          <Stack.Screen name="ChannelFeed" component={ChannelFeed} />
          <Stack.Screen name="ChannelInfo" component={ChannelInfo} />
          <Stack.Screen name="NewChannel" component={NewChannel} />
          <Stack.Screen name="Settings" component={Settings} />
          <Stack.Screen name="ChatAppearance" component={ChatAppearance} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppearanceProvider>
  );
}