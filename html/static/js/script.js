alert("Привет! Добро пожаловать в базу данных FORSAKEN!");

function changeColor() {
    let title = document.querySelector("h1");
    if (title.style.color === "blue") {
        title.style.color = "#ff4444";
    } else {
        title.style.color = "blue";
    }
}

function makeBig() {
    let pic = document.getElementById("mainImage");
    pic.style.transform = "scale(1.5) rotate(10deg)"; // Увеличить и повернуть
}

function makeNormal() {
    let pic = document.getElementById("mainImage");
    pic.style.transform = "scale(1) rotate(0deg)";
}

function sayName(heroName) {
    alert("Ты выбрал героя: " + heroName + "!");
}

function toggleTheme() {
    let body = document.body;
    if (body.style.backgroundColor === "white") {
        body.style.backgroundColor = "#1a1a1a";
        body.style.color = "white";
    } else {
        body.style.backgroundColor = "white";
        body.style.color = "black";
    }
}