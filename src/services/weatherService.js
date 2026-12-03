import axios from 'axios';
import { defer, map } from 'rxjs';

const BASE_URL =
  'https://api.openweathermap.org/data/2.5/weather';

export function getWeather$(city, units = 'metric') {
  return defer(() =>
    axios.get(BASE_URL, {
      params: {
        q: city,
        appid: import.meta.env.VITE_WEATHER_API_KEY,
        units: units,
      },
    })
  ).pipe(map((response) => response.data));
}