
import './App.css'
import { useState } from 'react';

function App() {

  const[firstName, setFirstName]=useState("");
  const[lastName,setLastName]=useState("");

  console.log(firstName);
  console.log(lastName);

  function changeFirstHandler(event){
    // console.log("Printing first name")
    // console.log(event.target.value);
    setFirstName(event.target.value);
  }
  function changeLastHandler(event){
    // console.log("Printing last name")
    // console.log(event.target.value);
    setLastName(event.target.value);
  }



  return (
    <div>
<form> 

  <input
  type="text"
  placeholder='first name'
  onChange={changeFirstHandler} 
  />
  <br/>
  <br></br>
  <input
  type="text"
  placeholder='last name'
  onChange={changeLastHandler} 
  />


</form>
    </ div>
  );
}

export default App