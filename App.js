import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "react-native";

import LoginScreen from "./screens/LoginScreen";
import SignUpScreen from "./screens/SignUpScreen";
import DashboardScreen from "./screens/DashboardScreen";
import AddEmployeeScreen from "./screens/AddEmployeeScreen";
import EmployeeDetailsScreen from "./screens/EmployeeDetailsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            headerTitle: () => (
              <Image
                source={require("./assets/tietoevry.jpg")}
                style={{ width: 120, height: 40, marginLeft: 10 }}
                resizeMode="contain"
              />
            ),
            headerTitleAlign: "left",   // 👈 this is the key line
          }}
        />

        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Add" component={AddEmployeeScreen} />
        <Stack.Screen name="Details" component={EmployeeDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
