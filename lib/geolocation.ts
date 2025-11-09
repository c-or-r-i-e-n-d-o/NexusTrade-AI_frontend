
// List of countries to block access from.
// Includes EU countries, USA, and other specified regions.
export const BLOCKED_COUNTRY_CODES = [
    // North America
    'US', 'CA',
    // South America
    'BR',
    // Asia
    'IL',
    // European Union (EU) Countries
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
    // Other European countries with strong data privacy laws
    'GB', 'CH', 'NO', 'IS', 'LI'
];

interface GeolocationResponse {
    country_code: string;
}

/**
 * Fetches the user's country code from an IP geolocation API.
 * @returns {Promise<string>} The two-letter country code (e.g., 'US', 'DE').
 * @throws {Error} If the API call fails or returns an unexpected format.
 */
export const checkUserLocation = async (): Promise<string> => {
    const response = await fetch('https://ipapi.co/json/');
    if (!response.ok) {
        throw new Error(`Geolocation API failed with status: ${response.status}`);
    }
    const data: GeolocationResponse = await response.json();
    if (typeof data.country_code !== 'string') {
        throw new Error('Invalid geolocation API response format.');
    }
    return data.country_code;
};
