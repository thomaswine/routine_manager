export type WeatherNow = {
    tempC: number;
    condition: 'sunny' | 'cloudy' | 'rain' | 'snow' | 'storm' | 'fog' | 'unknown';
  };
  
  export type Drink = {
    id: string;
    name: string;
    description: string;
    image: any; // require('path') képekhez
    type: 'tea' | 'coffee';
    serve: 'hot' | 'iced';
  };