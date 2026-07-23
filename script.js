const apiKey = "849973a835ab631f1ef88339e6ccc3e1";

async function getWeather(){

    const city = document.getElementById("city").value;

    if(city===""){
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod!="200"){
            document.getElementById("error").innerHTML="City not found!";
            document.getElementById("weather").style.display="none";
            return;
        }

        document.getElementById("error").innerHTML="";

        document.getElementById("weather").style.display="block";

        document.getElementById("cityName").innerHTML =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerHTML =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerHTML =
            data.weather[0].description;

        document.getElementById("humidity").innerHTML =
            data.main.humidity;

        document.getElementById("wind").innerHTML =
            (data.wind.speed * 3.6).toFixed(1);

        document.getElementById("feels").innerHTML =
            Math.round(data.main.feels_like);

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }

    catch(error){

        document.getElementById("error").innerHTML =
            "Something went wrong.";

    }

}