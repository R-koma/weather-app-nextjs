"use client";

import { useState } from "react";

interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: Array<{
    main: string;
  }>;
}

export default function Home() {
  const [cityName, setCityName] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const getCurrentWeather = async (cityName: string) => {
    try {
      const res = await fetch(`/api?cityName=${cityName}`);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData);
      }

      const data = await res.json();
      setWeatherData(data);
      return data;
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = () => {
    if (cityName.trim()) {
      getCurrentWeather(cityName);
      setCityName("");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="font-bold text-4xl mb-6">Weather Forecast</h1>
        <input
          type="text"
          className="outline-none border rounded-md mr-1"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          placeholder="都市名を入力"
        />
        <button
          type="submit"
          className="bg-gray-700 rounded-md p-1 cursor-pointer hover:bg-gray-500"
          onClick={handleSearch}
        >
          検索
        </button>
        {weatherData && (
          <div className="mt-6 space-y-2">
            <p className=" text-xl">{weatherData.name}</p>
            <p className="text-3xl font-bold">
              {(weatherData.main.temp - 273.15).toFixed(1)}℃
            </p>
            <p className="text-xl">{weatherData.weather[0].main}</p>
          </div>
        )}
      </div>
    </div>
  );
}
