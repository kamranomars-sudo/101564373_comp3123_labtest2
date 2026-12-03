import { MapPin, Thermometer } from 'lucide-react';

export default function CurrentWeather({ weather, units }) {
  const symbol = units === 'metric' ? '°C' : '°F';
  const condition = weather.weather[0];

  const localDate = new Date(
    (weather.dt + weather.timezone) * 1000
  ).toLocaleDateString('en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <section className="current-weather">
      <div className="location">
        <MapPin size={22} />
        <h2>{weather.name}, {weather.sys.country}</h2>
      </div>

      <p className="weather-date">{localDate}</p>

      <div className="temperature-display">
        <img
          src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
          alt={condition.description}
        />

        <h1>{Math.round(weather.main.temp)}{symbol}</h1>
      </div>

      <h3 className="weather-condition">
        {condition.description}
      </h3>

      <div className="feels-like">
        <Thermometer size={18} />
        Feels like {Math.round(weather.main.feels_like)}{symbol}
      </div>

      <div className="temperature-range">
        <span>
          High: {Math.round(weather.main.temp_max)}{symbol}
        </span>

        <span>
          Low: {Math.round(weather.main.temp_min)}{symbol}
        </span>
      </div>
    </section>
  );
}