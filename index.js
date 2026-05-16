let input = document.querySelector('input');
let button = document.querySelector('button');

let city = document.querySelector('.city');
let image = document.querySelector('.image');
let gradus = document.querySelector('.gradus');

let nymduuluk = document.querySelector('.nymduuluk');
let shamal = document.querySelector('.shamal');


let apiKey = 'd24dce35e21a65a4b38452ccc5552693';


async function weatherApi() {
     try{
          let value = input.value.trim();

          let api = `https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${apiKey}&units=metric`;

          let res = await fetch(api);
          let data = await res.json();

          if(data.cod === 200) {
               city.textContent = data.name;
               gradus.textContent = `${Math.round(data.main.temp)}°C`;
               nymduuluk.textContent = `💧${data.main.humidity}%`;
               shamal.textContent = `💨${data.wind.speed}km/h`
          } else{
                city.textContent = 'Шаар табылган жок'
                gradus.textContent = '';
                nymduuluk.textContent = '';
                shamal.textContent = '';
          }
     }
     catch(e) {
        console.log(e);
     }
}

button.addEventListener('click', () => {
    if(input.value.trim() !== ''){
        weatherApi();
    }
});