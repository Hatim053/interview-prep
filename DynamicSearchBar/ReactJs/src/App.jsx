import { useEffect, useRef, useState } from "react"


function App() {
 
  const [searchInput , setSearchInput] = useState("");
  const [products , setProducts] = useState([]);
  const timerRef = useRef(null);

  async function getProductData(query) {
    console.log(`Api call made for ${query}`);
  const apiResponse = await fetch(`https://dummyjson.com/products/search?q=${query}`);
  const jsonResponse = await apiResponse.json();
  const products = jsonResponse?.products;
  setProducts(products);
  };

  useEffect(() => {
    if(!searchInput) return;
    if(timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current  =  setTimeout(() => {
    getProductData(searchInput);
    } , 400);

  } , [searchInput]);
  
  return (
    <>
    <input type="text" placeholder="search iphone" onInput={(e) => setSearchInput(e.target.value)} />
    <ul className="suggestionList">
     {products && products.map((productObj) => (
      <div key={productObj?.key}>{productObj?.title}</div>
     ))}
    </ul>
    </>
  )
}

export default App
