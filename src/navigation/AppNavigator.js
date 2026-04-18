import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

import SplashScreen from '../screens/SplashScreen';
import { OnboardingScreen, RoleSelectScreen } from '../screens/OnboardingScreens';
import { LoginScreen, RegisterScreen, ForgotPasswordScreen, OTPScreen, NewPasswordScreen } from '../screens/AuthScreens';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen, { SearchHistoryScreen } from '../screens/SearchScreen';
import JobDetailScreen from '../screens/JobDetailScreen';
import { ProfileScreen, SavedJobsScreen, NotificationsScreen, MessagesScreen, ChatDetailScreen } from '../screens/OtherScreens';
import { ApplyScreen, ApplicationHistoryScreen, ProfileDetailScreen, EditProfileScreen } from '../screens/ApplyFlowScreens';
import SettingsScreen from '../screens/SettingsScreen';
import { FilterBasicScreen, FilterAdvancedScreen } from '../screens/FilterScreens';
import { LocationSelectScreen, SalarySelectScreen, JobTypeSelectScreen } from '../screens/FilterLocationSalary';
import { CompaniesScreen, CompanyDetailScreen } from '../screens/CompaniesScreen';
import { DarkModeHomeScreen, LoadingScreen, ErrorScreen, OfflineScreen, UpdateScreen, FeedbackScreen } from '../screens/UtilityScreens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ label, emoji, focused }) => (
  <View style={tabStyles.iconWrap}>
    <Text style={[tabStyles.emoji, focused && tabStyles.emojiActive]}>{emoji}</Text>
    <Text style={[tabStyles.label, focused && tabStyles.labelActive]}>{label}</Text>
  </View>
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: '#fff', borderTopWidth: 0.5, borderTopColor: '#E5E7EB', paddingBottom: 12, height: 72 },
      tabBarShowLabel: false,
    }}
  >
    <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Trang chủ" emoji="🏠" focused={focused} /> }} />
    <Tab.Screen name="Jobs" component={SearchScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Tìm kiếm" emoji="🔍" focused={focused} /> }} />
    <Tab.Screen name="SavedJobsTab" component={SavedJobsScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Đã lưu" emoji="📋" focused={focused} /> }} />
    <Tab.Screen name="MessagesTab" component={MessagesScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Nhắn tin" emoji="💬" focused={focused} /> }} />
    <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon label="Hồ sơ" emoji="👤" focused={focused} /> }} />
  </Tab.Navigator>
);

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Loading" component={LoadingScreen} />
    <Stack.Screen name="Onboarding1" component={OnboardingScreen} />
    <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    <Stack.Screen name="OTPScreen" component={OTPScreen} />
    <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
    <Stack.Screen name="MainApp" component={MainTabs} />
    <Stack.Screen name="Search" component={SearchScreen} />
    <Stack.Screen name="SearchHistory" component={SearchHistoryScreen} />
    <Stack.Screen name="JobDetail" component={JobDetailScreen} />
    <Stack.Screen name="Apply" component={ApplyScreen} />
    <Stack.Screen name="ApplicationHistory" component={ApplicationHistoryScreen} />
    <Stack.Screen name="ProfileDetail" component={ProfileDetailScreen} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    <Stack.Screen name="SavedJobs" component={SavedJobsScreen} />
    <Stack.Screen name="Filter" component={FilterBasicScreen} />
    <Stack.Screen name="FilterAdvanced" component={FilterAdvancedScreen} />
    <Stack.Screen name="LocationSelect" component={LocationSelectScreen} />
    <Stack.Screen name="SalarySelect" component={SalarySelectScreen} />
    <Stack.Screen name="JobTypeSelect" component={JobTypeSelectScreen} />
    <Stack.Screen name="Companies" component={CompaniesScreen} />
    <Stack.Screen name="CompanyDetail" component={CompanyDetailScreen} />
    <Stack.Screen name="Notifications" component={NotificationsScreen} />
    <Stack.Screen name="Messages" component={MessagesScreen} />
    <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
    <Stack.Screen name="Profile" component={ProfileScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
    <Stack.Screen name="DarkMode" component={DarkModeHomeScreen} />
    <Stack.Screen name="Error" component={ErrorScreen} />
    <Stack.Screen name="Offline" component={OfflineScreen} />
    <Stack.Screen name="Update" component={UpdateScreen} />
    <Stack.Screen name="Feedback" component={FeedbackScreen} />
  </Stack.Navigator>
);

const tabStyles = StyleSheet.create({
  iconWrap: { alignItems: 'center', paddingTop: 4 },
  emoji: { fontSize: 22, opacity: 0.4 },
  emojiActive: { opacity: 1 },
  label: { fontSize: 10, color: Colors.gray400, marginTop: 2 },
  labelActive: { color: Colors.primary, fontWeight: '700' },
});

export default AppNavigator;
