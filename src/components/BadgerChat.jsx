import { Alert } from "react-native";
import { useEffect, useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';

import * as SecureStore from 'expo-secure-store';
import BadgerChatroomScreen from './screens/BadgerChatroomScreen';
import BadgerRegisterScreen from './screens/BadgerRegisterScreen';
import BadgerLoginScreen from './screens/BadgerLoginScreen';
import BadgerLandingScreen from './screens/BadgerLandingScreen';
import BadgerLogoutScreen from './screens/BadgerLogoutScreen';
import BadgerConversionScreen from "./screens/BadgerConversionScreen";


const ChatDrawer = createDrawerNavigator();

export default function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false);
  const [chatrooms, setChatrooms] = useState([]);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    fetch('https://cs571api.cs.wisc.edu/rest/s25/hw9/chatrooms', {
      headers: {
        "X-CS571-ID": "bid_61ae979f00d52bf71597dca41d1b9ba0ef894394fe94d1261cf100421f5d5c53",
      }
    }).then(res => res.json())
      .then(data => setChatrooms(data))
  }, []);

  function handleLogin(username, pin) {
    fetch("https://cs571api.cs.wisc.edu/rest/s25/hw9/login", {
      method: "POST",
      headers: {
        "X-CS571-ID": "bid_61ae979f00d52bf71597dca41d1b9ba0ef894394fe94d1261cf100421f5d5c53",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: username,
        pin: pin
      })
    })
      .then(res => {
        // should never get 400 because of error checking in login screen
        if (res.status === 401) {
          Alert.alert("Login Failed", "Incorrect username or pin!");
        } else {
          Alert.alert("Login Successful", "Welcome!");
          setIsLoggedIn(true);
        }
        return res.json();
      })
      .then(data => {
        SecureStore.setItemAsync("token", data["token"]);
        SecureStore.setItemAsync("username", username);
      })
  }

  function handleSignup(username, pin) {
    fetch("https://cs571api.cs.wisc.edu/rest/s25/hw9/register", {
      method: "POST",
      headers: {
        "X-CS571-ID": "bid_61ae979f00d52bf71597dca41d1b9ba0ef894394fe94d1261cf100421f5d5c53",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: username,
        pin: pin
      })
    })
      .then(res => {
        // should never get 400 or 413 because of error checking in register screen
        if (res.status === 409) {
          Alert.alert("Signup Failed", "User already exists!");
        } else {
          Alert.alert("Signup Successful", "Welcome!");
          setIsLoggedIn(true);
        }
        return res.json();
      })
      .then(data => {
        SecureStore.setItemAsync("token", data["token"]);
        SecureStore.setItemAsync("username", username);
      })
  }

  if (isLoggedIn || isGuest) {
    return (
      <NavigationContainer>
        <ChatDrawer.Navigator screenOptions={{ headerTintColor: 'white', headerStyle: { backgroundColor: 'crimson' }, drawerActiveTintColor: 'crimson' }}>
          <ChatDrawer.Screen name="Landing" component={BadgerLandingScreen} />
          {
            chatrooms.map(chatroom => {
              return <ChatDrawer.Screen key={chatroom} name={chatroom}>
                {(props) => <BadgerChatroomScreen name={chatroom} isGuest={isGuest} />}
              </ChatDrawer.Screen>
            })
          }
          {
            isGuest ?
              <ChatDrawer.Screen name="Signup">
                {(props) => <BadgerConversionScreen setIsRegistering={setIsRegistering} setIsGuest={setIsGuest} />}
              </ChatDrawer.Screen>
              :
              <ChatDrawer.Screen name="Logout">
                {(props) => <BadgerLogoutScreen setIsLoggedIn={setIsLoggedIn} setIsRegistering={setIsRegistering} />}
              </ChatDrawer.Screen>
          }

        </ChatDrawer.Navigator>
      </NavigationContainer>
    );
  } else if (isRegistering) {
    return <BadgerRegisterScreen handleSignup={handleSignup} setIsRegistering={setIsRegistering} />
  } else {
    return <BadgerLoginScreen handleLogin={handleLogin} setIsLoggedIn={setIsLoggedIn} setIsRegistering={setIsRegistering} setIsGuest={setIsGuest} />
  }
}