import React from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import {Routes, Route} from 'react-router-dom';
import { useState } from "react";
import BusList from "./components/BusList";
import BusSeats from "./components/BusSeats";
import UserBookings from "./components/UserBookings";
import Wrapper from "./components/Wrapper";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userId, setUserId] = useState(localStorage.getItem('userId'));

  const handleLogin = (token, userId) => {
    setToken(token);
    setUserId(userId);
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userId);
  }

  const handleLogout = () => {
    setToken(null);
    setUserId(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
  }

  return (
    <div>
      <Wrapper handleLogout={handleLogout} token={token}>     
        <Routes>
          <Route path="/" element={<BusList />} />
          <Route path="/buses" element={<BusList />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
          <Route path="/bus/:busId" element={<BusSeats token={token} />} />
          <Route path="/my-bookings" element={<UserBookings token={token} userId={userId} />} />
        </Routes>
      </Wrapper>
    </div>
  )
}

export default App;





// import React from "react";
// import RegisterForm from "./components/RegisterForm";
// import LoginForm from "./components/LoginForm";
// import {Routes, Route} from 'react-router-dom';
// import { useState } from "react";
// import BusList from "./components/BusList";
// import BusSeats from "./components/BusSeats";
// import UserBookings from "./components/UserBookings";
// import Wrapper from "./components/Wrapper";


// const App = () => {
//   const [token, setToken] = useState(localStorage.getItem('token'));
//   const [userId, setUserId] = useState(localStorage.getItem('userId'));

//   const handleLogin = (token, userId)=>{
//     localStorage.setItem('token', token);
//     localStorage.setItem('userId', userId);
//   }

//   const handleLogout = () =>{
//     localStorage.removeItem('token')
//     localStorage.removeItem('userId')
//   }


//   return (
//     <div>
//       <Wrapper handleLogout = {handleLogout} token={token}>     
//       <Routes>
//         <Route path="/" element={<BusList />} />
//         <Route path="/register" element={<RegisterForm />} />
//         <Route path="/login" element={<LoginForm onLogin = {handleLogin}/>} />
//         <Route path="/bus/:busId" element={<BusSeats token={token}/>} />
//         <Route path="/my-bookings" element={<UserBookings token={token} userId={userId}/>} />
//       </Routes>
//       </Wrapper>

//     </div>
//   )
   
// }

// export default App;
