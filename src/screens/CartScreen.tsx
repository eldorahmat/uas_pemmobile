import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Alert, StatusBar } from 'react-native';
import CustomButton from '../components/CustomButton';

// Data simulasi keranjang belanja mahasiswa
const cartItems = [
  { id: '1', title: 'Laptop Bekas Mahasiswa', price: 250, qty: 1, image: 'https://cdn.dummyjson.com/product-images/1/thumbnail.jpg' },
  { id: '2', title: 'Buku Kalkulus Edisi 9', price: 15, qty: 2, image: 'https://cdn.dummyjson.com/product-images/2/thumbnail.jpg' },
];

export default function CartScreen() {
  // Hitung total harga dasar (Dolar)
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F1" />
      <Text style={styles.headerTitle}>Keranjang Belanja</Text>
      
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          // Konversi harga per baris data ke Rupiah
          const itemRupiah = (item.price * 15000).toLocaleString('id-ID');
          const totalItemRupiah = (item.price * item.qty * 15000).toLocaleString('id-ID');
          
          return (
            <View style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.itemPrice}>Rp {itemRupiah} x {item.qty}</Text>
              </View>
              <Text style={styles.itemTotal}>Rp {totalItemRupiah}</Text>
            </View>
          );
        }}
      />

      {/* Footer ringkasan belanja */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>Total Pembayaran:</Text>
          <Text style={styles.totalAmount}>Rp {(total * 15000).toLocaleString('id-ID')}</Text>
        </View>
        <CustomButton 
          title="Checkout Sekarang" 
          onPress={() => Alert.alert('Berhasil', 'Pesanan sedang diproses!')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F1',
    padding: 15,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#435C4E', // Hijau dingin
    marginTop: 50,
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.55)', // Efek kaca transparan lembut
    padding: 12,
    borderRadius: 20,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  itemImage: {
    width: 65,
    height: 65,
    borderRadius: 12,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3E35',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: '#5C7466',
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: '900',
    color: '#435C4E',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 25,
    marginTop: 10,
    shadowColor: '#435C4E',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 5,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    alignItems: 'center',
  },
  totalText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3E35',
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '900',
    color: '#435C4E',
  },
});