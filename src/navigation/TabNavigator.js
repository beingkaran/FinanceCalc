import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import EMIScreen from '../screens/EMIScreen';
import SIPScreen from '../screens/SIPScreen';
import CompoundScreen from '../screens/CompoundScreen';
import { COLORS } from '../utils/theme';

const Tab = createBottomTabNavigator();

const TAB_CONFIG = [
  { name: 'EMI',      component: EMIScreen,      icon: 'home',        label: 'EMI' },
  { name: 'SIP',      component: SIPScreen,      icon: 'trending-up', label: 'SIP' },
  { name: 'Compound', component: CompoundScreen, icon: 'analytics',   label: 'ROI' },
];

function TabIcon({ name, focused }) {
  return (
    <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
      <Ionicons
        name={focused ? name : `${name}-outline`}
        size={22}
        color={focused ? COLORS.accent : COLORS.textMuted}
      />
    </View>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const config = TAB_CONFIG.find((t) => t.name === route.name);
        return {
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon name={config.icon} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
              {config.label}
            </Text>
          ),
          tabBarStyle: styles.tabBar,
          tabBarItemStyle: styles.tabItem,
        };
      }}
      initialRouteName="EMI"
    >
      {TAB_CONFIG.map((t) => (
        <Tab.Screen key={t.name} name={t.name} component={t.component} />
      ))}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.tabBar,
    borderTopColor: COLORS.tabBorder,
    borderTopWidth: 1,
    height: 62,
    paddingTop: 4,
    paddingBottom: 8,
    elevation: 0,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 40,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  iconWrapActive: {
    backgroundColor: COLORS.accentGlow,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
    letterSpacing: 0.4,
    marginTop: 1,
  },
  tabLabelActive: {
    color: COLORS.accent,
  },
});
