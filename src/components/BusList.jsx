import React, {useState, useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./BusList.css";

const BusList = () => {
    const [buses, setBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(()=>{
        const fetchBuses = async () => {
            try {
                setLoading(true);
                const response = await axios.get("http://localhost:8000/api/busses/");
                setBuses(response.data);
            } catch (error) {
                console.error("Error fetching buses:", error);
            } finally {
                setLoading(false);
            }
        } 
        fetchBuses();   
    },[])    

    const handleViewSeats = (id) => {
        navigate(`/bus/${id}`)
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading buses...</p>
            </div>
        )
    }

    return (
        <div className="bus-list-container">
            <div className="bus-list-header">
                <h1 className="page-title">Available Buses</h1>
                <p className="page-subtitle">Choose your preferred bus and book seats</p>
            </div>

            <div className="buses-grid">
                {buses.map((bus) => (
                    <div key={bus.id} className="bus-card">
                        <div className="bus-card-header">
                            <div className="bus-name-number">
                                <h3 className="bus-name">{bus.bus_name}</h3>
                                <span className="bus-number">{bus.bus_number}</span>
                            </div>
                            <div className="price-tag">₹{bus.price}</div>
                        </div>

                        <div className="route-section">
                            <div className="route-info">
                                <div className="location origin">
                                    <span className="city">{bus.origin}</span>
                                    <span className="time">{bus.departure_time}</span>
                                </div>
                                
                                <div className="route-divider">
                                    <div className="route-line"></div>
                                    <div className="route-arrow">→</div>
                                </div>
                                
                                <div className="location destination">
                                    <span className="city">{bus.destination}</span>
                                    <span className="time">{bus.arrival_time}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bus-details">
                            <div className="detail-item">
                                <span className="detail-label">Seats Available:</span>
                                <span className="detail-value">{bus.no_of_seats}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Features:</span>
                                <span className="detail-value features">{bus.features}</span>
                            </div>
                        </div>

                        <button 
                            className="view-seats-btn"
                            onClick={() => handleViewSeats(bus.id)}
                        >
                            View Available Seats
                            <span className="btn-arrow">→</span>
                        </button>
                    </div>
                ))}
            </div>

            {buses.length === 0 && (
                <div className="no-buses">
                    <div className="no-buses-icon">🚌</div>
                    <h3>No Buses Available</h3>
                    <p>Please check back later for available buses</p>
                </div>
            )}
        </div>
    )
}

export default BusList;








// import React,{useState, useEffect} from "react";
// import axios from "axios";
// // import { build } from "vite";
// import { useNavigate } from "react-router-dom";

// const BusList = () => {
//     const [buses, setBuses] = useState([]);

//     const navigate = useNavigate();

// useEffect(()=>{
//     const fetchBuses = async () => {
//         try {
//             const response = await axios.get("http://localhost:8000/api/busses/");
//             setBuses(response.data);
//         } catch (error) {
//             console.error("Error fetching buses:", error);
//         }
//     } 
//     fetchBuses();   
// },[])    

// const handleViewSeats = (id) => {
//     navigate(`/bus/${id}`)
// }

//     return (
//         <div>
//             {buses.map((item) => {
//                 return (
//                     <div key={item.id}>
//                        <div>Bus name: {item.bus_name}</div>
//                        <div>Bus number: {item.bus_number}</div>
//                        <div>Origin: {item.origin}</div>
//                        <div>Destination: {item.destination}</div>
//                        <div>Features: {item.features}</div>
//                        <div>Departure Time: {item.departure_time}</div>
//                        <div>Arrival Time: {item.arrival_time}</div>
//                        <div>no. of Seats: {item.no_of_seats}</div>
//                        <div>Price: {item.price}</div>
//                        <button onClick={()=>handleViewSeats(item.id)}>View Seats</button>
//                        <hr />
//                     </div>

//                 )
//             })}

//         </div>
//     )
// }

// export default BusList;