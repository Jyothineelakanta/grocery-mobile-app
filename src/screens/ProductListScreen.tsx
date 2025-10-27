// filepath: /Users/jyothineelakanta/Documents/grocery/GroceryMobileApp/src/screens/ProductListScreen.tsx
import React, { useState, useMemo } from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View, Text, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Import Picker
import { Header, Footer, ProductCard } from '../components';
import productsData from '../data/products.json';
import { useDispatch } from 'react-redux';
import { addItemToCart } from '../store/cartSlice';
import type { AppDispatch } from '../store';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  description?: string;
}

type ProductListNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductList'>;

// Define sort options
enum SortOption {
  NONE = 'none',
  PRICE_ASC = 'price_asc',
  PRICE_DESC = 'price_desc',
  NAME_ASC = 'name_asc',
  NAME_DESC = 'name_desc',
}

const ProductListScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<ProductListNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.NONE); // State for sort option

  const handleAddToCart = (product: Product) => {
    const { id, name, price, imageUrl } = product;
    dispatch(addItemToCart({ id, name, price, imageUrl }));
  };

  const handleProductPress = (productId: string) => {
    navigation.navigate('ProductDetail', { productId: productId });
  };

  // Filter and sort products
  const processedProducts = useMemo(() => {
    let products = [...productsData]; // Create a new array to avoid mutating original data

    // Filter by search query
    if (searchQuery) {
      products = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    switch (sortOption) {
      case SortOption.PRICE_ASC:
        products.sort((a, b) => a.price - b.price);
        break;
      case SortOption.PRICE_DESC:
        products.sort((a, b) => b.price - a.price);
        break;
      case SortOption.NAME_ASC:
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case SortOption.NAME_DESC:
        products.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case SortOption.NONE:
      default:
        // No sorting or default sort (e.g., by ID or original order)
        // If productsData has a natural order you want to preserve for 'NONE',
        // ensure it's maintained or re-sort by ID if necessary.
        // For simplicity, we'll keep the filtered order if no sort is selected.
        break;
    }
    return products;
  }, [searchQuery, sortOption]); // Re-calculate when searchQuery or sortOption changes

  return (
    <SafeAreaView style={styles.flex}>
      <StatusBar barStyle={'dark-content'} />
      <Header title="My Grocery Store" showCartButton={true} />
      <View style={styles.controlsContainer}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#888"
          />
        </View>
        <View style={styles.sortContainer}>
          <Picker
            selectedValue={sortOption}
            style={styles.picker}
            onValueChange={(itemValue) => setSortOption(itemValue as SortOption)}
            dropdownIconColor="#00796B"
          >
            <Picker.Item label="Sort by..." value={SortOption.NONE} style={styles.pickerItem} />
            <Picker.Item label="Price: Low to High" value={SortOption.PRICE_ASC} style={styles.pickerItem} />
            <Picker.Item label="Price: High to Low" value={SortOption.PRICE_DESC} style={styles.pickerItem} />
            <Picker.Item label="Name: A to Z" value={SortOption.NAME_ASC} style={styles.pickerItem} />
            <Picker.Item label="Name: Z to A" value={SortOption.NAME_DESC} style={styles.pickerItem} />
          </Picker>
        </View>
      </View>
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.flex}>
        <View style={styles.container}>
          {processedProducts.length > 0 ? (
            processedProducts.map((productItem: Product) => (
              <ProductCard
                key={productItem.id}
                product={productItem}
                onAddToCart={handleAddToCart}
                onPressCard={handleProductPress}
              />
            ))
          ) : (
            <Text style={styles.noProductsText}>
              {searchQuery || sortOption !== SortOption.NONE ? 'No products match your criteria.' : 'No products available.'}
            </Text>
          )}
        </View>
      </ScrollView>
      <Footer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  controlsContainer: { // Container for both search and sort
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchContainer: {
    // Removed padding from here, moved to controlsContainer
    marginBottom: 10, // Space between search and sort
  },
  searchInput: {
    height: 45,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
  },
  sortContainer: {
    backgroundColor: '#f0f0f0', // Similar background to search input
    borderRadius: 8, // Rounded corners for the picker container
    // borderWidth: 1, // Optional border
    // borderColor: '#ddd',
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#333', // Text color of selected item
  },
  pickerItem: { // Style for individual picker items (works better on Android)
   // fontSize: 16, // You can try styling items, but it's platform-dependent
   // color: '#333',
  },
  container: {
    paddingVertical: 8,
    paddingHorizontal: 10, // Added horizontal padding for product cards
    paddingBottom: 60, // Ensure space for footer
  },
  noProductsText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  }
});

