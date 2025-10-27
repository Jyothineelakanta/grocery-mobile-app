// filepath: /Users/jyothineelakanta/Documents/grocery/GroceryMobileApp/src/screens/CheckoutScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { clearCart } from '../store/cartSlice';
import CustomButton from '../components/CustomButton';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator'; // Adjust path as needed

// Define the navigation prop type for this screen
type CheckoutScreenNavigationProp = NativeStackScreenProps<RootStackParamList, 'CheckoutScreen'>;

const CheckoutScreen: React.FC<CheckoutScreenNavigationProp> = ({ navigation }) => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  };

  const handlePlaceOrder = () => {
    // In a real app, you'd send the order to a backend here.
    // For now, we'll just clear the cart and show a success message.
    dispatch(clearCart());
    Alert.alert(
      "Order Placed!",
      "Thank you for your purchase. Your items will be ready soon.",
      [
        { text: "OK", onPress: () => navigation.popToTop() } // Go back to the first screen (ProductList)
      ]
    );
  };

  if (cartItems.length === 0) {
     // This case should ideally be handled before navigating here,
     // but as a fallback:
     return (
         <SafeAreaView style={styles.container}>
             <Text style={styles.title}>Your Cart is Empty</Text>
             <CustomButton title="Go Back to Shopping" onPress={() => navigation.goBack()} />
         </SafeAreaView>
     )
  }

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Order Summary</Text>

        {cartItems.map(item => (
          <View key={item.id} style={styles.itemContainer}>
            <Text style={styles.itemName}>{item.name} (x{item.quantity})</Text>
            <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}

        <View style={styles.totalSection}>
          <Text style={styles.totalText}>Total Amount:</Text>
          <Text style={styles.totalAmount}>${calculateTotal()}</Text>
        </View>

        {/* Placeholder for address, payment method, etc. in a real app */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Delivery Address (Placeholder)</Text>
          <Text style={styles.placeholderText}>123 Main St, Anytown, USA</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Payment Method (Placeholder)</Text>
          <Text style={styles.placeholderText}>**** **** **** 1234</Text>
        </View>

        <CustomButton
          title="Place Order"
          onPress={handlePlaceOrder}
          buttonStyle={styles.placeOrderButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 16,
    color: '#555',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#20B2AA',
  },
  formSection: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600', // Semibold
    marginBottom: 8,
    color: '#444',
  },
  placeholderText: {
    fontSize: 16,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    color: '#666',
  },
  placeOrderButton: {
    marginTop: 30,
    backgroundColor: '#4CAF50', // Green for place order
    paddingVertical: 15,
  },
});

export default CheckoutScreen;