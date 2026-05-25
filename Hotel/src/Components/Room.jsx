
import DeluxeRoom from "../assets/delux.jpg"
import ExclusiveRoom from "../assets/exclusive.jpg"
import DoubleBedRoom from "../assets/double.jpg"

import "./Room.css"

export default function Room(){

const rooms = [
    {
        id: 1,
        name:"Deluxe Room",
        description:"Experience luxury and comfort in our Deluxe Room, featuring elegant decor, a plush king-size bed, and modern amenities for a memorable stay.",
        price: "$150 per night",
        image: DeluxeRoom
    },
    {
        id: 2,
        name:"Exclusive Room",
        description:"Indulge in exclusivity with our Exclusive Room, offering a blend of sophistication and comfort, complete with premium furnishings and personalized service.",
        price: "$200 per night",
        image: ExclusiveRoom
    },
    {
        id: 3,
        name:"Double Bed Room",
        description:"Enjoy a cozy and inviting atmosphere in our Double Bed Room, perfect for friends or family, featuring two comfortable beds and essential amenities.",
        price: "$120 per night",
        image: DoubleBedRoom
    }
]


    return(
        <div className="room-container">
            <div className="room-header">
                <h3>Our Rooms</h3>
                <h2>Find your perfect stay</h2>
            </div>

            <div className="room-list">
                {rooms.map((room) => (
                    <div key={room.id} className="room-card">
                        <img src={room.image} alt={room.name} />
                        <h4>{room.name}</h4>
                        <p>{room.description}</p>
                        <span>{room.price}</span>
                        <button> &gt; </button>
                    </div>
                ))}
            </div>    
            


            
        
        
        </div>
    )

}