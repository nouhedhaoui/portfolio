const weatherData = {
    monastir: {
        name: "Monastir",
        icon: "☀️",
        temp: "21°C",
        condition: "Brise côtière agréable",
        humidity: "56%",
        wind: "15 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "22°C" },
            { day: "Dim", icon: "🌤️", temp: "21°C" },
            { day: "Lun", icon: "⛅", temp: "19°C" }
        ]
    },
    mahdia: {
        name: "Mahdia",
        icon: "🌤️",
        temp: "22°C",
        condition: "Ensoleillé près du littoral",
        humidity: "54%",
        wind: "16 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "23°C" },
            { day: "Dim", icon: "☀️", temp: "22°C" },
            { day: "Lun", icon: "⛅", temp: "20°C" }
        ]
    },
    tataouine: {
        name: "Tataouine",
        icon: "☀️",
        temp: "25°C",
        condition: "Sec et ensoleillé",
        humidity: "28%",
        wind: "19 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "26°C" },
            { day: "Dim", icon: "☀️", temp: "25°C" },
            { day: "Lun", icon: "🌤️", temp: "23°C" }
        ]
    },
    tunis: {
        name: "Tunis",
        icon: "⛅",
        temp: "20°C",
        condition: "Partiellement nuageux",
        humidity: "60%",
        wind: "17 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "21°C" },
            { day: "Dim", icon: "⛅", temp: "20°C" },
            { day: "Lun", icon: "🌦️", temp: "17°C" }
        ]
    },
    ariana: {
        name: "Ariana",
        icon: "⛅",
        temp: "20°C",
        condition: "Nuages légers",
        humidity: "59%",
        wind: "16 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "21°C" },
            { day: "Dim", icon: "⛅", temp: "19°C" },
            { day: "Lun", icon: "🌦️", temp: "17°C" }
        ]
    },
    ben_arous: {
        name: "Ben Arous",
        icon: "🌤️",
        temp: "20°C",
        condition: "Doux et lumineux",
        humidity: "58%",
        wind: "15 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "21°C" },
            { day: "Dim", icon: "🌤️", temp: "20°C" },
            { day: "Lun", icon: "🌦️", temp: "17°C" }
        ]
    },
    manouba: {
        name: "Manouba",
        icon: "⛅",
        temp: "19°C",
        condition: "Ciel légèrement voilé",
        humidity: "62%",
        wind: "14 km/h",
        forecast: [
            { day: "Sam", icon: "🌤️", temp: "20°C" },
            { day: "Dim", icon: "⛅", temp: "19°C" },
            { day: "Lun", icon: "🌧️", temp: "16°C" }
        ]
    },
    nabeul: {
        name: "Nabeul",
        icon: "☀️",
        temp: "21°C",
        condition: "Soleil et brise marine",
        humidity: "57%",
        wind: "18 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "22°C" },
            { day: "Dim", icon: "🌤️", temp: "20°C" },
            { day: "Lun", icon: "⛅", temp: "18°C" }
        ]
    },
    zaghouan: {
        name: "Zaghouan",
        icon: "⛅",
        temp: "18°C",
        condition: "Frais sur les hauteurs",
        humidity: "64%",
        wind: "13 km/h",
        forecast: [
            { day: "Sam", icon: "🌤️", temp: "19°C" },
            { day: "Dim", icon: "⛅", temp: "18°C" },
            { day: "Lun", icon: "🌧️", temp: "15°C" }
        ]
    },
    bizerte: {
        name: "Bizerte",
        icon: "🌦️",
        temp: "18°C",
        condition: "Averses locales",
        humidity: "72%",
        wind: "21 km/h",
        forecast: [
            { day: "Sam", icon: "⛅", temp: "19°C" },
            { day: "Dim", icon: "🌤️", temp: "19°C" },
            { day: "Lun", icon: "🌧️", temp: "16°C" }
        ]
    },
    beja: {
        name: "Béja",
        icon: "⛅",
        temp: "17°C",
        condition: "Nuageux et doux",
        humidity: "68%",
        wind: "14 km/h",
        forecast: [
            { day: "Sam", icon: "🌤️", temp: "18°C" },
            { day: "Dim", icon: "⛅", temp: "17°C" },
            { day: "Lun", icon: "🌧️", temp: "14°C" }
        ]
    },
    jendouba: {
        name: "Jendouba",
        icon: "🌦️",
        temp: "17°C",
        condition: "Ciel variable",
        humidity: "70%",
        wind: "12 km/h",
        forecast: [
            { day: "Sam", icon: "⛅", temp: "18°C" },
            { day: "Dim", icon: "🌤️", temp: "18°C" },
            { day: "Lun", icon: "🌧️", temp: "15°C" }
        ]
    },
    kef: {
        name: "Le Kef",
        icon: "⛅",
        temp: "15°C",
        condition: "Air frais de montagne",
        humidity: "66%",
        wind: "16 km/h",
        forecast: [
            { day: "Sam", icon: "🌤️", temp: "16°C" },
            { day: "Dim", icon: "⛅", temp: "15°C" },
            { day: "Lun", icon: "🌧️", temp: "12°C" }
        ]
    },
    siliana: {
        name: "Siliana",
        icon: "☀️",
        temp: "18°C",
        condition: "Ensoleillé et frais",
        humidity: "55%",
        wind: "14 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "19°C" },
            { day: "Dim", icon: "⛅", temp: "18°C" },
            { day: "Lun", icon: "🌧️", temp: "14°C" }
        ]
    },
    sousse: {
        name: "Sousse",
        icon: "☀️",
        temp: "21°C",
        condition: "Clair et agréable",
        humidity: "55%",
        wind: "15 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "22°C" },
            { day: "Dim", icon: "🌤️", temp: "21°C" },
            { day: "Lun", icon: "⛅", temp: "19°C" }
        ]
    },
    kairouan: {
        name: "Kairouan",
        icon: "☀️",
        temp: "22°C",
        condition: "Ensoleillé",
        humidity: "45%",
        wind: "14 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "23°C" },
            { day: "Dim", icon: "☀️", temp: "22°C" },
            { day: "Lun", icon: "⛅", temp: "19°C" }
        ]
    },
    kasserine: {
        name: "Kasserine",
        icon: "🌤️",
        temp: "16°C",
        condition: "Frais et lumineux",
        humidity: "50%",
        wind: "15 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "17°C" },
            { day: "Dim", icon: "⛅", temp: "16°C" },
            { day: "Lun", icon: "🌦️", temp: "13°C" }
        ]
    },
    sidi_bouzid: {
        name: "Sidi Bouzid",
        icon: "☀️",
        temp: "22°C",
        condition: "Ciel dégagé",
        humidity: "42%",
        wind: "15 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "23°C" },
            { day: "Dim", icon: "☀️", temp: "22°C" },
            { day: "Lun", icon: "⛅", temp: "19°C" }
        ]
    },
    sfax: {
        name: "Sfax",
        icon: "☀️",
        temp: "22°C",
        condition: "Ensoleillé et doux",
        humidity: "50%",
        wind: "16 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "23°C" },
            { day: "Dim", icon: "☀️", temp: "22°C" },
            { day: "Lun", icon: "⛅", temp: "20°C" }
        ]
    },
    gabes: {
        name: "Gabès",
        icon: "☀️",
        temp: "24°C",
        condition: "Doux et ensoleillé",
        humidity: "47%",
        wind: "17 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "25°C" },
            { day: "Dim", icon: "☀️", temp: "24°C" },
            { day: "Lun", icon: "🌤️", temp: "22°C" }
        ]
    },
    medenine: {
        name: "Médenine",
        icon: "☀️",
        temp: "24°C",
        condition: "Chaud et dégagé",
        humidity: "36%",
        wind: "18 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "25°C" },
            { day: "Dim", icon: "☀️", temp: "24°C" },
            { day: "Lun", icon: "🌤️", temp: "22°C" }
        ]
    },
    tozeur: {
        name: "Tozeur",
        icon: "☀️",
        temp: "26°C",
        condition: "Soleil radieux",
        humidity: "25%",
        wind: "13 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "27°C" },
            { day: "Dim", icon: "☀️", temp: "26°C" },
            { day: "Lun", icon: "🌤️", temp: "24°C" }
        ]
    },
    kebili: {
        name: "Kébili",
        icon: "☀️",
        temp: "26°C",
        condition: "Sec et ensoleillé",
        humidity: "24%",
        wind: "14 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "27°C" },
            { day: "Dim", icon: "☀️", temp: "26°C" },
            { day: "Lun", icon: "🌤️", temp: "23°C" }
        ]
    },
    gafsa: {
        name: "Gafsa",
        icon: "☀️",
        temp: "23°C",
        condition: "Ciel clair",
        humidity: "34%",
        wind: "15 km/h",
        forecast: [
            { day: "Sam", icon: "☀️", temp: "24°C" },
            { day: "Dim", icon: "☀️", temp: "23°C" },
            { day: "Lun", icon: "⛅", temp: "20°C" }
        ]
    }
};

function updateWeather() {
    const cityKey = document.getElementById("city-select").value;
    const data = weatherData[cityKey];

    document.getElementById("weather-icon").textContent = data.icon;
    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temperature").textContent = data.temp;
    document.getElementById("condition").textContent = data.condition;
    document.getElementById("humidity").textContent = data.humidity;
    document.getElementById("wind").textContent = data.wind;

    const forecastGrid = document.getElementById("forecast-grid");
    forecastGrid.innerHTML = "";

    data.forecast.forEach(function (item) {
        const div = document.createElement("div");
        div.className = "day-card";
        div.innerHTML = "<strong>" + item.day + "</strong><span>" + item.icon + "</span><p>" + item.temp + "</p>";
        forecastGrid.appendChild(div);
    });
}

document.getElementById("city-select").addEventListener("change", updateWeather);
document.getElementById("refresh-btn").addEventListener("click", updateWeather);

updateWeather();
