
import 'remixicon/fonts/remixicon.css'

const Card = (props) => {
  return (
    <div>
        <div className="card">
            <div className="top">
                  <img src={props.image} alt="" />
                
             <div className="tag">
                <div className="left-tag">
                    <h6>{props.for}</h6>
                </div>
                <div className="right-tag">
                          <h6 className="map"><i class="ri-map-2-line"></i></h6>
                          <h6 className="like"><i class="ri-poker-hearts-line"></i></h6>
                </div>
             </div>
        
            </div>
            <div className="center">
                <div className="center-top">
                      <h5 className="rent-pay">$2,500<span>/year</span></h5>
                      <h6 className="rating">⭐ 4.5<span>/5.0</span></h6>
                </div>

                <div className="center-text">
                   <div className='house-info'>
                          <h4>{props.type}</h4>
                          <p>6391 Elgin St. Celina, Delaware 10299</p>
                   </div>
                   <div className="house-ammenities">
                          <h5><i class="ri-hotel-bed-fill"></i>4 bedroom</h5>
                          <h5>3 bathroom</h5>
                    <h5>1 private pool</h5>
                   </div>
                   
                </div>
            </div>
            <div className="bottom">
                <div className="info-container">
                      <div className='user'>
                          <div className="image-container">
                              <img src="https://images.unsplash.com/photo-1649503116494-b07b8f561c21?q=80&w=751&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                          </div>
                          <div className="user-info">
                            <h5>{props.ownerName}</h5>
                            <p>{props.ownerPhone}</p>

                          </div>
                      </div>

                      <button><i class="ri-phone-line"></i></button>
                
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card