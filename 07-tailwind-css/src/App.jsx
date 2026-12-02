
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const user = [
    {
      img: "https://plus.unsplash.com/premium_vector-1721995308871-cf3480134ae8?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      about: "Hello! Myself Sudhir Tiwari and I am a software developer",
      review: "Satisfied",
      color:"blue",
    },
    {
      img: "https://plus.unsplash.com/premium_vector-1749740990550-606d79e536bf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      about: "I'm Soumya, and I am a final year student at Lnct",
      review: "UnderServed",
      color:"red",
    },
    {
      img: "https://plus.unsplash.com/premium_vector-1741965732759-4af1a20c5e40?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      about: "Hii I'm someone who is  passionate of coding and enjoying it ",
      review: "Underbanked",
      color:"orange"
    },
    {
      img: "https://plus.unsplash.com/premium_vector-1779180876199-df88760355d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      about: "Hii I'm someone who is  passionate of coding and enjoying it ",
      review: "Frustrating",
      color:"green"
    },
    {
      img: "https://plus.unsplash.com/premium_vector-1742923267856-96497712c3bf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      about: "Hii I'm someone who is  passionate of coding and enjoying it ",
      review: "Underweight",
      color:"violet"
    },

  ]
  return (
    <div >
          <Section1 users={user}/>
          <Section2/>
    </div>
  )
}

export default App