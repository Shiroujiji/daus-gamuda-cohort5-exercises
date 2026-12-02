import { useState, useEffect } from "react";

// Mock data standing in for a real weather API
const WEATHER_DATA = {
    "Kota Kinabalu": {
        temp: 32,
        condition: "Sunny",
        forecast: [
            { day: "Thu", temp: 31, condition: "Sunny" },
            { day: "Fri", temp: 29, condition: "Rainy" },
            { day: "Sat", temp: 28, condition: "Stormy" },
        ],
    },
    "Kuala Lumpur": {
        temp: 27,
        condition: "Cloudy",
        forecast: [
            { day: "Thu", temp: 28, condition: "Rainy" },
            { day: "Fri", temp: 26, condition: "Rainy" },
            { day: "Sat", temp: 29, condition: "Cloudy" },
        ],
    },
    London: {
        temp: 9,
        condition: "Rainy",
        forecast: [
            { day: "Thu", temp: 8, condition: "Cloudy" },
            { day: "Fri", temp: 6, condition: "Rainy" },
            { day: "Sat", temp: 5, condition: "Snowy" },
        ],
    },
};

const LOCATIONS = [...Object.keys(WEATHER_DATA), "Error City"];

// Simulates a network request: resolves after 1s, rejects for "Error City"
function fetchWeather(location) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (WEATHER_DATA[location]) {
                resolve(WEATHER_DATA[location]);
            } else {
                reject(new Error("Could not load weather data."));
            }
        }, 1000);
    });
}

function getWeatherIcon(condition) {
    switch (condition) {
        case "Sunny":
            return "☀️";
        case "Cloudy":
            return "☁️";
        case "Rainy":
            return "🌧️";
        case "Stormy":
            return "⛈️";
        case "Snowy":
            return "❄️";
        default:
            return "❓";
    }
}

function getTemperatureStyle(temp) {
    if (temp <= 15) {
        return { color: "royalblue" }; // cold
    } else if (temp <= 28) {
        return { color: "seagreen" }; // mild
    } else {
        return { color: "crimson" }; // hot
    }
}

function WeatherDashboard() {
    const [location, setLocation] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showForecast, setShowForecast] = useState(false);

    useEffect(() => {
        if (location === "") {
            setWeather(null);
            setError(null);
            return;
        }

        let cancelled = false;
        setLoading(true);
        setError(null);
        setWeather(null);

        fetchWeather(location)
            .then((data) => {
                if (!cancelled) {
                    setWeather(data);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err.message);
                    setLoading(false);
                }
            });

        // Ignore the result if the user picks another location first
        return () => {
            cancelled = true;
        };
    }, [location]);

    // Conditional rendering with if/else outside JSX
    let content;
    if (location === "") {
        content = <p>Select a location to see the weather.</p>;
    } else if (loading) {
        content = <p>Loading weather for {location}...</p>;
    } else if (error) {
        content = <p style={{ color: "crimson" }}>Error: {error}</p>;
    } else if (weather) {
        content = (
            <div>
                <h3>{location}</h3>
                <div style={{ fontSize: "48px" }}>
                    {getWeatherIcon(weather.condition)}
                </div>
                <p style={{ fontSize: "32px", ...getTemperatureStyle(weather.temp) }}>
                    {weather.temp}°C
                </p>
                <p>{weather.condition}</p>

                {/* Conditional rendering with && */}
                {showForecast && (
                    <div>
                        <h4>3-Day Forecast</h4>
                        {weather.forecast.map((day) => (
                            <div key={day.day}>
                                {day.day}: {getWeatherIcon(day.condition)}{" "}
                                <span style={getTemperatureStyle(day.temp)}>
                                    {day.temp}°C
                                </span>{" "}
                                - {day.condition}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div style={{ padding: "16px", maxWidth: "400px" }}>
            <h2>Weather Dashboard</h2>

            <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="">-- Select a location --</option>
                {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                        {loc}
                    </option>
                ))}
            </select>

            <label style={{ display: "block", margin: "12px 0" }}>
                <input
                    type="checkbox"
                    checked={showForecast}
                    onChange={(e) => setShowForecast(e.target.checked)}
                />{" "}
                Show detailed forecast
            </label>

            {content}
        </div>
    );
}

export default WeatherDashboard;
