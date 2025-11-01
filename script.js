
async function getWeather() {
    const apiKey = 'caf877e4abaa4585486efafe15e0760a'; 
    const city = document.getElementById('city').value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.cod === 200) {
            document.getElementById('weatherInfo').innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Weather: ${data.weather[0].description}</p>
            `;
        } else {
            document.getElementById('weatherInfo').innerHTML = `<p>City not found. Please try again.</p>`;
        }
    } 
    catch (error) {
        //  document.getElementById('weatherInfo').innerHTML = `<p>Error fetching data. Try again later.</p>`;
        document.getElementById("weatherInfo").innerHTML=alert(error.message);
    }
}
