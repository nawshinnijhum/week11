// Configuration
const STEP_LENGTH = 0.762; // Average step length in meters
const WEATHER_API_KEY = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key

// State variables
let stepCount = 0;
let isTracking = false;
let lastAcceleration = 0;
let lastStepTime = 0;

// DOM elements
const stepCountElement = document.getElementById('stepCount');
const distanceElement = document.getElementById('distance');
const locationElement = document.getElementById('location');
const weatherElement = document.getElementById('weather');
const startButton = document.getElementById('startButton');
const permissionsDiv = document.getElementById('permissions');

// Initialize the app
document.addEventListener('DOMContentLoaded', initializeApp);

async function initializeApp() {
    startButton.addEventListener('click', startTracking);
    checkPermissions();
}

// Check and request necessary permissions
async function checkPermissions() {
    // Check for motion sensors
    if (typeof DeviceMotionEvent.requestPermission === 'function') {
        startButton.addEventListener('click', async () => {
            try {
                const motionPermission = await DeviceMotionEvent.requestPermission();
                if (motionPermission === 'granted') {
                    setupStepCounting();
                }
            } catch (error) {
                console.error('Motion permission denied:', error);
                alert('Motion sensors access is required for step counting.');
            }
        });
    } else {
        // For devices that don't require explicit permission
        setupStepCounting();
    }

    // Check location permission
    if ('geolocation' in navigator) {
        navigator.permissions.query({ name: 'geolocation' })
            .then(permissionStatus => {
                if (permissionStatus.state === 'granted') {
                    setupLocationAndWeather();
                }
            });
    }
}

// Set up step counting
function setupStepCounting() {
    window.addEventListener('devicemotion', (event) => {
        if (!isTracking) return;

        const acceleration = event.accelerationIncludingGravity;
        if (!acceleration) return;

        // Calculate total acceleration
        const totalAccel = Math.sqrt(
            Math.pow(acceleration.x, 2) +
            Math.pow(acceleration.y, 2) +
            Math.pow(acceleration.z, 2)
        );

        // Detect step using acceleration threshold
        const threshold = 12; // Adjust this value based on testing
        const minStepInterval = 250; // Minimum time between steps (ms)
        const currentTime = Date.now();

        if (totalAccel > threshold &&
            lastAcceleration < threshold &&
            currentTime - lastStepTime > minStepInterval) {
            
            stepCount++;
            lastStepTime = currentTime;
            updateDisplay();
        }

        lastAcceleration = totalAccel;
    });
}

// Update the display with current stats
function updateDisplay() {
    stepCountElement.textContent = stepCount;
    const distanceKm = (stepCount * STEP_LENGTH / 1000).toFixed(2);
    distanceElement.textContent = `${distanceKm} km`;
}

// Set up location tracking and weather updates
async function setupLocationAndWeather() {
    if ('geolocation' in navigator) {
        navigator.geolocation.watchPosition(
            async position => {
                const { latitude, longitude } = position.coords;
                locationElement.textContent = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
                await updateWeather(latitude, longitude);
            },
            error => {
                console.error('Location error:', error);
                locationElement.textContent = 'Location unavailable';
            },
            {
                enableHighAccuracy: true,
                maximumAge: 30000,
                timeout: 27000
            }
        );
    }
}

// Update weather information
async function updateWeather(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
        );
        const data = await response.json();
        
        if (data.main && data.weather) {
            const temp = Math.round(data.main.temp);
            const description = data.weather[0].description;
            weatherElement.textContent = `${temp}°C, ${description}`;
        }
    } catch (error) {
        console.error('Weather API error:', error);
        weatherElement.textContent = 'Weather unavailable';
    }
}

// Start tracking steps and location
function startTracking() {
    isTracking = true;
    permissionsDiv.style.display = 'none';
    setupLocationAndWeather();
}