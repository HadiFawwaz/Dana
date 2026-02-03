import { Tabs } from "expo-router";
import { ClipboardList, Home, QrCode, UserRound, Wallet2 } from "lucide-react-native";
import React from "react";
import { TouchableOpacity, View, Text } from "react-native";

const ACTIVE = "#3F8CE2";
const INACTIVE = "#9CA3AF";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
        tabBarStyle: { height: 70, paddingBottom: 10, paddingTop: 8 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "500" },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: "Activity",
          tabBarIcon: ({ color }) => <ClipboardList size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="pay"
        options={{
          title: "PAY",
          tabBarButton: (props) => (
            <TouchableOpacity
              // use only supported props to satisfy TS
              onPress={props.onPress}
              disabled={props.accessibilityState?.disabled}
              accessibilityState={props.accessibilityState}
              activeOpacity={0.9}
              style={[
                props.style,
                {
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: -18,
                },
              ]}>
              <View
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 31,
                  backgroundColor: ACTIVE,
                  alignItems: "center",
                  justifyContent: "center",
                  elevation: 8,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.18,
                  shadowRadius: 6,
                }}>
                <QrCode size={24} color="#fff" />
              </View>
              <Text
                style={{
                  marginTop: 6,
                  fontSize: 11,
                  fontWeight: "700",
                  color: ACTIVE,
                }}>
                PAY
              </Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: "Wallet",
          tabBarIcon: ({ color }) => <Wallet2 size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color }) => <UserRound size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}
