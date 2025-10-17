import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StatusBar} from 'react-native';
import {ContactProvider} from './src/utils/ContactContext';
import ContactListScreen from './src/screens/ContactList/ContactListScreen';
import AddContactScreen from './src/screens/AddContact/AddContentScreen';
import ContactDetailsScreen from './src/screens/ContactDetails/ContactDetailsScreen';
import {Colors} from './src/styles/globalStyles';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <ContactProvider>
      <NavigationContainer>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.background}
        />
        <Stack.Navigator
          initialRouteName="ContactList"
          screenOptions={{
            headerStyle: {
              backgroundColor: Colors.surface,
            },
            headerTintColor: Colors.text.primary,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerShadowVisible: true,
            contentStyle: {
              backgroundColor: Colors.background,
            },
          }}>
          <Stack.Screen
            name="ContactList"
            component={ContactListScreen}
            options={{
              title: 'Contacts',
              headerLargeTitle: true,
              headerLargeStyle: {
                backgroundColor: Colors.surface,
              },
            }}
          />
          <Stack.Screen
            name="AddContact"
            component={AddContactScreen}
            options={{
              title: 'Add Contact',
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="ContactDetails"
            component={ContactDetailsScreen}
            options={{
              title: 'Contact Details',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ContactProvider>
  );
};

export default App;