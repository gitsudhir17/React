import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Page1Content = () => {
  return (
    <div className="py-10 px-18 flex items-center justify-between gap-10 h-[90vh] ">
      <LeftContent/>
      <RightContent/>
        
    </div>
  )
}

export default Page1Content