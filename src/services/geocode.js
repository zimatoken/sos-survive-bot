const axios = require('axios');
const logger = require('../utils/logger');

const getAddressFromCoords = async (lat, lon) => {
  try {
    // Используем OpenStreetMap Nominatim (бесплатно, без ключа)
    const response = await axios.get(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
      { headers: { 'User-Agent': 'SOS-SURVIVE-Bot/1.0' } }
    );

    return response.data.display_name || 'Unknown location';
  } catch (err) {
    logger.error('Geocoding error', err.message);
    return null;
  }
};

module.exports = { getAddressFromCoords };
