import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Alert, StatusBar } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function DetailScreen({ route }: any) {
  // Menangkap data produk dari halaman Home
  const { productData } = route.params;

  // Konversi harga Dolar ke Rupiah (Simulasi $1 = Rp15.000)
  const rupiahPrice = (productData.price * 15000).toLocaleString('id-ID');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F1" />
      
      <Image source={{ uri: productData.thumbnail }} style={styles.image} />
      
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{productData.title}</Text>
        <Text style={styles.price}>Rp {rupiahPrice}</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
        <Text style={styles.description}>{productData.description}</Text>
        
        {/* Kolom Informasi Tambahan dengan gaya Glassmorphic ringan */}
        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Kategori</Text>
            <Text style={styles.infoValue}>{productData.category}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Stok Tersedia</Text>
            <Text style={styles.infoValue}>{productData.stock} pcs</Text>
          </View>
        </View>

        <CustomButton 
          title="Tambah ke Keranjang" 
          onPress={() => Alert.alert('Sukses', 'Barang berhasil ditambahkan ke keranjang!')} 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F1', // Background Putih Tulang / Off-White
  },
  image: {
    width: '100%',
    height: 320,
    resizeMode: 'cover',
  },
  detailsContainer: {
    padding: 20,
    backgroundColor: '#F3F4F1',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2D3E35',
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: '900',
    color: '#435C4E', // Hijau Dingin (Cool Green)
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(67, 92, 78, 0.15)',
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
    color: '#2D3E35',
  },
  description: {
    fontSize: 14,
    color: '#5C7466',
    lineHeight: 22,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  infoBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.6)', // Semi transparan kaca
    padding: 15,
    borderRadius: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  infoLabel: {
    fontSize: 12,
    color: '#7A8B80',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2D3E35',
    textTransform: 'capitalize',
  },
});