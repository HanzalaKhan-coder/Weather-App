function getWeather() {

    let city = document.getElementById("city").value;

    if(city === "") {
        document.getElementById("result").innerHTML = "Please enter a city name!";
        return;
    }

    let apiKey = "f151d2eee3a2980568eeddd8584aaa21";  

    let url = "https://api.openweathermap.org/data/2.5/weather?q=" 
              + city + "&appid=" + apiKey + "&units=metric";

    let xhr = new XMLHttpRequest(); 

    xhr.open("GET", url, true);  

    xhr.onload = function() {

        if (xhr.status === 200) {

            let data = JSON.parse(xhr.responseText);

            document.getElementById("result").innerHTML =
                "<h3>" + data.name + "</h3>" +
                "<p><strong>Temperature:</strong> " + data.main.temp + " °C</p>" +
                "<p><strong>Humidity:</strong> " + data.main.humidity + "%</p>" +
                "<p><strong>Condition:</strong> " + data.weather[0].main + "</p>";

        } else {
            document.getElementById("result").innerHTML = "City not found!";
        }
    };


    xhr.send(); 
}