



let card_title = document.querySelector(".card-title");
let search_btn = document.querySelector(".btn");
let input = document.querySelector(".me-2");
let temp = document.querySelector(".degreeCent");
let uv = document.querySelector(".uv");
let rain = document.querySelector(".rain");
let air = document.querySelector(".air");
let humi = document.querySelector(".humi");
let weather = document.querySelector(".weather");
let fa1 = document.querySelector(".row_kol");
let fa2 = document.querySelector(".row_sin");
let fa3 = document.querySelector(".row_lon");
let fa4 = document.querySelector(".row_dha");
let fa5 = document.querySelector(".row_leh");

let fa1_temp = document.querySelector(".kol_temp");
let fa1_air = document.querySelector(".kol_air");
let fa1_rain = document.querySelector(".kol_rain");

let fa2_temp = document.querySelector(".sin_temp");
let fa2_air = document.querySelector(".sin_air");
let fa2_rain = document.querySelector(".sin_rain");

let fa3_temp = document.querySelector(".lon_temp");
let fa3_air = document.querySelector(".lon_air");
let fa3_rain = document.querySelector(".lon_rain");

let fa4_temp = document.querySelector(".dha_temp");
let fa4_air = document.querySelector(".dha_air");
let fa4_rain = document.querySelector(".dha_rain");

let fa5_temp = document.querySelector(".leh_temp");
let fa5_air = document.querySelector(".leh_air");
let fa5_rain = document.querySelector(".leh_rain");
 let img = document.querySelector(".card-img-top");
let aqi_value = document.querySelector(".aqi-value");
let aqi_text = document.querySelector(".aqi-text");
let aqi = document.querySelector(".aqi");
search_btn.addEventListener("click",(e)=>{
  getInfo();
  getInfoKol("kolkata");
  getInfoKol("singapore");
  getInfoKol("london");
  getInfoKol("dhaka");
  getInfoKol("ladakh");
  e.preventDefault();
 
});



// https://api.weatherapi.com/v1/current.json?key=6ca9074211a64eb69ae102006262812&q=sikkim

async function getInfo (defaultCity){
  
   const url = new URL("https://api.weatherapi.com/v1/current.json?key=6ca9074211a64eb69ae102006262812&q=sikkim&aqi=yes");
   let rawCity = input.value.trim() || defaultCity;
   const city = rawCity.charAt(0).toUpperCase() + rawCity.slice(1).toLowerCase();
   url.searchParams.set("q", city);
   return fetch(url)
  .then((response) => {
    if (!response.ok) {
        throw new Error("City not found");
      }
    return response.json();
  })
  .then((data) => {
   
      console.log("Data", data);
     
    temp.innerHTML = `${data.current.temp_c} &deg;C`;
    let title = input.value.trim();
    card_title.innerText = title.toUpperCase();
    uv.innerText = data.current.uv;
    rain.innerText = `${data.current.chance_of_rain}%`;
    air.innerHTML = `${data.current.wind_kph} km/hr`;
    humi.innerHTML = data.current.humidity;
    weather.innerHTML = data.current.condition.text;
    aqi_value.innerHTML = data.current.air_quality["us-epa-index"];
    if(data.current.air_quality["us-epa-index"] == 1){
      aqi_text.innerHTML = "AQI Good";
       aqi.style.backgroundColor = "green";
    }
    if(data.current.air_quality["us-epa-index"] == 2){
      aqi_text.innerHTML = "AQI Moderate";
      aqi.style.backgroundColor = "yellow";
      
    }
    if(data.current.air_quality["us-epa-index"] == 3){
      aqi_text.innerHTML = "AQI Unhealthy for Sensitive Groups";
      aqi.style.backgroundColor = "orange";
    }
    if(data.current.air_quality["us-epa-index"] == 4){
      aqi_text.innerHTML = "AQI Unhealthy";
      aqi.style.backgroundColor = "red";
    }
    if(data.current.air_quality["us-epa-index"] == 5){
      aqi_text.innerHTML = "AQI Very Unhealthy";
      aqi.style.backgroundColor = "purple";
    }
    if(data.current.air_quality["us-epa-index"] == 6){
      aqi_text.innerHTML = "AQI Hazardous";
      aqi.style.backgroundColor = "maroon";
    }
      
  
    if(data.current.chance_of_rain < 45){
      img.src = "./asset1/sunny.jpg"
    }
    if(data.current.chance_of_rain > 45){
      img.src = "./asset1/rainny.jpg"
    }
    if(data.current.temp_c < 16){
      img.src = "./asset1/winter.jpg"
    }
    return data;
  })
  .catch((err) => {
     card_title.innerText = "NOT FOUND try with lat&lon"; // page-e card_title e dekhabe
    temp.innerText = "--";
    rain.innerText = "--";
    air.innerText = "--";
    uv.innerText = "--";
    humi.innerText="--";
    aqi_text.innerText = "--"
    aqi_value.innerText = "--"
    console.log("ERROR - ", err);
  });

}
async function getInfoKol(defaultCity1){
   const url = new URL("https://api.weatherapi.com/v1/current.json?key=6ca9074211a64eb69ae102006262812&q=sikkim");
   const city = defaultCity1 ;
   url.searchParams.set("q", city);

   return fetch(url)
  .then((response) => {
    if (!response.ok) {
        throw new Error("City not found");
      }
    return response.json();
})
  .then((data) => {
    if(city == "kolkata"){
      fa1_temp.innerHTML = `${data.current.temp_c} &deg;C`;
      fa1_air.innerHTML = `${data.current.wind_kph} km/hr`; 
      fa1_rain.innerText = `${data.current.chance_of_rain}%`; 
    }
      if(city == "singapore"){
      fa2_temp.innerHTML = `${data.current.temp_c} &deg;C`;
      fa2_air.innerHTML = `${data.current.wind_kph} km/hr`; 
      fa2_rain.innerText = `${data.current.chance_of_rain}%`; 
    }
       if(city == "london"){
      fa3_temp.innerHTML = `${data.current.temp_c} &deg;C`;
      fa3_air.innerHTML = `${data.current.wind_kph} km/hr`; 
      fa3_rain.innerText = `${data.current.chance_of_rain}%`; 
    }
        if(city == "dhaka"){
      fa4_temp.innerHTML = `${data.current.temp_c} &deg;C`;
      fa4_air.innerHTML = `${data.current.wind_kph} km/hr`; 
      fa4_rain.innerText = `${data.current.chance_of_rain}%`; 
    }
        if(city == "ladakh"){
      fa5_temp.innerHTML = `${data.current.temp_c} &deg;C`;
      fa5_air.innerHTML = `${data.current.wind_kph} km/hr`; 
      fa5_rain.innerText = `${data.current.chance_of_rain}%`; 
    }
    
  })
  .catch((err)=>{
     fa1_temp.innerHTML = "---";
    fa1_air.innerHTML = "---"; 
    fa1_rain.innerText = "---"; 

     fa2_temp.innerHTML = "---";
    fa2_air.innerHTML = "---"; 
    fa2_rain.innerText = "---";

     fa3_temp.innerHTML = "---";
    fa3_air.innerHTML = "---"; 
    fa3_rain.innerText = "---";

     fa4_temp.innerHTML = "---";
    fa4_air.innerHTML = "---"; 
    fa4_rain.innerText = "---";

     fa5_temp.innerHTML = "---";
    fa5_air.innerHTML = "---"; 
    fa5_rain.innerText = "---";
  })
}

