import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  const opis =
    'Obiskujem program tehnik računalništva. V prostem času treniram kickbox, igram nogomet in igram videoigre.';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.naslov}>Več o meni</Text>

      <View style={styles.kartica}>
        <Text style={styles.besedilo}>{opis}</Text>
      </View>

      <Image
        source={require('../../assets/images/soccer-ball-goal.webp')}
        style={styles.slika}
        resizeMode="cover"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f4f6f9',
    padding: 20,
    paddingTop: 70,
  },
  naslov: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 14,
  },
  kartica: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  besedilo: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  slika: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginTop: 20,
  },
});