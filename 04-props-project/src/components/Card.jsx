import 'remixicon/fonts/remixicon.css'

const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div>
          <div className="top">
            <img src={props.img} alt="img" />
            <button>Save <i className="ri-bookmark-line"></i></button>
          </div>

          <div className="center">
            <h3>{props.companyName} <span>{props.date}</span></h3>
            <h2>{props.designation}</h2>
            <div className='tag'>
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div>

            <h3>{props.pay}</h3>
            <p>{props.location}</p>
          </div>

          <button>Apply Now</button>
        </div>

      </div>
    </div>
  )
}

export default Card