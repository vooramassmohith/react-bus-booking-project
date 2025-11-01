import React from "react"
import { Link } from "react-router-dom"
import "./Wrapper.css"

const Wrapper = ({token, handleLogout, children}) => {

    const logout = () => {
        handleLogout()
    }

    return (
        <div className="wrapper-container">
            <nav className="navbar">
                <div className="nav-container">
                    <Link to="/" className="nav-logo">
                        🚌 FLY BUS-BOOKING
                    </Link>
                    
                    <div className="nav-menu">
                        <Link to="/buses" className="nav-link">
                            Browse Buses
                        </Link>
                        
                        {token ? (
                            <>
                                <Link to="/my-bookings" className="nav-link">
                                    My Bookings
                                </Link>
                                <button onClick={logout} className="logout-btn">
                                    <span className="btn-text">Logout</span>
                                    <span className="btn-icon">🚪</span>
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="login-btn">
                                <span className="btn-text">Login</span>
                                <span className="btn-icon">🔑</span>
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            <main className="main-content">
                {children}
            </main>

            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>🚌 BusBooking</h3>
                        <p>Your trusted partner for comfortable and reliable bus travel experiences.</p>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <Link to="/buses" className="footer-link">Browse Buses</Link>
                        {token && <Link to="/my-bookings" className="footer-link">My Bookings</Link>}
                        <Link to="/login" className="footer-link">Login</Link>
                    </div>
                    
                    <div className="footer-section">
                        <h4>Contact Info</h4>
                        <p>📞 +91-9390031471</p>
                        <p>✉️ voorandoorimohith@gmail.com</p>
                        <p>📍 Bangalore</p>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <p>&copy; 2025 BusBooking. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

export default Wrapper;


















// import React from "react"
// import { Link } from "react-router-dom"


// const Wrapper = ({token, handleLogout, children}) =>{

//     const logout = () =>{
//         handleLogout()
//     }

//     return (
//         <div>
//             {token ? (
//                     <button onClick={logout}>Logout</button>


//             ) :
//              <Link to="/login">
//                     <button>Login</button>
//                 </Link>
//                 }
//            <main>{children}</main>
           
//         </div>
//     )
// }

// export default Wrapper