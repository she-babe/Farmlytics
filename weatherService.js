const axios = require('axios');
require('dotenv').config();

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

async function getWeatherByLocation(district, country) {
  try {
    const query = `${district},${country}`;
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: query,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Weather API error:', error.message);
    return generateMockWeather(district);
  }
}

async function getForecastByLocation(district, country) {
  try {
    const query = `${district},${country}`;
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: query,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
        cnt: 40,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Forecast API error:', error.message);
    return generateMockForecast(district);
  }
}

function generateMockWeather(location) {
  return {
    name: location || 'Your Location',
    main: {
      temp: 24 + Math.random() * 8,
      feels_like: 25 + Math.random() * 6,
      humidity: 55 + Math.round(Math.random() * 30),
      pressure: 1010 + Math.round(Math.random() * 15),
      temp_min: 18 + Math.random() * 4,
      temp_max: 28 + Math.random() * 6,
    },
    weather: [{ main: 'Clouds', description: 'partly cloudy', icon: '02d' }],
    wind: { speed: 2 + Math.random() * 5 },
    clouds: { all: Math.round(Math.random() * 80) },
    dt: Math.floor(Date.now() / 1000),
    sys: { sunrise: Math.floor(Date.now() / 1000) - 21600, sunset: Math.floor(Date.now() / 1000) + 21600 },
  };
}

function generateMockForecast(location) {
  const list = [];
  const now = Date.now();
  for (let i = 0; i < 40; i++) {
    const timeOffset = i * 3 * 3600 * 1000;
    const hour = new Date(now + timeOffset).getHours();
    const isDay = hour > 6 && hour < 18;
    list.push({
      dt: Math.floor((now + timeOffset) / 1000),
      main: {
        temp: (isDay ? 26 : 18) + Math.random() * 6,
        humidity: 50 + Math.round(Math.random() * 35),
        pressure: 1010 + Math.round(Math.random() * 10),
        temp_min: 16 + Math.random() * 4,
        temp_max: 30 + Math.random() * 5,
      },
      weather: [{ main: Math.random() > 0.6 ? 'Rain' : 'Clouds', description: Math.random() > 0.6 ? 'light rain' : 'scattered clouds', icon: Math.random() > 0.6 ? '10d' : '03d' }],
      wind: { speed: 2 + Math.random() * 6 },
      pop: Math.random() * 0.8,
      dt_txt: new Date(now + timeOffset).toISOString().replace('T', ' ').slice(0, 19),
    });
  }
  return {
    city: { name: location || 'Your Location' },
    list,
  };
}

function getWeatherAdvice(weather, crop) {
  const advice = [];
  if (!weather || !weather.main) return ['Unable to fetch weather data. Check your weather settings.'];

  const temp = weather.main.temp;
  const humidity = weather.main.humidity;
  const windSpeed = weather.wind?.speed || 0;
  const weatherDesc = weather.weather?.[0]?.description || '';

  if (temp > 35) {
    advice.push(`🌡️ High temperature alert (${Math.round(temp)}°C)! Increase watering frequency for ${crop}. Water early morning or late evening.`);
  } else if (temp > 28) {
    advice.push(`☀️ Warm weather (${Math.round(temp)}°C). Ensure ${crop} has adequate water. Monitor for heat stress signs.`);
  } else if (temp < 10) {
    advice.push(`❄️ Cold weather alert (${Math.round(temp)}°C)! Protect ${crop} with mulch or row covers.`);
  } else {
    advice.push(`✅ Temperature (${Math.round(temp)}°C) is favorable for ${crop} growth.`);
  }

  if (humidity > 80) {
    advice.push(`💧 High humidity (${humidity}%). Watch for fungal diseases. Ensure good air circulation around ${crop} plants.`);
  } else if (humidity < 30) {
    advice.push(`🏜️ Low humidity (${humidity}%). Increase irrigation and consider mulching to retain soil moisture.`);
  } else {
    advice.push(`💨 Humidity levels (${humidity}%) are normal for ${crop}.`);
  }

  if (weatherDesc.includes('rain')) {
    advice.push(`🌧️ Rain expected. Delay any planned irrigation. Ensure drainage channels are clear to prevent waterlogging.`);
  }

  if (windSpeed > 10) {
    advice.push(`💨 Strong winds (${Math.round(windSpeed)} m/s). Secure any crop supports and consider windbreaks.`);
  }

  const droughtRisk = humidity < 40 && temp > 30 ? 'High' : humidity < 50 && temp > 25 ? 'Medium' : 'Low';
  advice.push(`📊 Current drought risk level: ${droughtRisk}. ${droughtRisk === 'High' ? 'Take immediate action to conserve water.' : droughtRisk === 'Medium' ? 'Monitor soil moisture closely.' : 'Conditions are stable.'}`);

  return advice;
}

module.exports = {
  getWeatherByLocation,
  getForecastByLocation,
  getWeatherAdvice,
};
