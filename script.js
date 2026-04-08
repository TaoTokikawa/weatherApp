//main tutorial: https://www.youtube.com/watch?v=VaDUGPMjzOM

const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiWeatherKey = "YOUR_API_HERE";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();

    const city = cityInput.value;
    if(city){
        try{
            const weatherData = await getWeather(city);
            displayWeather(weatherData);
        }
        catch(error){
            console.error(error);
            handleError(error.message);
        }
    }
    else{
        handleError("Enter a city");
    }
});

//from https://coreui.io/blog/how-to-capitalize-the-first-letter-in-javascript/
function capitalizeFirstLetter(string) {
  if (!string) return string;
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function kelvinToFahrenheit(k){
    let converted = 1.8 * (k - 273.15) + 32;
    return converted.toFixed(1);
}

async function getWeather(city){
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiWeatherKey}`;
    const response = await fetch(apiURL);
    const dataJson = await response.json();
    if(!response.ok){
        throw new Error("City not found");
    }
    //console.log(data);
    return dataJson;
}

function displayWeather(data){
    console.log(data);
    const { name: city, 
            main: {temp, feels_like},
            weather: [{description, id}]
    } = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("h1");
    const descDisplay = document.createElement("h1");
    const imageDisplay = document.createElement("img");
    
    cityDisplay.textContent = city;
    card.appendChild(cityDisplay);

    imageDisplay.src = getWeatherPicture(id);
    imageDisplay.alt = description;
    imageDisplay.classList.add("imageDisplay");
    card.appendChild(imageDisplay);

    kelvinTemp = temp;
    fahrenheitTemp = kelvinToFahrenheit(kelvinTemp);
    tempDisplay.textContent = fahrenheitTemp + "°F";
    card.appendChild(tempDisplay);

    capitalizedDesc = capitalizeFirstLetter(description);
    descDisplay.textContent = capitalizedDesc;
    card.appendChild(descDisplay);

}

function handleError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}

//https://www.w3schools.com/html/html_filepaths.asp#:~:text=Table_title:%20File%20Path%20Examples%20Table_content:%20header:%20%7C,level%20up%20from%20the%20current%20folder%20%7C
//https://www.geeksforgeeks.org/javascript/how-to-display-images-in-javascript/
function getWeatherPicture(weatherID){
    switch (true){
        case (weatherID >= 200 && weatherID < 300):
            return "images/thunder.png";
        case (weatherID >= 300 && weatherID < 600):
            return "images/rain.png";
        case (weatherID >= 600 && weatherID < 700):
            return "images/snow.png";
        case (weatherID >= 700 && weatherID < 800):
            return "images/atmospheric.png";
        case (weatherID == 800):
            return "images/sun.png";
        case (weatherID >= 800 && weatherID < 900):
            return "images/cloudy.png";
        default:
            return "images/sun.png";
    }
}