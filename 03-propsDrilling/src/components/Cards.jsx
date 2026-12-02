

const Cards = (props) => {
    console.log(props)
  return (
    <div>
          <div className="card">
              <img src="https://images.unsplash.com/photo-1783276506998-c5032a2fc914?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />

              <h1>{props.user}</h1>
              <p>{props.bio}</p>
              <button>View profile</button>

          </div>
    </div>
  )
}

export default Cards