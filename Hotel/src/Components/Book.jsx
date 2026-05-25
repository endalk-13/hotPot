import "./Book.css";

export default function Book(){
    
    return(
        <div className="book-wrapper">
            
            <div className="check-in">
                <label className="checkinout">check-in</label>
                <input type="date" className="book-input" placeholder="Check-in Date"/>
            </div>
            
            <div className="check-out">
                <label className="checkinout">check-out</label>
                <input type="date" className="book-input" placeholder="Check-out Date"/>
            </div>

            <div className="guests">
                <label className="guest-label">guests</label>
                <input type="number" className="guest-amount" min="1" max="10"/>
                <select className="guest-type">
                    <option value="Adult" class-name="book-option">Adult</option>
                    <option value="Child" class-name="book-option">Child</option>
                </select>
            </div>

            <button className="book-btn">check availability</button>
        </div>
    )
}