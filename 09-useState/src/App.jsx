import React from 'react'
import { useState } from 'react'


const App = () => {


 const [username, setUsername] = useState("Sudhir");
 const [age, setAge] = useState(21)

 
  function changeNum(){
    setUsername("Abhilasha")
    setAge(20)
  }
  
  return (
    <div>
      <h1>Value of age is {age} <br /> value of user is {username} </h1>
      <button onClick={changeNum}>Click</button>
     

    </div>
  )
}

export default App