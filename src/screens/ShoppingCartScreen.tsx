import React from 'react';
import { View, Text, FlatList, Button, StyleSheet, SafeAreaView, Image, Alert } from 'react-native'; // Added Alert
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { CartItem, removeItemFromCart, incrementItemQuantity, decrementItemQuantity, clearCart } from '../store/cartSlice'; // Import clearCart
// import { Header, Footer } from '../components'; // Assuming you want Header/Footer here too
// import CustomButton from '../components/CustomButton';
// import { Button as NativeButton } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation
import { NativeStackNavigationProp } from '@react-navigation/native-stack'; // For typing navigation prop
import { RootStackParamList } from '../navigation/AppNavigator'; // Adjust path as needed

// Define the navigation prop type for this screen
// We need to add 'Checkout' to RootStackParamList later
type ShoppingCartNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ShoppingCart'>;


const ShoppingCartScreen = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<ShoppingCartNavigationProp>(); // Initialize navigation


  const handleRemoveItem = (itemId: string) => {
    dispatch(removeItemFromCart(itemId));
  };

  const handleIncrement = (itemId: string) => {
    dispatch(incrementItemQuantity(itemId));
  };

  const handleDecrement = (itemId: string) => {
    dispatch(decrementItemQuantity(itemId));
  };

  const handleClearCart = () => {
    // Optional: Add a confirmation dialog
    Alert.alert(
      "Clear Cart",
      "Are you sure you want to remove all items from your cart?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Yes, Clear Cart", 
          onPress: () => dispatch(clearCart()),
          style: "destructive" 
        }
      ]
    );
    // If you don't want confirmation, just dispatch:
    // dispatch(clearCart());
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert("Empty Cart", "Please add items to your cart before proceeding to checkout.");
      return;
    }
    // We'll add 'CheckoutScreen' to the navigator soon
    navigation.navigate('CheckoutScreen');
  };


  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemContainer}>
      {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />}
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.quantityContainer}>
        <Button title="-" onPress={() => handleDecrement(item.id)} disabled={item.quantity <= 0} />
        <Text style={styles.itemQuantity}>{item.quantity}</Text>
        <Button title="+" onPress={() => handleIncrement(item.id)} />
      </View>
      <Button title="Remove" onPress={() => handleRemoveItem(item.id)} color="red" />
    </View>
  );

  return (
    <SafeAreaView style={styles.flex}>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={ // Added ListHeaderComponent for the Clear Cart button
              <View style={styles.clearCartButtonContainer}>
                <Button title="Clear Entire Cart" onPress={handleClearCart} color="#E53935" />
              </View>
            }
            ListFooterComponent={
              <View style={styles.totalContainer}>
                <Text style={styles.totalText}>Total: ${calculateTotal()}</Text>
                <Button 
                  title="Proceed to Checkout" 
                  onPress={handleProceedToCheckout} 
                  color="#20B2AA" // Example color
                />
              </View>
              
            }
            contentContainerStyle={styles.listContent}
          />
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#fff',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#555',
  },
  listContent: {
    paddingBottom: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: 'white',
  },
  itemImage: {
    width: 60,
    height: 60,
    marginRight: 15,
    borderRadius: 5,
  },
  itemDetails: {
    flex: 1,
    marginRight: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  itemPrice: {
    fontSize: 14,
    color: '#888',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  itemQuantity: {
    fontSize: 16,
    marginHorizontal: 10,
    minWidth: 20,
    textAlign: 'center',
  },
  footerContainer: { // New container for total and checkout button
    paddingHorizontal: 15,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#f9f9f9',
  },
  totalContainer: {
    alignItems: 'flex-end',
    marginBottom: 15, // Space between total and checkout button
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearCartButtonContainer: {
    marginVertical: 15,
    marginHorizontal: 15,
    alignItems: 'flex-end',
  },
  clearCartButton: {
    backgroundColor: '#E53935',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  clearCartButtonText: {
    fontSize: 14,
  },
  removeButton: {
    backgroundColor: '#ff6347',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginLeft: 5,
  },
  removeButtonText: {
    fontSize: 14,
  },
  checkoutButton: { // Style for the checkout button
    backgroundColor: '#4CAF50', // A green color for checkout
    paddingVertical: 15, // Make it a bit larger
    borderRadius: 25, // Consistent rounding
    alignItems: 'center', // Ensure text is centered if not default
  },
});
   ;

export default ShoppingCartScreen;



// import React from 'react';
// import { View, Text, FlatList, StyleSheet, SafeAreaView, Image, Alert } from 'react-native';
// import { useSelector, useDispatch } from 'react-redux';
// import { RootState, AppDispatch } from '../store';
// import { CartItem, removeItemFromCart, incrementItemQuantity, decrementItemQuantity, clearCart } from '../store/cartSlice';
// import CustomButton from '../components/CustomButton';
// import { Button as NativeButton } from 'react-native';
// import { useNavigation } from '@react-navigation/native'; // Import useNavigation
// import { NativeStackNavigationProp } from '@react-navigation/native-stack'; // For typing navigation prop
// import { RootStackParamList } from '../navigation/AppNavigator'; // Adjust path as needed

// // Define the navigation prop type for this screen
// // We need to add 'Checkout' to RootStackParamList later
// type ShoppingCartNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ShoppingCart'>;


// const ShoppingCartScreen = () => {
//   const cartItems = useSelector((state: RootState) => state.cart.items);
//   const dispatch = useDispatch<AppDispatch>();
//   const navigation = useNavigation<ShoppingCartNavigationProp>(); // Initialize navigation

//   const handleRemoveItem = (itemId: string) => {
//     dispatch(removeItemFromCart(itemId));
//   };

//   const handleIncrement = (itemId: string) => {
//     dispatch(incrementItemQuantity(itemId));
//   };

//   const handleDecrement = (itemId: string) => {
//     dispatch(decrementItemQuantity(itemId));
//   };

//   const handleClearCart = () => {
//     Alert.alert(
//       "Clear Cart",
//       "Are you sure you want to remove all items from your cart?",
//       [
//         { text: "Cancel", style: "cancel" },
//         { text: "Yes, Clear Cart", onPress: () => dispatch(clearCart()), style: "destructive" }
//       ]
//     );
//   };

//   const handleProceedToCheckout = () => {
//     if (cartItems.length === 0) {
//       Alert.alert("Empty Cart", "Please add items to your cart before proceeding to checkout.");
//       return;
//     }
//     // We'll add 'CheckoutScreen' to the navigator soon
//     navigation.navigate('CheckoutScreen');
//   };

//   const calculateTotal = () => {
//     return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
//   };

//   const renderCartItem = ({ item }: { item: CartItem }) => (
//     <View style={styles.itemContainer}>
//       {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />}
//       <View style={styles.itemDetails}>
//         <Text style={styles.itemName}>{item.name}</Text>
//         <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
//       </View>
//       <View style={styles.quantityContainer}>
//         <NativeButton title="-" onPress={() => handleDecrement(item.id)} disabled={item.quantity <= 0} />
//         <Text style={styles.itemQuantity}>{item.quantity}</Text>
//         <NativeButton title="+" onPress={() => handleIncrement(item.id)} />
//       </View>
//       <CustomButton
//         title="Remove"
//         onPress={() => handleRemoveItem(item.id)}
//         buttonStyle={styles.removeButton}
//         textStyle={styles.removeButtonText}
//       />
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.flex}>
//       {cartItems.length === 0 ? (
//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>Your cart is empty.</Text>
//         </View>
//       ) : (
//         <>
//           <FlatList
//             data={cartItems}
//             renderItem={renderCartItem}
//             keyExtractor={(item) => item.id}
//             ListHeaderComponent={
//               <View style={styles.clearCartButtonContainer}>
//                 <CustomButton
//                   title="Clear Entire Cart"
//                   onPress={handleClearCart}
//                   buttonStyle={styles.clearCartButton}
//                   textStyle={styles.clearCartButtonText}
//                 />
//               </View>
//             }
//             ListFooterComponent={
//               <View style={styles.footerContainer}>
//                 <View style={styles.totalContainer}>
//                   <Text style={styles.totalText}>Total: ${calculateTotal()}</Text>
//                 </View>
//                 <CustomButton
//                   title="Proceed to Checkout"
//                   onPress={handleProceedToCheckout}
//                   buttonStyle={styles.checkoutButton}
//                 />
//               </View>
//             }
//             contentContainerStyle={styles.listContent}
//           />
//         </>
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   flex: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   emptyText: {
//     fontSize: 18,
//     color: '#555',
//   },
//   listContent: {
//     paddingBottom: 20,
//   },
//   itemContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//     backgroundColor: 'white',
//   },
//   itemImage: {
//     width: 60,
//     height: 60,
//     marginRight: 15,
//     borderRadius: 5,
//   },
//   itemDetails: {
//     flex: 1,
//     marginRight: 10,
//   },
//   itemName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   itemPrice: {
//     fontSize: 14,
//     color: '#888',
//   },
//   quantityContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   itemQuantity: {
//     fontSize: 16,
//     marginHorizontal: 10,
//     minWidth: 20,
//     textAlign: 'center',
//   },
//   footerContainer: { // New container for total and checkout button
//     paddingHorizontal: 15,
//     paddingVertical: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#eee',
//     backgroundColor: '#f9f9f9',
//   },
//   totalContainer: {
//     alignItems: 'flex-end',
//     marginBottom: 15, // Space between total and checkout button
//   },
//   totalText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   clearCartButtonContainer: {
//     marginVertical: 15,
//     marginHorizontal: 15,
//     alignItems: 'flex-end',
//   },
//   clearCartButton: {
//     backgroundColor: '#E53935',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 20,
//   },
//   clearCartButtonText: {
//     fontSize: 14,
//   },
//   removeButton: {
//     backgroundColor: '#ff6347',
//     paddingVertical: 8,
//     paddingHorizontal: 15,
//     borderRadius: 15,
//     marginLeft: 5,
//   },
//   removeButtonText: {
//     fontSize: 14,
//   },
//   checkoutButton: { // Style for the checkout button
//     backgroundColor: '#4CAF50', // A green color for checkout
//     paddingVertical: 15, // Make it a bit larger
//     borderRadius: 25, // Consistent rounding
//     alignItems: 'center', // Ensure text is centered if not default
//   },
// });

// export default ShoppingCartScreen;