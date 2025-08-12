import React, { useCallback, useState } from 'react';
import { SafeAreaView, View, Text, RefreshControl, ScrollView, Alert } from 'react-native';
import { useWeather } from './src/hooks/useWeather';
import { recommendDrink } from './src/logic/recommendation';
import WeatherBadge from './src/components/WeatherBadge';
import DrinkCard from './src/components/DrinkCard';
import { addFavorite } from './src/storage/favorites';

export default function App() {
  const { weather, loading, error, refresh } = useWeather();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }, [refresh]);

  const onFav = useCallback(async (d: any) => {
    await addFavorite(d);
    Alert.alert('Elmentve', 'Az ajánlást hozzáadtuk a kedvencekhez.');
  }, []);

  const drink = weather ? recommendDrink(weather) : null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F7F7F7' }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }} refreshControl={<RefreshControl refreshing={refreshing || loading} onRefresh={onRefresh} />}>
        <Text style={{ fontSize: 28, fontWeight: '800' }}>A napod a csészédben ☕️</Text>

        {error && (
          <View style={{ backgroundColor: '#FFE8E8', padding: 12, borderRadius: 12 }}>
            <Text>Hoppá: {error === 'LOCATION_DENIED' ? 'Helyhozzáférés nélkül nem tudjuk lekérni az időjárást.' : 'Valami hiba történt.'}</Text>
            <Text style={{ color: '#666', marginTop: 4 }}>Húzd le az oldal tetejét frissítéshez.</Text>
          </View>
        )}

        {weather && (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, color: '#555' }}>Aktuális időjárás</Text>
            <WeatherBadge w={weather} />
          </View>
        )}

        {drink ? (
          <DrinkCard drink={drink} onFavorite={onFav} />
        ) : (
          <View style={{ padding: 24, backgroundColor: '#fff', borderRadius: 16 }}>
            <Text style={{ color: '#666' }}>{loading ? 'Betöltés…' : 'Adj helyhozzáférést, majd frissíts!'}</Text>
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
