const axios = require('axios');
const logger = require('../utils/logger');

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

const getWeatherByCoords = async (lat, lon) => {
  if (!WEATHER_API_KEY) {
    logger.warn('WEATHER_API_KEY not set');
    return null;
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric&lang=ru`,
      { timeout: 5000 }
    );

    const data = response.data;
    return {
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      city: data.name || 'Unknown'
    };
  } catch (err) {
    logger.error('Weather API error', err.message);
    return null;
  }
};

module.exports = { getWeatherByCoords };
