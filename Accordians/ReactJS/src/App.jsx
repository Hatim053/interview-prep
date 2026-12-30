import { useState } from "react";

const faqArray = [{
  id : 1,
    question : "what is your name ?",
    answer : "My Name Is Hatim",
    isActive : true
  } , {
    id : 2,
    question : "what is your age ?",
    answer : "My Age is 23",
    isActive : false
  }];
function App() {
  const [faq , setFaq] = useState(faqArray);

  function toggle(id) {
    faqArray.forEach((faqObj) => {
      if(faqObj?.id === id) {
        faqObj.isActive = !faqObj?.isActive;
        setFaq([...faqArray]);
        return;
      }
    })
  }

  return (
    <>
    {faq && faq.map((faqObj) => (
     <div>
       <div>{faqObj?.question} <span onClick={(e) => {toggle(faqObj?.id)}}>{faqObj.isActive ? "-" : "+"}</span></div>
       {faqObj?.isActive && <div>{faqObj?.answer}</div>}
     </div>
    ))}
    </>
  )
}

export default App;
