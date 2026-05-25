import './Services.css';
import room from '../assets/bed-svgrepo-com.svg';
import food from '../assets/food-dish-svgrepo-com.svg';
import wifi from '../assets/wifi-svgrepo-com.svg';
import service from '../assets/service-bell-svgrepo-com.svg';

function Services() {
    return (
        <div className="services-wrapper">
            <div className="service-item">
                <img src = {room} alt="room-service" />
                <div className="service-text">
                    <h3>Comfortable Rooms</h3>
                    <p>Relax in our stylish and comfortable rooms.</p>
                </div>
            </div>
            <div className="service-item">
                <img src = {food} alt="food-service" />
                <div className="service-text">
                    <h3>Fine dining</h3>
                    <p>Enjoy our locally and international cuisine.</p>
                </div>
            </div>
            <div className="service-item">
                <img src = {wifi} alt="wifi-service" />
                <div className="service-text">
                    <h3>Free wifi</h3>
                    <p>Stay connected with our high speed internet.</p>
                </div>
            </div>
            <div className="service-item">
                <img src = {service} alt="service-service" />
                <div className="service-text">
                    <h3>Meeting & Events</h3>
                    <p>Perfect space for your meetings and events.</p>
                </div>
            </div>
            <div className="service-item">
                <img src = {room} alt="room-service" />
                <div className="service-text">
                    <h3>24/7 service</h3>
                    <p>We are here for you around the clock.</p>
                </div>
            </div>
        </div>
    );
}
export default Services;