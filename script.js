
        const API_KEY = '6e455e289382463e97c134407250108';
        const API_URL = 'https://api.weatherapi.com/v1/current.json';

        // DOM Elements
        const form = document.getElementById('weatherForm');
        const locationInput = document.getElementById('locationInput');
        const searchBtn = document.getElementById('searchBtn');
        const errorMessage = document.getElementById('errorMessage');
        const weatherResults = document.getElementById('weatherResults');

        // Weather data elements
        const weatherIcon = document.getElementById('weatherIcon');
        const locationName = document.getElementById('locationName');
        const locationDetails = document.getElementById('locationDetails');
        const localTime = document.getElementById('localTime');
        const tempCelsius = document.getElementById('tempCelsius');
        const tempFahrenheit = document.getElementById('tempFahrenheit');
        const conditionText = document.getElementById('conditionText');
        const feelsLike = document.getElementById('feelsLike');
        const windInfo = document.getElementById('windInfo');
        const humidity = document.getElementById('humidity');
        const pressure = document.getElementById('pressure');
        const visibility = document.getElementById('visibility');
        const cloudCover = document.getElementById('cloudCover');
        const uvIndex = document.getElementById('uvIndex');

        // Air quality elements
        const airQualityCard = document.getElementById('airQualityCard');
        const aqiBadge = document.getElementById('aqiBadge');
        const aqiIndex = document.getElementById('aqiIndex');
        const co = document.getElementById('co');
        const no2 = document.getElementById('no2');
        const o3 = document.getElementById('o3');
        const so2 = document.getElementById('so2');
        const pm25 = document.getElementById('pm25');
        const pm10 = document.getElementById('pm10');

        // Event listeners
        form.addEventListener('submit', handleFormSubmit);

        async function handleFormSubmit(e) {
            e.preventDefault();
            
            const location = locationInput.value.trim();
            if (!location) {
                showError('Please enter a location');
                return;
            }

            await fetchWeather(location);
        }

        async function fetchWeather(location) {
            setLoading(true);
            hideError();
            
            try {
                const url = `${API_URL}?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;
                const response = await fetch(url);
                
                if (!response.ok) {
                    throw new Error('Weather data not found');
                }
                
                const data = await response.json();
                displayWeatherData(data);
                
            } catch (error) {
                showError(error.message || 'Failed to fetch weather data');
                hideWeatherResults();
            } finally {
                setLoading(false);
            }
        }

        function displayWeatherData(data) {
            const { location, current, air_quality } = data;
            
            // Location info
            locationName.textContent = location.name;
            locationDetails.textContent = `${location.region}, ${location.country}`;
            localTime.textContent = new Date(location.localtime).toLocaleString();
            
            // Temperature
            tempCelsius.textContent = `${current.temp_c}°C`;
            tempFahrenheit.textContent = `(${current.temp_f}°F)`;
            
            // Condition
            conditionText.textContent = current.condition.text;
            feelsLike.textContent = `Feels like ${current.feelslike_c}°C (${current.feelslike_f}°F)`;
            
            // Weather icon
            weatherIcon.textContent = getWeatherEmoji(current.condition.text);
            
            // Details
            windInfo.textContent = `${current.wind_kph} km/h ${current.wind_dir}`;
            humidity.textContent = `${current.humidity}%`;
            pressure.textContent = `${current.pressure_mb} mb`;
            visibility.textContent = `${current.vis_km} km`;
            cloudCover.textContent = `${current.cloud}%`;
            uvIndex.textContent = current.uv;
            
            // Air quality
            if (air_quality) {
                displayAirQuality(air_quality);
                airQualityCard.classList.remove('hidden');
            } else {
                airQualityCard.classList.add('hidden');
            }
            
            showWeatherResults();
        }

        function displayAirQuality(airQuality) {
            const epaIndex = airQuality['us-epa-index'];
            
            // AQI Badge
            const { label, className } = getAQIInfo(epaIndex);
            aqiBadge.textContent = label;
            aqiBadge.className = `aqi-badge ${className}`;
            aqiIndex.textContent = `US EPA Index: ${epaIndex}`;
            
            // AQI Details
            co.textContent = `${airQuality.co.toFixed(2)} μg/m³`;
            no2.textContent = `${airQuality.no2.toFixed(2)} μg/m³`;
            o3.textContent = `${airQuality.o3.toFixed(2)} μg/m³`;
            so2.textContent = `${airQuality.so2.toFixed(2)} μg/m³`;
            pm25.textContent = `${airQuality.pm2_5.toFixed(2)} μg/m³`;
            pm10.textContent = `${airQuality.pm10.toFixed(2)} μg/m³`;
        }

        function getWeatherEmoji(condition) {
            const lowerCondition = condition.toLowerCase();
            if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
                return '🌧️';
            } else if (lowerCondition.includes('snow')) {
                return '❄️';
            } else if (lowerCondition.includes('sun') || lowerCondition.includes('clear')) {
                return '☀️';
            } else if (lowerCondition.includes('cloud')) {
                return '☁️';
            } else if (lowerCondition.includes('storm') || lowerCondition.includes('thunder')) {
                return '⛈️';
            } else {
                return '🌤️';
            }
        }

        function getAQIInfo(index) {
            if (index <= 50) {
                return { label: 'Good', className: 'aqi-good' };
            } else if (index <= 100) {
                return { label: 'Moderate', className: 'aqi-moderate' };
            } else if (index <= 150) {
                return { label: 'Unhealthy for Sensitive Groups', className: 'aqi-unhealthy-sensitive' };
            } else {
                return { label: 'Unhealthy', className: 'aqi-unhealthy' };
            }
        }

        function setLoading(loading) {
            searchBtn.disabled = loading;
            searchBtn.textContent = loading ? 'Loading...' : 'Search';
        }

        function showError(message) {
            errorMessage.textContent = message;
            errorMessage.classList.remove('hidden');
        }

        function hideError() {
            errorMessage.classList.add('hidden');
        }

        function showWeatherResults() {
            weatherResults.classList.remove('hidden');
        }

        function hideWeatherResults() {
            weatherResults.classList.add('hidden');
        }

        // Initialize with default location
        window.addEventListener('load', () => {
            locationInput.value = 'London';

        });
