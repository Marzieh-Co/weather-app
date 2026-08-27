const buttonSearch = document.querySelector(".search-value")
const valueInput = document.querySelector(".search")
const error = document.querySelector(".error")
buttonSearch.addEventListener("click",()=>{
    const value = valueInput.value
    if(!value){
        error.style.display = "block"
        setTimeout(()=>{
            error.style.display = "none"
        },2000)
    }else{
        searchCity(value)
        valueInput.value = ""
    }
})
async function searchCity(value){
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=1&language=en&format=json`)
    const data = await response.json()
    let latitude 
    let longitude
    data.results.forEach(result=>{
        latitude = result.latitude
        longitude = result.longitude
    })
    resultCity(latitude,longitude,value)
}
async function resultCity(latitude,longitude,value){
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`)
    const data = await response.json()
    const temperature = data.current.temperature_2m
    const windSpeed = data.current.wind_speed_10m
    const weatherCode = data.current.weather_code
    showResult(temperature,windSpeed,weatherCode,value)
}
function showResult(temperature,windSpeed,weatherCode,value){
    const showResult = document.querySelector(".show-result")
    showResult.innerHTML = ""
    const city = document.createElement("p")
    const text = value.charAt(0).toUpperCase() + value.slice(1)
    city.innerText = text
    city.className = "city"
    const temperatureTitle = document.createElement("p")
    temperatureTitle.className = "title"
    temperatureTitle.innerText = "دما:"
    const temperatureH = document.createElement("p")
    temperatureH.className = "temperature"
    temperatureH.innerText = temperature + "°"
    const resultTemperature = document.createElement("div")
    resultTemperature.className = "result-temperature"
    resultTemperature.appendChild(temperatureTitle)
    resultTemperature.appendChild(temperatureH)
    const weather = document.createElement("p")
    weather.className = "weatherCode"
    if(weatherCode === 0){
        weather.innerText = "هوا صاف و عالی است "
    }else if(weatherCode === 1){
        weather.innerText = "هوا نسبتا خوب است"
    }else if(weatherCode === 3){
        weather.innerText = "هوا ابری است"
    }else if(weatherCode >= 51 && weatherCode <= 67){
        weather.innerText = "هوا بارانی است"
    }else if(weatherCode >= 71 && weatherCode <= 77){
        weather.innerText = "هوا برفی است"
    }else if(weatherCode >= 80 && weatherCode <= 82){
        weather.innerText = "احتمال بارندگی وجود دارد"
    }else if(weatherCode >= 95){
        weather.innerText = "هوا طوفانی است"
    }else{
        weather.innerText = "وضعیت هوا مشخص نیست"
    }
    const resultWeatherCode = document.createElement("div")
    resultWeatherCode.className = "result-weatherCode"
    resultWeatherCode.appendChild(weather)
    const windSpeedTitle = document.createElement("p")
    windSpeedTitle.className = "title"
    windSpeedTitle.innerText = "سرعت باد برحسب کیلومتر بر ساعت:"
    const windSpeedH = document.createElement("p")
    windSpeedH.className = "windSpeed"
    windSpeedH.innerText = windSpeed + "km/h"
    const resultWindSpeed = document.createElement("div")
    resultWindSpeed.className = "result-windSpeed"
    resultWindSpeed.appendChild(windSpeedTitle)
    resultWindSpeed.appendChild(windSpeedH)
    showResult.appendChild(city)
    showResult.appendChild(resultTemperature)
    showResult.appendChild(resultWeatherCode)
    showResult.appendChild(resultWindSpeed)
}