import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

export default function CitySearch({ onSearch, loading }) {
  const [city, setCity] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  }

  return (
    <form className="city-search" onSubmit={handleSubmit}>
      <div className="search-input">
        <MapPin size={20} />

        <input
          type="text"
          placeholder="Enter a city name..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          aria-label="City name"
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        <Search size={18} />
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}