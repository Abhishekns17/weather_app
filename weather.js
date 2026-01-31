function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "24742f0b828648a2ab3a05ff03cdeebe";
  const result = document.getElementById("result");

  if (city === "") {
    result.classList.remove("hidden");
    result.innerText = "Please enter a city name";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        result.classList.remove("hidden");
        result.innerText = data.message;
        return;
      }

      const tempC = k => (k - 273.15).toFixed(1);
      const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
      const sunset  = new Date(data.sys.sunset * 1000).toLocaleTimeString();

      result.classList.remove("hidden");
      result.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

        <p><b>Weather:</b> ${data.weather[0].description}</p>
        <p><b>Temperature:</b> ${tempC(data.main.temp)} °C</p>
        <p><b>Feels Like:</b> ${tempC(data.main.feels_like)} °C</p>
        <p><b>Humidity:</b> ${data.main.humidity}%</p>
        <p><b>Pressure:</b> ${data.main.pressure} hPa</p>
        <p><b>Wind:</b> ${data.wind.speed} m/s</p>
        <p><b>Sunrise:</b> ${sunrise}</p>
        <p><b>Sunset:</b> ${sunset}</p>
      `;
    })
    .catch(() => {
      result.classList.remove("hidden");
      result.innerText = "Network error";
    });
}
