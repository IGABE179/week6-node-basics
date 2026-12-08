// node kigali-weather.js
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-1.95&longitude=30.06&current=temperature_2m,wind_speed_10m"

try {
  const response = await fetch(URL)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const { current } = await response.json()
  console.log(`Kigali: ${current.temperature_2m}°C, wind ${current.wind_speed_10m} km/h`)
} catch (error) {
  console.error(`Could not get the weather: ${error.message}. Check your internet connection.`)
  process.exit(1)
}