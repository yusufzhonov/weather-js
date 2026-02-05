export function Hourly(item, arr, index, weathercode) {
    let div = document.createElement("div")
    let time = document.createElement("p")
    let icon = document.createElement("div")
    let degree = document.createElement("p")

    let weatherIcon = "☀️"
    
    if (weathercode >= 71) {
        weatherIcon = "❄️"
    } else if (weathercode >= 51) {
        weatherIcon = "🌧️"
    } else if (weathercode >= 2) {
        weatherIcon = "☁️"
    }

    let hour = new Date(arr[index]).getHours()
    
    if (hour < 10) {
        time.textContent = "0" + hour + ":00"
    } else {
        time.textContent = hour + ":00"
    }

    icon.textContent = weatherIcon
    icon.className = 'weather-icon'

    degree.textContent = Math.round(item) + "°"

    div.className = 'hourly_elem'
    time.className = 'time'
    degree.className = 'degree'

    div.append(time, icon, degree)

    return div
}