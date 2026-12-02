
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  console.log(props)
  return (
    <div className='flex items-center justify-between gap-10 py-10 px-18 h-[90vh] '>

      <LeftContent/>
      <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content