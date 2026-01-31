# Weather Dashboard Web Application

A simple, clean, and responsive weather dashboard that displays real-time weather information for any city using OpenWeatherMap API and Google Maps API.

## Features

✅ Real-time weather data (temperature, humidity, wind speed, pressure)
✅ Weather icons and descriptions
✅ Google Maps integration showing city location
✅ Recent searches saved in local storage
✅ Responsive design for mobile and desktop
✅ Clean and modern UI
✅ Error handling for invalid cities
✅ Loading animations

## Project Structure

```
weather-dashboard/
├── index.html      # Main HTML file
├── style.css       # Styling and animations
├── script.js       # JavaScript logic and API calls
└── README.md       # This file
```

## Setup Instructions

### 1. Get OpenWeatherMap API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/)
2. Click on "Sign Up" (top right)
3. Create a free account
4. After signing in, go to your profile → "My API keys"
5. You'll see a default API key already created, or you can generate a new one
6. Copy your API key

**Note:** It may take a few minutes (up to 2 hours) for your API key to activate.

### 2. Get Google Maps API Key (Optional but Recommended)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Geocoding API
4. Go to "Credentials" → "Create Credentials" → "API Key"
5. Copy your API key
6. (Optional) Restrict your API key:
   - Click on your API key
   - Under "Application restrictions", select "HTTP referrers"
   - Add your website URL
   - Under "API restrictions", select "Restrict key" and choose only the APIs you enabled

**Note:** Google Maps requires billing to be enabled, but they offer $200 free credit per month which is more than enough for personal projects.

### 3. Add Your API Keys to the Code

#### OpenWeatherMap API Key:
Open `script.js` and replace `YOUR_OPENWEATHERMAP_API_KEY` with your actual API key:

```javascript
const OPENWEATHER_API_KEY = 'your_actual_openweathermap_api_key_here';
```

#### Google Maps API Key:
Open `index.html` and replace `YOUR_GOOGLE_MAPS_API_KEY` with your actual API key:

```html
<script async defer
    src="https://maps.googleapis.com/maps/api/js?key=your_actual_google_maps_api_key_here&callback=initMap">
</script>
```

### 4. Run the Application

Simply open `index.html` in your web browser. No server required!

**For development:**
- Double-click `index.html`, or
- Right-click → Open with → Your browser, or
- Use a local server (recommended for better development experience):
  ```bash
  # Using Python 3
  python -m http.server 8000
  
  # Using Node.js (install http-server first: npm install -g http-server)
  http-server
  ```

Then open `http://localhost:8000` in your browser.

## How to Use

1. **Search for a City:**
   - Enter a city name in the input box
   - Click "Search" or press Enter
   - Weather data will be displayed

2. **View Recent Searches:**
   - Your last 5 searches are saved automatically
   - Click on any recent search tag to quickly search again

3. **View on Map:**
   - If Google Maps API is configured, you'll see the city location on the map

## Features Breakdown

### JavaScript Functions

- `handleSearch()` - Main search handler
- `fetchWeatherData(city)` - Fetches weather from OpenWeatherMap API
- `displayWeatherData(data)` - Updates DOM with weather information
- `initMap(lat, lon)` - Initializes Google Map
- `saveRecentSearch(city)` - Saves search to local storage
- `getRecentSearches()` - Retrieves searches from local storage
- `displayRecentSearches()` - Displays recent search tags

### Error Handling

- Invalid city name
- Network errors
- Invalid API key
- API rate limits

## Customization

### Change Temperature Units
In `script.js`, change `units=metric` to:
- `units=imperial` for Fahrenheit
- `units=metric` for Celsius (default)

### Change Number of Recent Searches
In `script.js`, modify:
```javascript
const MAX_RECENT_SEARCHES = 5; // Change to your preferred number
```

### Customize Colors
In `style.css`, modify the gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## Deployment with Firebase Hosting (Optional)

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase:**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project:**
   ```bash
   firebase init
   ```
   - Select "Hosting"
   - Choose or create a project
   - Set public directory to your project folder (or `.` if you're in it)
   - Configure as single-page app: No
   - Don't overwrite index.html

4. **Deploy:**
   ```bash
   firebase deploy
   ```

Your app will be live at: `https://your-project-name.web.app`

## Troubleshooting

### API Key Issues

**Problem:** "Invalid API key" error
- **Solution:** Make sure you've copied the full API key correctly
- **Solution:** For OpenWeatherMap, wait a few minutes for the key to activate

**Problem:** No map showing
- **Solution:** Check if Google Maps API key is added correctly
- **Solution:** Ensure Maps JavaScript API is enabled in Google Cloud Console
- **Solution:** Check browser console for specific error messages

### City Not Found

**Problem:** "City not found" error
- **Solution:** Check spelling of the city name
- **Solution:** Try adding country code (e.g., "London, UK" or "Paris, FR")
- **Solution:** Try using English spelling of the city name

### Data Not Loading

**Problem:** Weather data doesn't load
- **Solution:** Check your internet connection
- **Solution:** Open browser console (F12) to see error messages
- **Solution:** Verify API keys are correctly inserted in the code

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

**Note:** Modern browsers required for ES6+ features used in the code.

## Learning Points

This project demonstrates:
- ✅ Asynchronous JavaScript (async/await, fetch API)
- ✅ DOM manipulation
- ✅ Event handling
- ✅ API integration
- ✅ Local storage usage
- ✅ Responsive CSS design
- ✅ Error handling
- ✅ Modular function design

## Future Enhancements

Ideas for expanding this project:
- Add 5-day weather forecast
- Add geolocation to auto-detect user's city
- Add dark/light theme toggle
- Add more weather details (sunrise, sunset, UV index)
- Add weather alerts
- Add city autocomplete
- Convert to Progressive Web App (PWA)

## API Documentation

- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)

## License

This project is free to use for learning and portfolio purposes.

## Credits

- Weather data: [OpenWeatherMap](https://openweathermap.org/)
- Maps: [Google Maps](https://maps.google.com/)
- Icons: OpenWeatherMap icon set

---

**Happy Coding! 🌤️**

If you have any questions or run into issues, feel free to check the browser console for error messages or refer to the API documentation linked above.
