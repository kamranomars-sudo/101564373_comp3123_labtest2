import { useState, useEffect } from 'react';
import { CloudSun, AlertCircle, LoaderCircle } from 'lucide-react';

import CitySearch from './components/CitySearch';
import CurrentWeather from './components/CurrentWeather';
import WeatherMetrics from './components/WeatherMetrics';
import UnitSelector from './components/UnitSelector';
import { getWeather$ } from './services/weatherService';

import './App.css';

export default function App() {
  const [city, setCity] = useState('Vancouver');
  const [units, setUnits] = useState('metric');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recentCities, setRecentCities] = useState([]);

  useEffect(() => {
    const subscription = getWeather$(city, units).subscribe({
      next: (data) => {
        setWeather(data);
        setError('');
        setLoading(false);

        setRecentCities((previous) =>
          [data.name, ...previous.filter(
            (name) => name !== data.name
          )].slice(0, 5)
        );
      },

      error: (err) => {
        setWeather(null);
        setLoading(false);

        if (err.response?.status === 404) {
          setError('City not found. Please try another city.');
        } else if (err.response?.status === 401) {
          setError('API key is invalid or not activated yet.');
        } else {
          setError('Unable to retrieve weather data. Please try again.');
        }
      },
    });

    return () => subscription.unsubscribe();
  }, [city, units]);

  function handleSearch(newCity) {
    if (newCity.toLowerCase() === city.toLowerCase()) return;

    setLoading(true);
    setError('');
    setCity(newCity);
  }

  function handleUnitChange(newUnits) {
    if (newUnits === units) return;

    setLoading(true);
    setError('');
    setUnits(newUnits);
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="brand">
          <CloudSun size={40} />

          <div>
            <h1>SkyCast</h1>
            <p>Your personal weather dashboard</p>
          </div>
        </div>

        <UnitSelector
          units={units}
          onChange={handleUnitChange}
        />
      </header>

      <CitySearch
        onSearch={handleSearch}
        loading={loading}
      />

      {recentCities.length > 0 && (
        <div className="recent-searches">
          <span>Recent cities:</span>

          {recentCities.map((name) => (
            <button
              key={name}
              onClick={() => handleSearch(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="status-message">
          <LoaderCircle className="spinner" size={32} />
          <p>Retrieving weather information...</p>
        </div>
      )}

      {error && !loading && (
        <div className="error-message" role="alert">
          <AlertCircle size={24} />
          <p>{error}</p>
        </div>
      )}

      {weather && !loading && !error && (
        <main className="weather-dashboard">
          <CurrentWeather
            weather={weather}
            units={units}
          />

          <WeatherMetrics
            weather={weather}
            units={units}
          />
        </main>
      )}

      <footer className="app-footer">
        <p>Weather data provided by OpenWeatherMap</p>
        <p>Kamran Omar | 101564373 | COMP3123 Lab Test 2</p>
      </footer>
    </div>
  );
}