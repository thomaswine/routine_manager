import { Drink, WeatherNow } from '../types';

// Képek importja – cseréld saját assetekre
const IMAGES = {
  hotTea: require('../../assets/drinks/hot-tea.png'),
  icedTea: require('../../assets/drinks/iced-tea.png'),
  espresso: require('../../assets/drinks/espresso.png'),
  latte: require('../../assets/drinks/latte.png'),
  icedCoffee: require('../../assets/drinks/iced-coffee.png'),
};

export function recommendDrink(w: WeatherNow): Drink {
  const t = w.tempC;
  const c = w.condition;

  // Egyszerű szabályok v0: 12–16 kombinációból néhány
  if (c === 'rain' || c === 'storm') {
    if (t < 10) return mkTea('Fűszeres chai', 'Melegítsd át magad egy illatos chai-jal.', 'hot');
    return mkCoffee('Latte', 'Krémes latte egy borongós napra.', 'hot');
  }

  if (c === 'snow') {
    if (t < 0) return mkCoffee('Dupla espresso', 'Rajt után egy dupla löket.', 'hot');
    return mkTea('Gyömbér tea', 'Kíméletes, ám felpezsdítő meleg ital.', 'hot');
  }

  if (c === 'sunny') {
    if (t >= 28) return mkCoffee('Jeges kávé', 'Hűsítő élmény napsütésben.', 'iced');
    if (t >= 22) return mkTea('Jeges tea', 'Könnyű, frissítő jeges tea.', 'iced');
    return mkCoffee('Cortado', 'Kiegyensúlyozott kezdet egy napra.', 'hot');
  }

  // felhős / köd / ismeretlen
  if (t <= 5) return mkTea('Fekete tea tejjel', 'Klasszikus, melengető páros.', 'hot');
  if (t >= 25) return mkTea('Citromos jeges tea', 'Savanykás frissesség a délutánhoz.', 'iced');
  return mkCoffee('Americano', 'Tiszta, egyszerű, hatékony.', 'hot');
}

function mkTea(name: string, description: string, serve: 'hot'|'iced'): Drink {
  return {
    id: `tea-${name}-${serve}`,
    name,
    description,
    image: serve === 'hot' ? IMAGES.hotTea : IMAGES.icedTea,
    type: 'tea',
    serve
  };
}

function mkCoffee(name: string, description: string, serve: 'hot'|'iced'): Drink {
  return {
    id: `coffee-${name}-${serve}`,
    name,
    description,
    image: serve === 'hot' ? IMAGES.latte : IMAGES.icedCoffee,
    type: 'coffee',
    serve
  };
}