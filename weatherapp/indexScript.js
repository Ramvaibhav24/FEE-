let apiKey = "e77f5a5c226a2787cb7dc3d5d948f821";
const output = document.getElementById('output');
const cityDetails = document.getElementById('cityDetails');

async function fetchWeather(){
    const city = document.getElementById('cityName').value;

    if(city == ""){
        return;
    }

    output.innerHTML = "";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    console.log(data.weather[0].main);

    const lat = data.coord.lat;
    const lon = data.coord.lon;

    cityDetails.classList.remove("d-none");

    if(data.weather[0].description == 'clouds'){
            cityDetails.innerHTML = `
            <h4> &nbsp;${city} </h4>
            <img src="./Images/Sunny_Cloud.webp" alt="Cloudy Image" width="50px" height="50px">
            <p>${data.weather[0].description}</p>
            ${data.main.temp}°C
        `;
    } else if(data.weather[0].description == 'few clouds'){
            cityDetails.innerHTML = `
            <h4> &nbsp;${city} </h4>
            <img src="./Images/Few_Clouds.png" alt="Few Clouds Image" width="50px" height="50px">
            <p>${data.weather[0].description}</p>
            ${data.main.temp}°C
        `;
    } else if(data.weather[0].description == 'mist'){
            cityDetails.innerHTML = `
            <h4> &nbsp;${city} </h4>
            <img src="./Images/Mist.png" alt="Mist Image" width="50px" height="50px">
            <p>${data.weather[0].description}</p>
            ${data.main.temp}°C
        `;
    } else if(data.weather[0].description == 'overcast clouds'){
            cityDetails.innerHTML = `
            <h4> &nbsp;${city} </h4>
            <img src="./Images/Overcast_Clouds.png" alt="Overcast Cloud Image" width="50px" height="50px">
            <p>${data.weather[0].description}</p>
            ${data.main.temp}°C
        `;
    } else {
        cityDetails.innerHTML = `
            <h4> &nbsp;${city} </h4>
            <img src="" alt="Image not available" width="50px" height="50px">
            <p>${data.weather[0].description}</p>
            ${data.main.temp}°C
        `;
    }

    
    let fiveDayUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    let fiveDayResponse = await fetch(fiveDayUrl);
    let fiveDayData = await fiveDayResponse.json();

    console.log("Five Day: " + fiveDayData);

    let forcastList = fiveDayData.list;

    for(let i=0; i<forcastList.length; i += 8){
        let item = forcastList[i];
        let date = new Date(item.dt * 1000);
        let temp = item.main.temp;
        let humid = item.main.humidity;
        let weather = item.weather[0].description;
        
        if(weather == 'clear sky'){
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <img src="./Images/Sunny.png" alt="Clear Sky Image" width="50px" height="50px">
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        } else if(weather == 'light rain'){
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <img src="./Images/Light_Rain.png" alt="Light Rain Image" width="50px" height="50px">
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        } else if(weather == 'broken clouds'){
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <img src="./Images/Broken_Cloud.webp" alt="Broken Cloud Image" width="50px" height="50px">
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        } else if(weather == 'overcast clouds'){
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <img src="./Images/Overcast_Clouds.png" alt="Overcast Cloud Image" width="50px" height="50px">
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        } else if(weather == 'cloudy'){
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <img src="./Images/Cloudy.png" alt="Cloudy Image" width="50px" height="50px">
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        } else if(weather == 'few clouds'){
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <img src="./Images/Few_Clouds.png" alt="Few Clouds Image" width="50px" height="50px">
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        } else{
            output.innerHTML += `
            <div class="d-flex flex-column align-items-center p-3" style="border: 2px solid black; border-radius: 10px;">
                <p><b>${date.toDateString()}</b></p>
                <p><b>Temp:</b> ${temp}°C</p>
                <p><b>Weather:</b> ${weather}</p>
                <p><b>Humidity:</b> ${humid}%</p>
                <hr>
            </div>
        `;
        }
    }
}