const imageContainer = document.querySelector(".img-container");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let activeIdx = 0;

const caruaselImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo86kQBY3JyIqkj8f1ML7rC_n8aHQmqeljNRHOpbGtTg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR67aBEggG0tSxav2pcKVwpnpMidEWNX0XAXi7bwWe63U4ZyRGSrMX-T3Mr&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQmUoRyARahVZUGodS3sjHTgKW8QOAdw3AAkTZrtbr9w&s"
];
imageContainer.addEventListener("mouseenter", () => {
    stopCauasel();
});

imageContainer.addEventListener("mouseleave", () => {
    startCaruasel();
});

let intervalRef = null;

function startCaruasel() {
   intervalRef =  setInterval(() => {
    incrementActiveIdx();
   imageContainer.src = caruaselImages[activeIdx];
    } , 1000);
};

function stopCauasel() {
    clearInterval(intervalRef);
}

function incrementActiveIdx() {
    activeIdx = (activeIdx + 1) % caruaselImages.length;
    imageContainer.src = caruaselImages[activeIdx];
}

function decrementActiveIdx() {
    activeIdx = (activeIdx-1 + caruaselImages.length) % caruaselImages.length;
     imageContainer.src = caruaselImages[activeIdx];
}

prevBtn.addEventListener("click" , decrementActiveIdx);
nextBtn.addEventListener("click" , incrementActiveIdx);

startCaruasel();