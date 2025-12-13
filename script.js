const city = document.querySelector('.search-bar input')
const search = document.querySelector('.search-bar button')
const error404 = document.querySelector('.not-found')
const weatherBox = document.querySelector('.weather-box')
const weatherDetails = document.querySelector('.weather-details')
const place = document.querySelector('.place')
const temperature = document.querySelector('.temperature')
const description = document.querySelector('.description')
const image = document.querySelector('.weather-box img')
const humidity = document.querySelector('.humidity span')
const wind = document.querySelector('.wind span')
const APIKey = "3bde8d493d5ec9568d5b0c68d2ca503c";

async function checkWeather(loc) {
    try {
        if (loc === '') {
            throw new Error("Enter the location!!!");
        };

        const rawData = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${loc}&appid=${APIKey}&units=metric`);
        const data = await rawData.json();

        if (data.cod === '404') {
            error404.style.display = 'block'
            weatherBox.style.display = 'none'
            weatherDetails.style.display = 'none'
            city.value = "";
            return;
        }


        error404.style.display = 'none'
        weatherBox.style.display = 'flex'
        weatherDetails.style.display = 'flex'
        city.value = "";

        place.innerText = data.name;
        switch (data.weather[0].main) {

            case 'Rain':
                image.src = 'images/rain.png'
                break;

            case 'Clear':
                image.src = 'images/clear.png'
                break;

            case 'Snow':
                image.src = 'images/snow.png'
                break;

            case 'Clouds':
                image.src = 'images/cloud.png'
                break;

            case 'Haze':
                image.src = 'images/mist.png'
                break;

            default:
                image.src = ''
                break;
        };
        temperature.innerHTML = `${parseInt(data.main.temp)}<span>°C</span>`
        description.innerHTML = (data.weather[0].description)
        humidity.innerText = `${(data.main.humidity)}%`
        wind.innerText = `${parseInt(data.wind.speed)}Km/h`
    } catch (error) {
        console.error(error.message);
    }
};

search.addEventListener('click', () => {
    checkWeather(city.value);
});