export default ProductListScreen;
// import React,{useState, useMemo} from 'react'; // Import useState and useMemo
// import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View, Text, TextInput } from 'react-native';
// import { Header, Footer, ProductCard } from '../components';
// import productsData from '../data/products.json';
// import { useDispatch } from 'react-redux';
// import { addItemToCart } from '../store/cartSlice';
// import type { AppDispatch } from '../store';
// import { useNavigation } from '@react-navigation/native'; // Import useNavigation
// import { NativeStackNavigationProp } from '@react-navigation/native-stack'; // For typing navigation prop
// import { RootStackParamList } from '../navigation/AppNavigator'; // Adjust path as needed


// interface Product {
//   id: string;
//   name: string;
//   price: number;
//   imageUrl?: string;
//   description?: string;
// }

// // Define the navigation prop type for this screen
// type ProductListNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductList'>;

// const ProductListScreen = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const navigation = useNavigation<ProductListNavigationProp>(); // Initialize navigation
//   const [searchQuery, setSearchQuery] = useState(''); // State for the search query


//   const handleAddToCart = (product: Product) => {
//     console.log('Adding to cart with Redux:', product);
//     const { id, name, price, imageUrl } = product;
//     dispatch(addItemToCart({ id, name, price, imageUrl }));
//   };

//   const handleProductPress = (productId: string) => {
//     console.log('Navigating to ProductDetail for ID:', productId);
//     navigation.navigate('ProductDetail', { productId: productId }); // Navigate to ProductDetail
//   };

//   const filteredProducts = useMemo(() => {
//     if (!searchQuery) {
//       return productsData;
//     }
//     return productsData.filter(product =>
//       product.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   }, [searchQuery]);

//   return (
//     <SafeAreaView style={styles.flex}>
//       <StatusBar barStyle={'dark-content'} />
//       <Header title="My Grocery Store" showCartButton={true} />
//       <View style={styles.searchContainer}>
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search products..."
//           value={searchQuery}
//           onChangeText={setSearchQuery} // Update searchQuery state on text change
//           placeholderTextColor="#888"
//         />
//       </View>
//       <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.flex}>
//         <View style={styles.container}>
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((productItem: Product) => (
//               <ProductCard
//                 key={productItem.id}
//                 product={productItem}
//                 onAddToCart={handleAddToCart}
//                 onPressCard={handleProductPress} // Pass the new handler
//               />
//             ))
//           ) : (
//             <Text style={styles.noProductsText}>
//               {searchQuery ? 'No products match your search.' : 'No products available.'}
//             </Text>
//           )}
//         </View>
//       </ScrollView>
//       <Footer />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   flex: {
//     flex: 1,
//     backgroundColor: '#f5f5f5', // Light background for the screen
//   },
//   container: {
//     paddingVertical: 8, 
//     padding: 10,
//     paddingBottom: 60,
   
//   },
//   searchContainer: {
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     backgroundColor: '#fff', // Give search bar a distinct background
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   searchInput: {
//     height: 45,
//     backgroundColor: '#f0f0f0',
//     borderRadius: 20, // Rounded search bar
//     paddingHorizontal: 15,
//     fontSize: 16,
//     color: '#333',
//   },
  
//   noProductsText: { // Style for the "no products" message
//     textAlign: 'center',
//     marginTop: 20,
//     fontSize: 16,
//     color: '#666',
//   }
  
// });

// export default ProductListScreen;