import React from 'react'
import { useState } from 'react'

const App = () => {


  const [num, setNum] = useState({user:"Sudhir" , age:21})

  const [first, setfirst] = useState([10,20,30])

//Destructuring of object 
  const btnClicked=()=>{
  const newnum={...num}
  const firstArr=[...first];
  firstArr[0]=90;
  setfirst(firstArr)
   newnum.user='Abhilasha';

   newnum.age=20;
   setNum(newnum)
  }
  return (
    <div>

      <h1>{num.user},{num.age}</h1>
      <h1>{first}</h1>
      <button onClick={btnClicked}>Click</button>

    </div>
  )
}

export default App