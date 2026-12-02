import Card from "./Card"
import Landing from "./Landing"
import Navbar from "./Navbar"


const Section1 = () => {
  return (
    <div className="h-full w-full bg-black text-white overflow-hidden p-4 ">
        <Navbar/>
        <Landing/>
        <Card/>
       
    </div>
  )
}

export default Section1