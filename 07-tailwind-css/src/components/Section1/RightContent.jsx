
import Card from './Card'

const RightContent = (props) => {
  console.log()

    
  return (
    <div id="right" className="flex flex-nowrap justify-between gap-5 h-full w-2/3 p-4 overflow-x-auto rounded-5xl">
         {props.users.map(function(ele, index){
          return <Card key={index} id={index} image={ele.img} intro={ele.about} review={ele.review} color={ele.color} />

         })}
         
    </div>
  )
}

export default RightContent