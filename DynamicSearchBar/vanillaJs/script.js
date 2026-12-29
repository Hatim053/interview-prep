const searchInput = document.getElementById("search-input");
const suggestionList = document.getElementById("suggestion-list");
console.log(searchInput);





async function getProductData(query) {
    console.log(`Api Call made for ${query}`);
    try {
        const apiResponse = await fetch(`https://dummyjson.com/products/search?q=${query}`);
        const jsonResponse = await apiResponse.json();
        const products = jsonResponse?.products;
        displayData(products);
    } catch (error) {
        console.log("something went wrong");
    }

}


function debounce(timeInMs , fn) {
 let timerRef;
    return (query) => { 
        clearTimeout(timerRef);
   timerRef =   setTimeout(() => {
        fn(query);
    } , timeInMs);
    }
}



function displayData(data) {
    // data = [{}];
    suggestionList.innerHTML = "";
    data.forEach((productObj) => {
    const suggestion = document.createElement("li");
    suggestion.innerText = productObj?.title;
    suggestionList.appendChild(suggestion);
    });
} 

const debounceSearchCall = debounce(400 , getProductData);


searchInput.addEventListener("input" , (e) => {
   const query = e.target.value.trim();
   if(!query) return;
   debounceSearchCall(query);
});