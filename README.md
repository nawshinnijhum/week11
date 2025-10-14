# Mobile Pedometer Web App

A mobile-first web application that functions as a pedometer, displaying step count, estimated distance, current location, and weather information.

## Features

- Step counting using device motion sensors
- Distance calculation based on step count
- Real-time location tracking
- Current weather information
- Responsive mobile-first design
- Permission handling for sensors and location

## Technical Details

The app uses the following Web APIs:
- DeviceMotion API for step counting
- Geolocation API for location tracking
- Fetch API for weather data

## Setup

1. Clone this repository
2. Replace `YOUR_API_KEY` in `app.js` with your OpenWeatherMap API key
3. Host the files on a web server (required for HTTPS, which is needed for sensor APIs)

## Usage

1. Open the app on a mobile device
2. Grant permissions for motion sensors and location
3. Click "Start Tracking" to begin counting steps
4. The app will display:
   - Current step count
   - Estimated distance traveled
   - Your current location coordinates
   - Local weather information

## Notes

- The app requires HTTPS for accessing device sensors
- Best experienced on mobile devices with motion sensors
- Accuracy may vary depending on device sensors and movement patterns

## Deployment

The app is deployed via GitHub Pages and can be accessed at: [YOUR_GITHUB_PAGES_URL]