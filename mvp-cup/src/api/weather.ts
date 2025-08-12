import Constants from 'expo-constants';
import axios from 'axios';
import * as Location from 'expo-location';
import { WeatherNow } from '../types';

const API_KEY = (Constants.expoConfig?.extra as any)?.OPENWEATHER_API_KEY;

export async function getCurrentWeather(): Promise<WeatherNow> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') throw new Error('LOCATION_DENIED');

  const loc = await Location.getCurrentPositionAsync({});
  const { latitude, longitude } = loc.coords;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
  const { data } = await axios.get(url);

  const weatherId = data.weather?.[0]?.id as number | undefined;
  const tempC = data.main?.temp ?? 20;

  // OpenWeather időjáráskódok egyszerűsítése
  let condition: WeatherNow['condition'] = 'unknown';
  if (!weatherId) condition = 'unknown';
  else if (weatherId >= 200 && weatherId < 300) condition = 'storm';
  else if (weatherId >= 300 && weatherId < 600) condition = 'rain';
  else if (weatherId >= 600 && weatherId < 700) condition = 'snow';
  else if (weatherId === 800) condition = 'sunny';
  else if (weatherId > 800) condition = 'cloudy';

  return { tempC, condition };
}