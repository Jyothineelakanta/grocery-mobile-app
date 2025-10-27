import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProductListScreen from '../screens/ProductListScreen';
import ShoppingCartScreen from '../screens/ShoppingCartScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CheckoutScreen from '../screens/CheckoutScreen'; // Import the new screen

import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export type RootStackParamList = {
  ProductList: undefined;
  ShoppingCart: undefined;
  ProductDetail: { productId: string };
  CheckoutScreen: undefined; // Add CheckoutScreen route (no params for now)
  // Add other screens and their params here
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ProductList"
        screenOptions={({ navigation }) => ({
          // headerRight is now handled by the custom Header component in ProductListScreen
          // and by default navigator header on other screens.
          // If you want a global cart icon on all headers (except where overridden):
          // headerRight: () => (
          //   <TouchableOpacity
          //     onPress={() => navigation.navigate('ShoppingCart')}
          //     style={styles.cartButton}
          //   >
          //     <Text style={styles.cartButtonText}>Cart</Text>
          //   </TouchableOpacity>
          // ),
          headerTintColor: '#20B2AA', // Example: Set a default header tint color
          headerTitleStyle: { fontWeight: 'bold' },
        })}
      >
        <Stack.Screen
          name="ProductList"
          component={ProductListScreen}
          options={{
            headerShown: false, // We use custom Header in ProductListScreen
          }}
        />
        <Stack.Screen
          name="ShoppingCart"
          component={ShoppingCartScreen}
          options={{
            title: 'My Shopping Cart', // Updated title
            // headerRight: () => null, // No need for cart icon on cart screen if using global one
          }}
        />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{
            title: 'Product Details',
          }}
        />
        <Stack.Screen // Add the new screen to the navigator
          name="CheckoutScreen"
          component={CheckoutScreen}
          options={{
            title: 'Checkout',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// Styles for a global cart button if you were to use it in screenOptions
// const styles = StyleSheet.create({
//   cartButton: {
//     marginRight: 15,
//     padding: 5,
//   },
//   cartButtonText: {
//     fontSize: 16,
//     color: '#20B2AA', // Match headerTintColor
//   },
// });

export default AppNavigator;
// // filepath: /Users/jyothineelakanta/Documents/grocery/GroceryMobileApp/src/navigation/AppNavigator.tsx
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import ProductListScreen from '../screens/ProductListScreen'; // Adjust path
// import ShoppingCartScreen from '../screens/ShoppingCartScreen'; // Adjust path
// import ProductDetailScreen from '../screens/ProductDetailScreen'; // Adjust path if you have a product detail screen
// import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// // Define the type for your stack navigator's parameters
// // It's good to keep this type definition alongside the navigator that uses it.
// export type RootStackParamList = {
//   ProductList: undefined;
//   ShoppingCart: undefined;
//   ProductDetail: { productId: string }
//   // Add other screens and their params here
// };

// const Stack = createNativeStackNavigator<RootStackParamList>();

// const AppNavigator = () => {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator
//         initialRouteName="ProductList"
//         screenOptions={({ navigation }) => ({
//           headerRight: () => (
//             <TouchableOpacity
//               onPress={() => navigation.navigate('ShoppingCart')}
//               style={styles.cartButton}
//             >
//               <Text style={styles.cartButtonText}>Cart</Text>
//             </TouchableOpacity>
//           ),
//         })}
//       >
//         <Stack.Screen
//           name="ProductList"
//           component={ProductListScreen}
//           options={{
//             headerShown: false,
//           }}
//         />
//         <Stack.Screen
//           name="ShoppingCart"
//           component={ShoppingCartScreen}
//           options={{
//             title: 'My Cart',
//             headerRight: () => null,
//           }}
//         />
//         <Stack.Screen
//           name="ProductDetail" // Add the new screen to the navigator
//           component={ProductDetailScreen}
//           options={({ route }) => ({ // Options can be a function to access route params
//             title: 'Product Details', // Or set dynamically based on product name
//             // headerRight: () => null, // Keep the default cart icon or customize
//           })}
//         />
        
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// const styles = StyleSheet.create({
//   cartButton: {
//     marginRight: 15,
//     padding: 5,
//   },
//   cartButtonText: {
//     fontSize: 16,
//     color: '#007AFF', // iOS default blue, customize as needed
//   },
// });

// export default AppNavigator;