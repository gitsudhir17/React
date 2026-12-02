

const Card = (props) => {
  return (
      <div className='h-full w-70 shrink-0 overflow-hidden relative bg-red-500 rounded-4xl'>
          <img className='h-full w-full object-cover ' src={props.image} alt="" />

          <div className='absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between '>
            <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-2xl font-semibold '>{props.id+1}</h2>
            <div>
                <p className='text-shadow-xs text-xm leading-normal mb-7 text-white'> {props.intro}</p>
           
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-2 rounded-full'>{props.review}</button>
                      <button style={{backgroundColor:props.color}} className=' text-white font-medium px-4 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>

          </div>
          </div>
    </div>
  )
}

export default Card