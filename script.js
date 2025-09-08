const numberhours = document.querySelector('.number-hours');
const barseconds = document.querySelector('.bar-seconds');
const barElements = [];
const numberelements = [];

for(let i =1;i <= 12; i++){
    numberelements.push(
       ` <span style="--index:${i};"><p>${i}</p></span>`
    );
}
numberhours.insertAdjacentHTML("afterbegin",numberelements.join("")); 
//BAI SUNN KABHI BHI KAHE BHI KISSE LANGUAGE KA NAAM HO TO PROPER LIKHNA VARNA CONSOLE MAI ERROR AA JATA HAI 
//IDHAR HTML KA THA .
for(let i =1;i <= 60;i++){
    barElements.push(
     ` <span style="--index:${i};"><p></p></span>`
    );
}
barseconds.insertAdjacentHTML("afterbegin",barElements.join(""));
const handhours = document.querySelector('.hand.hours');
const handminutes = document.querySelector('.hand.minutes');
const handseconds = document.querySelector('.hand.seconds');

function getCurrentTime(){
    let date = new Date();
    let currenthours = date.getHours();
    let currentminutes = date.getMinutes();
    let currentseconds = date.getSeconds();
    handseconds.style.transform =`rotate(${currentseconds *6}deg)`;
    handminutes.style.transform =`rotate(${currentminutes *6}deg)`;
    handhours.style.transform =`rotate(${currenthours *30}deg)`;
}
getCurrentTime();
 setInterval(getCurrentTime,1000);//1000 is 1 sec 