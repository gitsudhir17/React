import Cards from "./components/Cards"

//Data can only be passed through parent to it child (using props)
const App = () => {
  return (
    <div className="parent">
      <Cards user="Sid" bio="He is a software developer and currently enrolled in Btech"/>
      <Cards user="Abhilasha"/>
      <Cards user="Khushi"/>
      <Cards user="sudhir"/>
    </div>
  )
}

export default App