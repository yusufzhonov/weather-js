import { Daily } from "./components/Daily.js"
import { Hourly } from "./components/Hourly.js"
import { render, renderHourly } from "./libs/render.js"

let daily_box = document.querySelector(".daily_box")
let hourly_box = document.querySelector(".hourly_box")
let temp_now = document.querySelector(".temperature")
let status = document.querySelector(".status")
let video = document.querySelector("#bg-video")
let source = video.querySelector("source")

fetch('https://api.open-meteo.com/v1/forecast?latitude=39.654&longitude=66.9597&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto')
    .then(res => res.json())
    .then(data => {
        let temps = data.daily.temperature_2m_max
        console.log(data)


        render(temps, daily_box, Daily)
    })

fetch('https://api.open-meteo.com/v1/forecast?latitude=39.6&longitude=66.9&current_weather=true')
    .then(res => res.json())
    .then(data => {
        console.log(data)

        let pogoda = data.current_weather.weathercode
        console.log(pogoda)

        let statusText = "Sunny ☀️"
        let videoSrc = "./media/sunny.mp4"
        
        if (pogoda >= 71) {
            statusText = "Snow ❄️"
            videoSrc = "./media/snowy.mp4"
        } else if (pogoda >= 51) {
            statusText = "Rain 🌧️"
            videoSrc = "./media/rainy.mp4"
        } else if (pogoda >= 2) {
            statusText = "Cloudy ☁️"
            videoSrc = "./media/pasm.mp4"
        }
        
        status.textContent = statusText
        source.src = videoSrc
        video.load()

        let temp = Math.round(data.current_weather.temperature)

        let cels = document.createElement("span")
        cels.classList.add("cels")
        cels.textContent = "°C"
        temp_now.textContent = temp
        temp_now.append(cels)
    })


fetch('https://api.open-meteo.com/v1/forecast?latitude=39.654&longitude=66.9597&hourly=temperature_2m,relative_humidity_2m,weathercode&timezone=auto')
    .then(res => res.json())
    .then(data => {
        let nowTime = new Date().getHours()
        renderHourly(
            data.hourly.temperature_2m.slice(nowTime, nowTime + 13),
            data.hourly.time.slice(nowTime, nowTime + 13),
            data.hourly.weathercode.slice(nowTime, nowTime + 13),
            hourly_box,
            Hourly
        )
    })