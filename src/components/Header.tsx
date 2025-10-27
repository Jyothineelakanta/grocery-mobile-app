// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';

// interface HeaderProps {
//   title?: string;
// }

// const Header: React.FC<HeaderProps> = ({ title = 'Grocery App' }) => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{title}</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     height: 60,
//     paddingTop: 15,
//     backgroundColor: '#20B2AA', // Example color, feel free to change
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     elevation: 2,
//     position: 'relative',
//   },
//   title: {
//     fontSize: 20,
//     color: '#fff', // Example color
//     fontWeight: 'bold',
//   },
// });

// export default Header;
// filepath: /Users/jyothineelakanta/Documents/grocery/GroceryMobileApp/src/components/Header.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator'; // Adjust path if necessary
import { useSelector } from 'react-redux'; // Import useSelector
import { RootState } from '../store'; // Import RootState

interface HeaderProps {
  title?: string;
  showCartButton?: boolean;
}

type HeaderNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Header: React.FC<HeaderProps> = ({ title = 'Grocery App', showCartButton }) => {
  const navigation = useNavigation<HeaderNavigationProp>();
  // Get cart items count from Redux store
  const cartItemCount = useSelector((state: RootState) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );
  // Or, if you want to count unique items: state.cart.items.length

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showCartButton && (
        <TouchableOpacity
          style={styles.cartButtonContainer}
          onPress={() => navigation.navigate('ShoppingCart')}
        >
          <Text style={styles.cartButtonText}>Cart</Text>
          {cartItemCount > 0 && (
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>{cartItemCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    paddingTop: 15, // Adjust as needed for status bar
    backgroundColor: '#20B2AA', // Example color
    alignItems: 'center',
    justifyContent: 'center', // Centers title if no cart button or if title is flex: 1
    flexDirection: 'row', // Allow title and button side-by-side
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    elevation: 2,
    position: 'relative', // Important for badge positioning if absolute
  },
  title: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    flex: 1, // Allows title to take up space and center if cart button is on the right
    textAlign: 'center', // Or 'left' if you prefer
  },
  cartButtonContainer: {
    flexDirection: 'row', // To align cart text and badge
    alignItems: 'center',
    padding: 5,
    // position: 'absolute', // Alternatively, use absolute positioning
    // right: 10,
    // top: 20, // Adjust based on container padding/height
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  badgeContainer: {
    backgroundColor: 'red',
    borderRadius: 10, // Makes it circular
    minWidth: 20, // Ensures a minimum size for single digits
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5, // Space between "Cart" text and badge
    paddingHorizontal: 5, // Padding inside the badge
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default Header;