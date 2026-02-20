const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');
const cityNameEl = document.getElementById('cityName');
const temperatureEl = document.getElementById('temperature');
const windSpeedEl = document.getElementById('windSpeed');
const errorMessage = document.getElementById('errorMessage');

async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Geocoding failed');
        const data = await response.json();
        if (!data.results || data.results.length === 0) throw new Error('City not found');
        return {
            lat: data.results[0].latitude,
            long: data.results[0].longitude,
            name: data.results[0].name
        };
    } catch (error) {
        throw error;
    }
}

async function getWeather(lat, long) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=true`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Weather fetching failed');
        const data = await response.json();
        return data.current_weather;
    } catch (error) {
        throw error;
    }
}

async function handleSearch() {
    const city = cityInput.value.trim();
    if (!city) return;

    errorMessage.classList.add('hidden');
    weatherResult.classList.add('hidden');
    searchBtn.disabled = true;
    searchBtn.textContent = 'Searching...';

    try {
        const location = await getCoordinates(city);
        const weather = await getWeather(location.lat, location.long);
        cityNameEl.textContent = location.name;
        temperatureEl.textContent = weather.temperature;

        weatherResult.classList.remove('hidden');
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove('hidden');
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = 'Search';
    }
}

searchBtn.addEventListener('click', handleSearch);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
