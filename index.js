const btnEl = document.getElementById("btn");
const jokeEl = document.getElementById("joke");


async function getJoke() {
try {
jokeEl.innerText = "Loading...";
btnEl.disabled = true;
btnEl.innerText = "Loading...";


const response = await fetch("https://icanhazdadjoke.com/", {
headers: { "Accept": "application/json" }
});


const data = await response.json();


btnEl.disabled = false;
btnEl.innerText = "Tell me a joke";
jokeEl.innerText = data.joke;
} catch (error) {
jokeEl.innerText = "Error loading joke, try again!";
btnEl.disabled = false;
btnEl.innerText = "Tell me a joke";
}
}


btnEl.addEventListener("click", getJoke);