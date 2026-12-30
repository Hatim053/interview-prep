const container = document.querySelector(".container");
console.log(container);
let isActive = null;

const faqData = [
    {
        question : "what is your name ?",
        answer : "Hatim",
        id : 1
    },
    {
        question : "What is your age ?",
        answer : 23,
        id : 2
    }
];


function showFaqs() {
    container.innerHTML = "";
faqData.forEach((faqObj) => {
    const faqContainer = document.createElement("div");
    faqContainer.innerHTML = `
      <div class="childcontainer">
            <div class="question">${faqObj?.question} <span class="btn">+</span></div>
            <div class=${isActive === faqObj?.id ? "active" : "inactive"}>${faqObj?.answer}</div>
        </div>
`
const btn = faqContainer.querySelector(".btn");
btn.addEventListener("click" , (e) => {
    console.log("clicked");
    isActive = isActive === faqObj?.id ? null : faqObj?.id;
    console.log(isActive);
    showFaqs();
})
container.appendChild(faqContainer);
})
}


showFaqs();