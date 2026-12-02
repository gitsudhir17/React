

const app = () => {
  return (
    //as we are not allowed to return multiple things in a single return statement , so in order to return multiple thing we use an empty tags which is allowed in react to fragements the things or the component
<> 

<div id="first">
  <h1 className="child1">Hello</h1>
  <div className="child2">Hello</div>
</div>
<div id="second"></div>

</>

  )
 
}

export default app