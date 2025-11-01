import React, {useState, useEffect} from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./BusSeats.css";

const BusSeats = ({token}) => {
    const [bus, setBus] = useState(null);
    const [seats, setSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [bookingLoading, setBookingLoading] = useState(false);
    
    const {busId} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        const fetchBusDetails = async () => {
            try {
                setLoading(true);
                const response = await axios(`http://localhost:8000/api/busses/${busId}`);
                console.log("Bus data:", response.data);
                console.log("Seats data:", response.data.seats);
                

                const sortedSeats = (response.data.seats || []).sort((a, b) => {
                    return a.seat_number - b.seat_number;
                });
                
                setBus(response.data);
                setSeats(sortedSeats);
            } catch (error) {
                console.error("Error fetching bus details:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchBusDetails();
    }, [busId])

    const handleSeatClick = (seat) => {
        console.log("Seat clicked - Available:", seat.is_available);
        if (!seat.is_available) {
            alert("This seat is already booked!");
            return;
        }
        setSelectedSeat(seat.id);
    }

    const handleBook = async() => {
        if (!selectedSeat) {
            alert("Please select a seat first!");
            return;
        }

        if (!token) {
            alert("Please login to book a seat");
            navigate('/login');
            return;
        }

        try {
            setBookingLoading(true);
            const response = await axios.post("http://localhost:8000/api/booking/",
                {seat: selectedSeat},
                {
                    headers: {
                        Authorization: `Token ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            )
            alert("Seat booked successfully!");
            
            setSeats((prevSeats)=>
                prevSeats.map((seat)=>
                    seat.id === selectedSeat ? { ...seat, is_available: false } : seat
                )
            )
            
            setSelectedSeat(null);
            
        } catch (error) {
            console.error("Booking error:", error);
            if (error.response?.status === 400) {
                alert(`Booking failed: ${error.response.data.error}`);
            } else {
                alert("Booking failed. Please try again.");
            }
        } finally {
            setBookingLoading(false);
        }
    }


    const getSeatRows = () => {
        const rows = [];
        for (let i = 0; i < seats.length; i += 4) {
            const row = seats.slice(i, i + 4);
            rows.push(row);
        }
        return rows;
    }

    const seatRows = getSeatRows();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading bus details...</p>
            </div>
        )
    }

    return (
        <div className="bus-seats-container">
            {bus && (
                <div className="bus-details-card">
                    <div className="bus-header">
                        <h1 className="bus-name">{bus.bus_name}</h1>
                        <div className="bus-number">{bus.bus_number}</div>
                    </div>
                    
                    <div className="route-info">
                        <div className="route-section">
                            <div className="city origin">{bus.origin}</div>
                            <div className="time">{bus.departure_time}</div>
                        </div>
                        
                        <div className="route-arrow">→</div>
                        
                        <div className="route-section">
                            <div className="city destination">{bus.destination}</div>
                            <div className="time">{bus.arrival_time}</div>
                        </div>
                    </div>

                    <div className="bus-meta">
                        <div className="meta-item">
                            <span className="meta-label">Total Seats:</span>
                            <span className="meta-value">{bus.no_of_seats}</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">Price:</span>
                            <span className="meta-value price">₹{bus.price}</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">Features:</span>
                            <span className="meta-value features">{bus.features}</span>
                        </div>
                    </div>

                    {/* Seat Status Info */}
                    <div className="seat-status-info">
                        <p>Available Seats: <strong>{seats.filter(s => s.is_available).length}</strong> | 
                           Booked Seats: <strong>{seats.filter(s => !s.is_available).length}</strong></p>
                    </div>
                </div>
            )}

            <div className="seats-section">
                <h2 className="seats-title">Select Your Seat</h2>
                
                {selectedSeat && (
                    <div className="booking-confirmation">
                        <p>You have selected <strong>Seat S{seats.find(s => s.id === selectedSeat)?.seat_number}</strong></p>
                        <button 
                            className="confirm-booking-btn" 
                            onClick={handleBook}
                            disabled={bookingLoading}
                        >
                            {bookingLoading ? "Booking..." : "Confirm Booking"}
                        </button>
                    </div>
                )}

                <div className="seats-legend">
                    <div className="legend-item">
                        <div className="seat-sample available"></div>
                        <span>Available</span>
                    </div>
                    <div className="legend-item">
                        <div className="seat-sample selected"></div>
                        <span>Selected</span>
                    </div>
                    <div className="legend-item">
                        <div className="seat-sample booked"></div>
                        <span>Booked</span>
                    </div>
                </div>

                {/* Bus Layout */}
                <div className="bus-layout">
                    <div className="bus-front">
                        <div className="driver-cabin">🚗 Driver</div>
                    </div>
                    
                    <div className="seats-container">
                        {seatRows.map((row, rowIndex) => (
                            <div key={rowIndex} className="seat-row">
                                {/* Left Side Seats (2 seats) */}
                                <div className="seat-side left-side">
                                    {row.slice(0, 2).map((seat) => (
                                        <button 
                                            key={seat.id}
                                            onClick={() => handleSeatClick(seat)}
                                            className={`seat-button ${
                                                seat.is_available === false ? 'booked' : 
                                                selectedSeat === seat.id ? 'selected' : 'available'
                                            }`}
                                            disabled={seat.is_available === false}
                                        >
                                            <span className="seat-number">S{seat.seat_number}</span>
                                            <span className="seat-status">
                                                {seat.is_available === false ? 'Booked' : 
                                                 selectedSeat === seat.id ? 'Selected' : 'Available'}
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                {/* Aisle */}
                                <div className="aisle"></div>

                                {/* Right Side Seats (2 seats) */}
                                <div className="seat-side right-side">
                                    {row.slice(2, 4).map((seat) => (
                                        <button 
                                            key={seat.id}
                                            onClick={() => handleSeatClick(seat)}
                                            className={`seat-button ${
                                                seat.is_available === false ? 'booked' : 
                                                selectedSeat === seat.id ? 'selected' : 'available'
                                            }`}
                                            disabled={seat.is_available === false}
                                        >
                                            <span className="seat-number">S{seat.seat_number}</span>
                                            <span className="seat-status">
                                                {seat.is_available === false ? 'Booked' : 
                                                 selectedSeat === seat.id ? 'Selected' : 'Available'}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="bus-back">
                        <div className="back-indicator">🚌 Back</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BusSeats;