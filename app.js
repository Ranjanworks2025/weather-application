

let url = "https://api.weatherapi.com/v1/current.json?key=6ca9074211a64eb69ae102006262812&q=sikkim";

let card_title = document.querySelector(".card-title");
let search_btn = document.querySelector(".btn");
let input = document.querySelector(".me-2");
let temp = document.querySelector(".degreeCent");
search_btn.addEventListener("click",(e)=>{
  card_title.innerText = input.value;
  e.preventDefault();
 
});
fetch(url)
  .then((response) => {
    return response.json(); 
  })
  .then((data) => {
    console.log("Data", data);
    let temp_curr = data.current.temp_c; 
    temp.innerText = temp_curr&deg;C;
  })
  .catch((err) => {
    console.log("ERROR - ", err);
  });
