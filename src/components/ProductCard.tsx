import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';

interface ProductCardProps {
  title: string;
  price: number;
  thumbnail: string;
  onPress: () => void;
}

export default function ProductCard({ title, price, thumbnail, onPress }: ProductCardProps) {
  // Mengonversi nilai dolar dari API ke Rupiah dan memformat ribuan (titik)
  const rupiahPrice = (price * 15000).toLocaleString('id-ID');

  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress} activeOpacity={0.9}>
      {/* Membungkus isi kartu dengan BlurView agar efek kaca tembus pandang terlihat nyata */}
      <BlurView intensity={75} tint="light" style={styles.blurCard}>
        <Image source={{ uri: thumbnail }} style={styles.image} />
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          <Text style={styles.price}>Rp {rupiahPrice}</Text>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    margin: 8,
    borderRadius: 20,
    overflow: 'hidden', // Memastikan efek blur terpotong rapi sesuai kelengkungan border
    // Efek bayangan agar kartu tetap terlihat tegas di atas background
    shadowColor: '#435C4E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  blurCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.45)', // Ketebalan putih transparan dinaikkan sedikit
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.7)', // Border putih semi-transparan dipertegas sebagai refleksi kaca
    borderRadius: 20,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D3E35',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: '#435C4E',
    fontWeight: '900',
  },
});