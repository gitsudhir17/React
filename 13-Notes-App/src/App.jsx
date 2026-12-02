import { useState } from "react";
import {X} from 'lucide-react'


const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')


  const [task, setTask] = useState([])



  const formHandler=(e)=>{
    e.preventDefault();
    const CopyTask=[...task];
    CopyTask.push({
      title:title,
      details:detail,
    });
    setTask(CopyTask)
    console.log(task)
    setTitle('')


    setDetail('')
    
  }

  const deleteTask=(index)=>{
    const copyTask=[...task]
    copyTask.splice(index,1)
    setTask(copyTask)
  }


 
  return (
    <div className="h-screen lg:flex  bg-black text-white overflow-hidden ">
      <form onSubmit={(e) => {
        formHandler(e);
      }} className="flex flex-col lg:w-1/2 items-start gap-5 p-10 font-medium ">


        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/*input title wala field */}
          <input 
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)


          }}

           className="px-5  py-2 w-full border-2 rounded outline-none"
          type="text" placeholder="Enter Notes Heading"
        />

    {   /* Detailed input wala field*/}
          <textarea 

          value={detail}
          onChange={(e)=>{
            setDetail(e.target.value)
          }}
          
          className="px-5 py-2 h-20 w-full  font-medium  border-2 rounded outline-none"
            type="text" placeholder="Enter Notes" />

          <button  className="w-full font-medium active:bg-gray-300 bg-white text-black px-5 py-2 rounded">Add Notes</button>
 
      </form>


      <div className=" p-10 lg:w-1/2 lg:h-full border-l-2 ">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="container  flex flex-wrap gap-5 mt-5 h-full overflow-auto">
         {task.map(function(elem,index){


           return <div key={index} className=" relative h-52 w-52 rounded-2xl bg-cover text-black bg-[url('https://imgs.search.brave.com/ag-KIaco_e6FjsTWdw1i3yFBP1eLYSRFJgERcUnCwf0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzMv/MTM2LzY5Ny9zbWFs/bC9wYXBlci1ub3Rl/LWFuZC1ibGFuay1w/YXBlci1zdGlja3kt/bm90ZXMtaXNvbGF0/ZWQtYmFja2dyb3Vu/ZC1wbmcucG5n')] py-6 px-9 ">

             <button onClick={()=>{
                deleteTask(index)
             }} className='absolute right-6 top-2 p-0.5 bg-red-500 active:scale-95 rounded-full  text-xs text-white'><X strokeWidth={2.5} /></button>
             
          
            <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
            <p>{elem.details}</p>
           </div>
          
         })}


        </div>
      </div>

    </div>
  )
}

export default App