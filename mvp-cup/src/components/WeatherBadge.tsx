import React from 'react';
import { View, Text } from 'react-native';
import { WeatherNow } from '../types';

export default function WeatherBadge({ w }: { w: WeatherNow }) {
  const icon = mapIcon(w.condition);
  return (
    <View style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#EFEFEF' }}>
      <Text style={{ fontWeight: '600' }}>{icon} {w.tempC.toFixed(0)}°C</Text>
    </View>
  );
}

function mapIcon(cond: WeatherNow['condition']) {
  switch (cond) {
    case 'sunny': return '☀️';
    case 'cloudy': return '⛅️';
    case 'rain': return '🌧️';
    case 'snow': return '❄️';
    case 'storm': return '⛈️';
    case 'fog': return '🌫️';
    default: return '🌡️';
  }
}