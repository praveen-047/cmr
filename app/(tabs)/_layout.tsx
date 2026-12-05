import { Tabs } from "expo-router";
import { View, Text } from "react-native";

import Entypo from "react-native-vector-icons/Entypo";
import Octicons from "react-native-vector-icons/Octicons";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";

const TabsRoot = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { height: 60,paddingBottom:0 },
        tabBarHideOnKeyboard: true,
        headerShown: false,
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "600",
        },
      }}
    >

      <Tabs.Screen
        name="sales"
        options={{
          title: "Sales",
          tabBarActiveTintColor: "#19b119",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ color, size }) => (
            <Octicons name="graph" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="stocks"
        options={{
          title: "Stocks",
          tabBarActiveTintColor: "#19b119",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ color, size }) => (
            <Feather name="box" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          title: "Report",
          tabBarActiveTintColor: "#19b119",
          tabBarIcon: ({ color, size, }) => (
            <Entypo name="bar-graph" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="staff"
        options={{
          title: "Staff",
          tabBarActiveTintColor: "#19b119",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ color, size }) => (
            <Octicons name="people" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="bills"
        options={{
          title: "Bills",
          tabBarActiveTintColor: "#19b119",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="rupee" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsRoot;
