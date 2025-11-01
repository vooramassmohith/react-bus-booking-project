import React, {useState, useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./UserBookings.css";

const UserBookings = ({token, userId}) => {
    const [bookings, setBookings] = useState([]);
    const [bookingError, setBookingError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cancellingId, setCancellingId] = useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        const fetchBookings = async () => {
            if (!token || !userId) {
                setLoading(false);
                return;
            }
            try {
                setLoading(true);
                const response = await axios.get(`http://localhost:8000/api/user/${userId}/bookings/`,
                    {
                        headers: {
                            Authorization : `Token ${token}`
                        }
                    }
                )
                console.log("Bookings data received:", response.data);
                setBookings(response.data);
                setBookingError(null);
            } catch (error) {
                console.log("Fetching bookings failed:", error);
                setBookingError(
                    error.response?.data?.message || "Failed to load bookings"
                )
            } finally {
                setLoading(false);
            }
        }
        fetchBookings();
    }, [token, userId]) 

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    const handleExploreBuses = () => {
        navigate('/buses');
    }

    const refreshBookings = () => {
        window.location.reload();
    }

    const handleCancelBooking = async (bookingId, seatId) => {
        if (!window.confirm("Are you sure you want to cancel this booking? This action cannot be undone.")) {
            return;
        }

        try {
            setCancellingId(bookingId);
            

            await axios.patch(`http://localhost:8000/api/seats/${seatId}/`, 
                { is_available: true },
                {
                    headers: {
                        Authorization: `Token ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

 
            await axios.delete(`http://localhost:8000/api/booking/${bookingId}/`, {
                headers: {
                    Authorization: `Token ${token}`
                }
            });

            alert("Booking cancelled successfully!");

            refreshBookings();
            
        } catch (error) {
            console.error("Cancel booking error:", error);
            alert("Failed to cancel booking. Please try again.");
        } finally {
            setCancellingId(null);
        }
    }

    const handleViewTicket = (booking) => {
        const ticketInfo = `
🎫 YOUR BUS TICKET 🎫
─────────────────────
Booking ID: #${booking.id}
Bus: ${booking.bus}
Seat: S${booking.seat?.seat_number || 'N/A'}
Passenger: ${booking.user}
Booking Time: ${formatDate(booking.booking_time)}
Status: ✅ Confirmed

Thank you for choosing our service!
        `;
        alert(ticketInfo);
    }

    if (!token || !userId) {
        return (
            <div className="bookings-container">
                <div className="auth-required">
                    <div className="auth-icon">🔐</div>
                    <h3>Authentication Required</h3>
                    <p>Please log in to view your bookings</p>
                </div>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="bookings-container">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading your bookings...</p>
                </div>
            </div>
        )
    }

    if (bookingError) {
        return (
            <div className="bookings-container">
                <div className="error-state">
                    <div className="error-icon">⚠️</div>
                    <h3>Unable to Load Bookings</h3>
                    <p>{bookingError}</p>
                    <button className="retry-btn" onClick={refreshBookings}>
                        Try Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="bookings-container">
            <div className="bookings-header">
                <h1 className="bookings-title">My Bookings</h1>
                <p className="bookings-subtitle">Manage your bus ticket reservations</p>
                <div className="bookings-count">
                    {bookings.length} {bookings.length === 1 ? 'Booking' : 'Bookings'}
                </div>
            </div>

            {bookings.length === 0 ? (
                <div className="no-bookings">
                    <div className="no-bookings-icon">🎫</div>
                    <h3>No Bookings Yet</h3>
                    <p>You haven't made any bookings yet. Start by exploring available buses!</p>
                    <button className="explore-btn" onClick={handleExploreBuses}>
                        Explore Buses
                    </button>
                </div>
            ) : (
                <div className="bookings-grid">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="booking-card">
                            <div className="booking-header">
                                <div className="booking-id">Booking #{booking.id}</div>
                                <div className="booking-status confirmed">Confirmed</div>
                            </div>
                            
                            <div className="booking-details">
                                <div className="detail-row">
                                    <div className="detail-item">
                                        <span className="detail-label">Bus Name</span>
                                        <span className="detail-value">{booking.bus}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Seat Number</span>
                                        <span className="detail-value seat-number">
                                            S{booking.seat?.seat_number || 'N/A'}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="detail-row">
                                    <div className="detail-item">
                                        <span className="detail-label">Booked By</span>
                                        <span className="detail-value">{booking.user}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Booking Time</span>
                                        <span className="detail-value time">
                                            {formatDate(booking.booking_time)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="booking-actions">
                                <button 
                                    className="action-btn view-ticket"
                                    onClick={() => handleViewTicket(booking)}
                                >
                                    View Ticket
                                </button>
                                <button 
                                    className="action-btn cancel-booking"
                                    onClick={() => handleCancelBooking(booking.id, booking.seat.id)}
                                    disabled={cancellingId === booking.id}
                                >
                                    {cancellingId === booking.id ? "Cancelling..." : "Cancel Booking"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )  
}

export default UserBookings;