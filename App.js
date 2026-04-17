import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import thư viện Icon có sẵn của Expo
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; 

// Import các màn hình của bạn
import { HomeScreen } from './src/screens/HomeScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { BeveragesScreen } from './src/screens/BeveragesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- TẠO NHANH 3 TRANG TẠM THỜI CHO MENU ---
const CartScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>🛒 Cart Screen</Text>
  </View>
);
const FavouriteScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>❤️ Favourite Screen</Text>
  </View>
);
const AccountScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>👤 Account Screen</Text>
  </View>
);
// -------------------------------------------

// --- CẤU HÌNH THANH MENU DƯỚI ĐÁY (BOTTOM TABS) ---
function BottomNavTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#53B175', // Màu xanh lá khi được chọn
        tabBarInactiveTintColor: '#181725', // Màu đen khi không chọn
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
          backgroundColor: '#fff',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        // Cấu hình Icon cho từng Tab
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === 'Shop') {
            return <MaterialCommunityIcons name="storefront-outline" size={26} color={color} />;
          } else if (route.name === 'Explore') {
            return <MaterialCommunityIcons name="text-search" size={26} color={color} />;
          } else if (route.name === 'Cart') {
            return <Ionicons name="cart-outline" size={26} color={color} />;
          } else if (route.name === 'Favourite') {
            return <Ionicons name="heart-outline" size={26} color={color} />;
          } else if (route.name === 'Account') {
            return <Ionicons name="person-outline" size={26} color={color} />;
          }
        },
      })}
    >
      <Tab.Screen name="Shop" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Favourite" component={FavouriteScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}

// --- CẤU HÌNH LUỒNG CHUYỂN TRANG CHÍNH ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Đưa toàn bộ hệ thống Tab vào làm màn hình gốc */}
        <Stack.Screen name="MainTabs" component={BottomNavTabs} />
        
        {/* Các trang chi tiết sẽ nằm đè lên trên thanh Menu khi bấm vào */}
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Beverages" component={BeveragesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}