import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  Cloud,
  Sunrise,
  Sunset,
  Compass,
} from 'lucide-react';

function MetricCard({ icon, label, value }) {
  return (
    <div className="metric-card">
      <div className="metric-icon">{icon}</div>
      <p className="metric-label">{label}</p>
      <h3>{value}</h3>
    </div>
  );
}

export default function WeatherMetrics({ weather, units }) {
  const windUnit = units === 'metric' ? 'm/s' : 'mph';

  function formatTime(timestamp) {
    return new Date(
      (timestamp + weather.timezone) * 1000
    ).toLocaleTimeString('en-CA', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC',
    });
  }

  function windDirection(degrees) {
    const directions = [
      'N', 'NE', 'E', 'SE',
      'S', 'SW', 'W', 'NW',
    ];

    return directions[Math.round(degrees / 45) % 8];
  }

  return (
    <section className="weather-metrics">
      <h2>Weather Highlights</h2>

      <div className="metrics-grid">
        <MetricCard
          icon={<Droplets />}
          label="Humidity"
          value={`${weather.main.humidity}%`}
        />

        <MetricCard
          icon={<Wind />}
          label="Wind Speed"
          value={`${weather.wind.speed} ${windUnit}`}
        />

        <MetricCard
          icon={<Gauge />}
          label="Air Pressure"
          value={`${weather.main.pressure} hPa`}
        />

        <MetricCard
          icon={<Eye />}
          label="Visibility"
          value={`${(weather.visibility / 1000).toFixed(1)} km`}
        />

        <MetricCard
          icon={<Cloud />}
          label="Cloud Coverage"
          value={`${weather.clouds.all}%`}
        />

        <MetricCard
          icon={<Compass />}
          label="Wind Direction"
          value={windDirection(weather.wind.deg)}
        />

        <MetricCard
          icon={<Sunrise />}
          label="Sunrise"
          value={formatTime(weather.sys.sunrise)}
        />

        <MetricCard
          icon={<Sunset />}
          label="Sunset"
          value={formatTime(weather.sys.sunset)}
        />
      </div>
    </section>
  );
}