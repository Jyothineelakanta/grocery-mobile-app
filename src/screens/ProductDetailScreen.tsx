import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View, Text, Image, Button } from 'react-native';
import { Header, Footer } from '../components'; // Adjusted path
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator'; // Adjust path
import productsData from '../data/products.json'; // Your product data
import { useDispatch } from 'react-redux';
import { addItemToCart } from '../store/cartSlice';
import type { AppDispatch } from '../store';

// Define the Product type (should match the structure in products.json)
interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  description?: string; // Optional: Add description to your products.json
}

// Define the props for this screen, including route params
type ProductDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ route }) => {
  const { productId } = route.params; // Get productId from navigation params
  const dispatch = useDispatch<AppDispatch>();

  // Find the product from your data source
  // Ensure productsData has the same Product interface
  const product = productsData.find((p: Product) => p.id === productId);

  const handleAddToCart = () => {
    if (product) {
      console.log('Adding to cart from Detail Screen:', product);
      const { id, name, price, imageUrl } = product;
      dispatch(addItemToCart({ id, name, price, imageUrl }));
      // Optionally, navigate to cart or show a success message
    }
  };

  if (!product) {
    return (
      <SafeAreaView style={styles.flex}>
        <Header title="Product Not Found" showCartButton={true} />
        <View style={styles.container}>
          <Text>Sorry, the product could not be found.</Text>
        </View>
        <Footer />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.flex}>
      <StatusBar barStyle={'dark-content'} />
      {/* Header title could be dynamic: product.name */}
      {/* The navigator will show its own header with "Product Details" or what you set in AppNavigator */}
      {/* So you might not need this custom Header component here unless you want full control */}
      {/* <Header title={product.name || "Product Details"} showCartButton={true} /> */}
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.flex}>
        <View style={styles.container}>
          {product.imageUrl && (
            <Image source={{ uri: product.imageUrl }} style={styles.productImage} resizeMode="contain" />
          )}
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
          {product.description && (
            <Text style={styles.productDescription}>{product.description}</Text>
          )}
          <View style={styles.buttonContainer}>
            <Button title="Add to Cart" onPress={handleAddToCart} color="#20B2AA" />
          </View>
        </View>
      </ScrollView>
      {/* <Footer /> */}
      {/* Footer might be redundant if you have a global footer or tab bar later */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#fff', // Added background color
  },
  container: {
    padding: 20, // Increased padding
    alignItems: 'center', // Center content like image and text
  },
  productImage: {
    width: '100%',
    height: 300, // Adjust as needed
    marginBottom: 20,
    borderRadius: 5, // Optional
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 20,
    color: '#888',
    marginBottom: 15,
  },
  productDescription: {
    fontSize: 16,
    textAlign: 'left', // Or 'justify'
    marginBottom: 20,
    lineHeight: 22,
  },
  buttonContainer: {
    marginTop: 20,
    width: '80%', // Make button wider
  }
});

export default ProductDetailScreen;