const form = document.getElementById('locationForm');
const locationInput = document.getElementById('locationInput');
const weatherCard = document.getElementById('weatherCard');
const locationName = document.getElementById('locationName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const body = document.getElementById('body');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const location = locationInput.value;
  const apiKey = '38a19b3b403447598ba53326252801';
  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error('Weather data not found');

    const data = await response.json();
    displayWeather(data);
    updateBackground(data.current.condition.text.toLowerCase());
  } catch (error) {
    weatherCard.classList.add('hidden');
    alert(`Error: ${error.message}`);
  }
});

function displayWeather(data) {
  const { location, current } = data;
  locationName.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${location.name}, ${location.country}`;
  temperature.innerHTML = `<i class="fas fa-thermometer-half"></i> Temperature: ${current.temp_c}°C`;
  condition.innerHTML = `<i class="fas fa-cloud-sun"></i> Condition: ${current.condition.text}`;
  humidity.innerHTML = `<i class="fas fa-tint"></i> Humidity: ${current.humidity}%`;
  wind.innerHTML = `<i class="fas fa-wind"></i> Wind Speed: ${current.wind_kph} km/h`;

  weatherCard.classList.remove('hidden');
}

function updateBackground(condition) {
  body.className = ''; // reset
  if (condition.includes('sunny') || condition.includes('clear')) {
    body.classList.add('clear');
  } else if (condition.includes('cloud')) {
    body.classList.add('cloudy');
  } else if (condition.includes('rain')) {
    body.classList.add('rain');
  } else if (condition.includes('snow')) {
    body.classList.add('snow');
  } else if (condition.includes('thunder') || condition.includes('storm')) {
    body.classList.add('storm');
  } else {
    body.classList.add('cloudy');
  }
}
