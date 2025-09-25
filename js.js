// let title = document.querySelector('.title');
// let ull = document.querySelector('ul');
// let buttonn = document.querySelector('.button');

// window.onload = function(){
//     if(window.navigator.onLine){
//         online();
//     } else {
//         offline();
//     }
// }
// window.addEventListener("online", online);
// window.addEventListener("offline", offline); 


// function online(){
//     title.innerHTML = "Online Now";
//     title.style.color = 'green';
//     ull.classList.add('hide');
//     buttonn.classList.add('hide');
// }

// function offline(){
//     title.innerHTML = "Offline Now";
//     title.style.color = '#666';
//     ull.classList.remove('hide');
//     buttonn.classList.remove('hide');
// }
let title = document.querySelector('.title');
let ull = document.querySelector('ul');
let buttonn = document.querySelector('.button');

function online(){
 title.innerHTML = "Online Now";
 title.style.color = 'green';
 ull.classList.add('hide');
 buttonn.classList.add('hide');
}

function offline(){
 title.innerHTML = "Offline Now";
 title.style.color = 'red';
 ull.classList.remove('hide');
 buttonn.classList.remove('hide');
}

async function checkInternet() {
 try {
 const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {cache: "no-store"});
 if (response.ok) {
 online();
 } else {
 offline();
 }
 } catch (error) {
 offline();
 }
}
buttonn.addEventListener("click", checkInternet);
window.onload = checkInternet;
setInterval(checkInternet, 5000);