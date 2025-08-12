import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Drink } from '../types';

export default function DrinkCard({ drink, onFavorite }: { drink: Drink; onFavorite?: (d: Drink) => void }) {
  return (
    <View style={{ gap: 12, backgroundColor: '#fff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8 }}>
      <Image source={drink.image} style={{ width: '100%', height: 180, borderRadius: 12 }} resizeMode="cover" />
      <View style={{ gap: 6 }}>
        <Text style={{ fontSize: 20, fontWeight: '700' }}>{drink.name}</Text>
        <Text style={{ color: '#444' }}>{drink.description}</Text>
        <Text style={{ color: '#888' }}>{drink.type === 'tea' ? 'Tea' : 'Kávé'} • {drink.serve === 'hot' ? 'Forrón' : 'Jegesen'}</Text>
      </View>
      {onFavorite && (
        <TouchableOpacity onPress={() => onFavorite(drink)} style={{ alignSelf: 'flex-start', backgroundColor: '#111', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 }}>
          <Text style={{ color: '#fff', fontWeight: '600' }}>Kedvencekhez</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}