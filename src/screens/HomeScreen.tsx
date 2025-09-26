import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../components/Icon';
import { useNavigation } from '@react-navigation/native';

const heroImage = 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop';
const card1 = 'https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?q=80&w=800&auto=format&fit=crop';
const card2 = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop';
const explore1 = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop';
const explore2 = 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=800&auto=format&fit=crop';
const explore3 = 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Image style={styles.hero} source={{ uri: heroImage }} />

      <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('Trips' as never)}>
        <LinearGradient colors={["#6B8E92", "#4E6D71"]} style={styles.startBtnBg}>
          <Text style={styles.startBtnText}>Start Trip</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Iteneries</Text>
        <Icon name="arrow-right" size={22} color="#000" />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
        <View style={styles.itineraryCard}>
          <ImageBackground source={{ uri: card1 }} style={styles.itineraryImage} imageStyle={{ borderRadius: 12 }}>
            <View style={styles.ratingChip}>
              <Icon name="star" size={14} color="#F59E0B" />
              <Text style={styles.ratingText}>4.8</Text>
            </View>
          </ImageBackground>
          <Text style={styles.itineraryTitle}>Raja Ampat Islands</Text>
          <View style={styles.row}>
            <Icon name="map-marker" size={14} color="#EF4444" />
            <Text style={styles.metaText}>Raja Ampat, Papua Barat</Text>
          </View>
        </View>

        <View style={styles.itineraryCard}>
          <ImageBackground source={{ uri: card2 }} style={styles.itineraryImage} imageStyle={{ borderRadius: 12 }} />
          <Text style={styles.itineraryTitle}>Ijen Crater</Text>
          <View style={styles.row}>
            <Icon name="map-marker" size={14} color="#EF4444" />
            <Text style={styles.metaText}>Banyuwangi, Java</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Explore</Text>
        <Icon name="arrow-right" size={22} color="#000" />
      </View>

      <View style={styles.exploreGrid}>
        <Image style={[styles.exploreImg, { height: 90 }]} source={{ uri: explore1 }} />
        <Image style={[styles.exploreImg, { height: 190 }]} source={{ uri: explore2 }} />
        <Image style={[styles.exploreImg, { height: 90 }]} source={{ uri: explore3 }} />
      </View>

      <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Map</Text>
      <MapView
        style={styles.map}
        initialRegion={{ latitude: 22.7196, longitude: 75.8577, latitudeDelta: 2, longitudeDelta: 2 }}
      >
        <Marker coordinate={{ latitude: 22.7196, longitude: 75.8577 }} />
      </MapView>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 28 },
  hero: { width: '100%', height: 160, borderRadius: 12, marginBottom: 12 },
  startBtn: { width: '100%', marginBottom: 18 },
  startBtnBg: { borderRadius: 10, alignItems: 'center', paddingVertical: 14 },
  startBtnText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '800' },
  horizontalList: { gap: 14 },
  itineraryCard: { width: 220 },
  itineraryImage: { width: 220, height: 120, marginBottom: 8 },
  ratingChip: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end', backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4, margin: 8 },
  ratingText: { marginLeft: 4, fontWeight: '700', color: '#111' },
  itineraryTitle: { fontWeight: '800', marginBottom: 2 },
  row: { flexDirection: 'row', alignItems: 'center' },
  metaText: { color: '#6B7280', marginLeft: 6 },
  exploreGrid: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  exploreImg: { flex: 1, borderRadius: 12 },
  map: { height: 180, width: '100%', borderRadius: 12, overflow: 'hidden' },
});


