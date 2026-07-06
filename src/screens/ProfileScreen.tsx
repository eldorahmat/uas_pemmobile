import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }: any) {
  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F1" />
      
      {/* Ornamen Estetik di Background */}
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      <Text style={styles.headerTitle}>Profil Saya</Text>

      {/* Glass Card Utama Profil */}
      <View style={styles.cardWrapper}>
        <BlurView intensity={80} tint="light" style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person-outline" size={44} color="#435C4E" />
            </View>
            {/* Lencana Terverifikasi (Sleek Badge) */}
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
            </View>
          </View>

          <Text style={styles.name}>Putri</Text>
          <Text style={styles.major}>S1 Sistem Informasi • 2023</Text>
          
          {/* Tag Status Gen Z Style */}
          <View style={styles.statusTag}>
            <Text style={styles.statusText}>🔥 Active Seller</Text>
          </View>
        </BlurView>
      </View>

      {/* Bagian Statistik (Gaya Bento Grid Kaca Minimalis) */}
      <View style={styles.statsRow}>
        <View style={styles.statsBoxWrapper}>
          <BlurView intensity={60} tint="light" style={styles.statsBox}>
            <Text style={styles.statsNumber}>4.9</Text>
            <Text style={styles.statsLabel}>Rating Toko</Text>
          </BlurView>
        </View>
        
        <View style={styles.statsBoxWrapper}>
          <BlurView intensity={60} tint="light" style={styles.statsBox}>
            <Text style={styles.statsNumber}>18</Text>
            <Text style={styles.statsLabel}>Item Terjual</Text>
          </BlurView>
        </View>

        <View style={styles.statsBoxWrapper}>
          <BlurView intensity={60} tint="light" style={styles.statsBox}>
            <Text style={styles.statsNumber}>Rp 45k</Text>
            <Text style={styles.statsLabel}>Koin Kampus</Text>
          </BlurView>
        </View>
      </View>

      {/* Menu List dengan Desain Tajam & Clean */}
      <View style={styles.menuGroup}>
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuLeft}>
            <Ionicons name="create-outline" size={22} color="#435C4E" style={styles.menuIcon} />
            <Text style={styles.menuText}>Edit Profil</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#7A8B80" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuLeft}>
            <Ionicons name="receipt-outline" size={22} color="#435C4E" style={styles.menuIcon} />
            <Text style={styles.menuText}>Riwayat Transaksi</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#7A8B80" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuLeft}>
            <Ionicons name="shield-checkmark-outline" size={22} color="#435C4E" style={styles.menuIcon} />
            <Text style={styles.menuText}>Keamanan Akun</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#7A8B80" />
        </TouchableOpacity>
      </View>

      {/* Tombol Logout Minimalis Modis */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#D9534F" style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Keluar dari Aplikasi</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F1',
    paddingHorizontal: 20,
  },
  circleTopRight: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#95B09E',
    opacity: 0.2,
  },
  circleBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#435C4E',
    opacity: 0.1,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#435C4E',
    marginTop: 50,
    marginBottom: 20,
  },
  cardWrapper: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#435C4E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 20,
  },
  profileCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#E8EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: '#435C4E',
    borderRadius: 12,
    padding: 2,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2D3E35',
    marginBottom: 4,
  },
  major: {
    fontSize: 13,
    color: '#7A8B80',
    fontWeight: '500',
    marginBottom: 12,
  },
  statusTag: {
    backgroundColor: 'rgba(67, 92, 78, 0.1)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(67, 92, 78, 0.15)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#435C4E',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statsBoxWrapper: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#435C4E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  statsBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 85,
  },
  statsNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: '#435C4E',
    marginBottom: 2,
  },
  statsLabel: {
    fontSize: 11,
    color: '#7A8B80',
    fontWeight: '600',
  },
  menuGroup: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    paddingVertical: 5,
    marginBottom: 30,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 15,
  },
  menuText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D3E35',
  },
  buttonContainer: {
    marginBottom: 40,
  },
  logoutButton: {
    flexDirection: 'row',
    height: 55,
    backgroundColor: 'rgba(217, 83, 79, 0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(217, 83, 79, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },
  logoutText: {
    color: '#D9534F',
    fontSize: 15,
    fontWeight: '700',
  },
});