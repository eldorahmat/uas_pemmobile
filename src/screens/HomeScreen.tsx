import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TextInput, StatusBar } from 'react-native';
import { BlurView } from 'expo-blur';
import ProductCard from '../components/ProductCard';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }: any) {
  const [products, setProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F1" />
      
      {/* Ornamen Background */}
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Temukan Barangmu</Text>
        
        {/* Search Bar dengan efek Glassmorphism */}
        <BlurView intensity={60} tint="light" style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#435C4E" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Cari barang bekas..." 
            placeholderTextColor="#7A8B80"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </BlurView>
      </View>

      {isLoading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color="#435C4E" />
          <Text style={{ marginTop: 10, color: '#435C4E' }}>Menyelami katalog...</Text>
        </View>
      ) : isError ? (
        <View style={styles.centerBox}>
          <Text style={styles.errorText}>Waduh, gagal terhubung ke server.</Text>
        </View>
      ) : (
        <FlatList 
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 5 }}
          renderItem={({ item }) => (
            <ProductCard 
              title={item.title}
              price={item.price}
              thumbnail={item.thumbnail}
              onPress={() => navigation.navigate('Detail', { productData: item })}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Barang tidak ditemukan.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F1',
    paddingHorizontal: 10,
  },
  // Ornamen
  circleTopRight: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#95B09E',
    opacity: 0.25,
  },
  circleBottomLeft: {
    position: 'absolute',
    bottom: 50,
    left: -150,
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: '#435C4E',
    opacity: 0.15,
  },
  header: {
    marginTop: 50,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#435C4E',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    backgroundColor: 'rgba(255,255,255,0.4)',
    overflow: 'hidden',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    color: '#2D3E35',
    fontSize: 16,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#D9534F',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#7A8B80',
    fontSize: 16,
  },
});