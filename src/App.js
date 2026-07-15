import React, {useEffect, useState  } from 'react';
import './style.css';

//Plan -UI > state> fetchdata useeefect > check in console> then display in UI> then css 

export default function App() {
  const [input, setInput ] = useState("");
  const [result, setResult ] = useState([]);
  // const[showresult, setshowResult] = useState("")

  const fetchData = async()=>{
    console.log("api called");
   const data = await fetch("https://dummyjson.com/recipes/search?q=" + input);
   const response = await data.json();
   setResult(response?.recipes)
   console.log(response)



  }
  useEffect(()=>{
   
    fetchData()
  },[input])
  return (
    <div className ="App">
      <h1>Autocomplete Typeahead</h1>
     <input type ="text" className="input-container" value ={input} onChange = {(e)=>setInput(e.target.value)}
       />
       <div className ="result-conatainer">
         {result.map((r)=><span className ="result" key={r.id}>{r.name}</span>)}
         </div>
    </div>
  );
}