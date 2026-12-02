
import Card from './components/Card'




const App = () => {



  const jobs = [
    {
      id: 1,
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_-aa4QAmLM93FQ0PPNQ0kNuxwSr3C84c8GTgI6LotBg&s=10",
      name: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "₹1,800/hr",
      location: "Bengaluru, India"
    },
    {
      id: 2,
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10",
      name: "Amazon",
      datePosted: "2 days ago",
      post: "Software Development Engineer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "₹2,200/hr",
      location: "Hyderabad, India"
    },
    {
      id: 3,
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVdOKfpGS3JenWisQzGSA9LAh4NKwD-StCCB9Xfl26OQ&s=10",
      name: "Meta",
      datePosted: "1 day ago",
      post: "React Developer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "₹1,600/hr",
      location: "Mumbai, India"
    },
    {
      id: 4,
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM2tL_LqE0tXh0tBYRxY0_FnYVAJXw_0ArGg3BGHAByw&s=10",
      name: "Apple",
      datePosted: "3 days ago",
      post: "iOS Software Engineer",
      tag1: "Full-Time",
      tag2: "Senior Level",
      pay: "₹2,500/hr",
      location: "Bengaluru, India"
    },
    {
      id: 5,
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTluh0zSa3EAAkP1U7u2L_Ah9CZqMOlpnd7PtEnhaNoOg&s=10",
      name: "Netflix",
      datePosted: "6 days ago",
      post: "Backend Developer",
      tag1: "Part-Time",
      tag2: "Senior Level",
      pay: "₹2,800/hr",
      location: "Mumbai, India"
    },
    {
      id: 6,
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT886jjZmjyXf-GrWL0pvVT3Psmo-A0Sd2UbPjskOO-_Q&s=10",
      name: "Microsoft",
      datePosted: "4 days ago",
      post: "Java Developer",
      tag1: "Full-Time",
      tag2: "Junior Level",
      pay: "₹1,700/hr",
      location: "Pune, India"
    }];
    
 


  return (
    <div className='parent'>
    
      {jobs.map(function(ele, index){
        
        return <div key={index}>
          <Card companyName={ele.name} img={ele.brandLogo} date={ele.datePosted} designation={ele.post} tag1={ele.tag1} tag2={ele.tag2} pay={ele.pay} location={ele.location} />
        </div>
      })};
    </div>

  
  )
}

export default App