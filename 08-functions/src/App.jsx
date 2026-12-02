
//Method -1
// import React from 'react'

// const App = () => {

//   const btnClicked=()=>{
//      console.log("button is clicked");
     
//   }
//   return (
//     <div>

//       <h1>Sudhir Tiwari</h1>
//       <button onClick={btnClicked} >Change user</button>

//     </div>
//   )
// }

// export default App

//Method-2 
// import React from 'react'

// const App = () => {

// const onChange=(elem)=>{
//   console.log(elem.target.value);
  
// }


  
  
//   return (
//     <div>
//       <input onChange={onChange} type="text"  placeholder='Enter name'/>
//     </div>
//   )
// }

// export default App


import React from 'react'

const App = () => {

  const mousePoint=()=>{
    console.log("page scrolling...")

  }
  return (
    <div onWheel={(elem)=>{
      console.log(elem.deltaY)
    }}>
      <div className="page1"> </div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
   
  )
}

export default App