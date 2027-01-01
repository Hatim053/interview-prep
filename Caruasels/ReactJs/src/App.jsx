import { useEffect, useRef, useState } from "react";

const caruaselImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo86kQBY3JyIqkj8f1ML7rC_n8aHQmqeljNRHOpbGtTg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR67aBEggG0tSxav2pcKVwpnpMidEWNX0XAXi7bwWe63U4ZyRGSrMX-T3Mr&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQmUoRyARahVZUGodS3sjHTgKW8QOAdw3AAkTZrtbr9w&s"
];

function App() {

  const [activeIdx , setActiveIdx] = useState(0);
  const intervalRef = useRef(null);
  const [isCarauselActive , setIsCarauselActive] = useState(true); 

  function prev() {
   setActiveIdx((activeIdx) => (activeIdx-1 + caruaselImages.length) % caruaselImages.length);
  }
  function next() {
    setActiveIdx((activeIdx) => (activeIdx + 1) % caruaselImages.length);
  }


  useEffect(() => {
  if(!isCarauselActive) {
   clearInterval(intervalRef.current)
    return;
  }
  intervalRef.current =   setInterval(() => {
      next();
    }, 1000);

    return () => {
      clearInterval(intervalRef.current)
    }
  } , [isCarauselActive]);



  return (
    <>
    <div className="container">
      <div className="prev" onMouseEnter={() => setIsCarauselActive(!isCarauselActive)}>prev</div>
      <img className="img" src={caruaselImages[activeIdx]} alt="" />
      <div className="next" onMouseLeave={() => setIsCarauselActive(!isCarauselActive)}>next</div>
    </div>
    </>
  )
}

export default App
