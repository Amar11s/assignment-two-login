import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import LoginContrroller from "./controller/LoginContrroller";
import HomeController from "./controller/HomeController";

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { token, loading } = useContext(AuthContext);

  if (loading) return null; // could show splash loader

  return (
    <Stack.Navigator>
      {token ? (
        <Stack.Screen name="Home" component={HomeController} />
      ) : (
        <Stack.Screen name="Login" component={LoginContrroller} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
