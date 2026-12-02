import React, { useState } from 'react'

const App = () => {




  const [count, setCount] = useState(0);

  function IncrementCount(){
        setCount(count+1)
  }


  function DecrementCount(){
       setCount(count-1)
  }
  return (
    <div>
      <div><h1>{count}</h1></div>

      <button onClick={IncrementCount}>Increase</button>
      <button onClick={DecrementCount}>Decrease</button>
      
    </div>
  )
}

export default App