import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const opis =
    'Moje ime je Tomaž Sušec, star sem 18 let in obiskujem Elektro in računalniško šolo v Velenju.';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.naslov}>O meni</Text>

      <View style={styles.kartica}>
        <Text style={styles.besedilo}>{opis}</Text>
      </View>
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
});