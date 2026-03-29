import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/Home/HomeScreen';
import DiscoveryScreen from '../screens/Discovery/DiscoveryScreen';
import AccountScreen from '../screens/Account/AccountScreen';
import CalendarScreen from '../screens/Calendar/CalendarScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

// 相亲相关页面
import PetDetailScreen from '../screens/Home/PetDetailScreen';
import AddPetScreen from '../screens/Home/AddPetScreen';
import EditPetScreen from '../screens/Home/EditPetScreen';

// 记账页面
import AddExpenseScreen from '../screens/Account/AddExpenseScreen';

// 纪念日页面
import AddAnniversaryScreen from '../screens/Calendar/AddAnniversaryScreen';

// 社区页面
import PostDetailScreen from '../screens/Discovery/PostDetailScreen';
import AddPostScreen from '../screens/Discovery/AddPostScreen';

import { COLORS } from '../constants';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const DiscoveryStack = createNativeStackNavigator();
const AccountStack = createNativeStackNavigator();
const CalendarStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

// 首页Stack
const HomeStackScreen = () => (
  <HomeStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.card },
      headerTintColor: COLORS.text,
      headerTitleStyle: { fontWeight: '600' }
    }}
  >
    <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ title: '宠物相亲' }} />
    <HomeStack.Screen name="PetDetail" component={PetDetailScreen} options={{ title: '宠物详情' }} />
    <HomeStack.Screen name="AddPet" component={AddPetScreen} options={{ title: '添加宠物' }} />
    <HomeStack.Screen name="EditPet" component={EditPetScreen} options={{ title: '编辑宠物' }} />
  </HomeStack.Navigator>
);

// 发现Stack
const DiscoveryStackScreen = () => (
  <DiscoveryStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.card },
      headerTintColor: COLORS.text,
      headerTitleStyle: { fontWeight: '600' }
    }}
  >
    <DiscoveryStack.Screen name="DiscoveryMain" component={DiscoveryScreen} options={{ title: '宠物社区' }} />
    <DiscoveryStack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: '动态详情' }} />
    <DiscoveryStack.Screen name="AddPost" component={AddPostScreen} options={{ title: '发布动态' }} />
  </DiscoveryStack.Navigator>
);

// 记账Stack
const AccountStackScreen = () => (
  <AccountStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.card },
      headerTintColor: COLORS.text,
      headerTitleStyle: { fontWeight: '600' }
    }}
  >
    <AccountStack.Screen name="AccountMain" component={AccountScreen} options={{ title: '宠物记账' }} />
    <AccountStack.Screen name="AddExpense" component={AddExpenseScreen} options={{ title: '添加记账' }} />
  </AccountStack.Navigator>
);

// 纪念日Stack
const CalendarStackScreen = () => (
  <CalendarStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.card },
      headerTintColor: COLORS.text,
      headerTitleStyle: { fontWeight: '600' }
    }}
  >
    <CalendarStack.Screen name="CalendarMain" component={CalendarScreen} options={{ title: '纪念日' }} />
    <CalendarStack.Screen name="AddAnniversary" component={AddAnniversaryScreen} options={{ title: '添加纪念日' }} />
  </CalendarStack.Navigator>
);

// 我的Stack
const ProfileStackScreen = () => (
  <ProfileStack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.card },
      headerTintColor: COLORS.text,
      headerTitleStyle: { fontWeight: '600' }
    }}
  >
    <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} options={{ title: '我的' }} />
  </ProfileStack.Navigator>
);

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Home') {
              iconName = focused ? 'heart' : 'heart-outline';
            } else if (route.name === 'Discovery') {
              iconName = focused ? 'compass' : 'compass-outline';
            } else if (route.name === 'Account') {
              iconName = focused ? 'wallet' : 'wallet-outline';
            } else if (route.name === 'Calendar') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            } else {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textSecondary,
          tabBarStyle: {
            backgroundColor: COLORS.card,
            borderTopColor: COLORS.border,
            paddingBottom: 4,
            height: 60
          },
          tabBarLabelStyle: {
            fontSize: 12,
            marginTop: -4
          },
          headerShown: false
        })}
      >
        <Tab.Screen name="Home" component={HomeStackScreen} />
        <Tab.Screen name="Discovery" component={DiscoveryStackScreen} />
        <Tab.Screen name="Account" component={AccountStackScreen} />
        <Tab.Screen name="Calendar" component={CalendarStackScreen} />
        <Tab.Screen name="Profile" component={ProfileStackScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}