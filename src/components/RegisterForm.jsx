import React, {useState} from "react";
import axios from "axios";
import "./RegisterForm.css";

const RegisterForm = () => {
    const [form, setForm]= useState({
        username: '', email: '', password: ''
    })
    const [ message, setMessage ] = useState('');

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8000/api/register/', form);
            setMessage('Registration successful!');
        } catch (error) {
            setMessage('Registration failed' + (error.response?.data?.username || error.message));
        }
    }    

    return (
        <div className="register-container">
            <div className="register-card">
                <div className="register-header">
                    <h2 className="register-title">Create Your Account</h2>
                    <p className="register-subtitle">Join our bus booking platform</p>
                </div>
                
                <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-fields">
                        <div className="form-group">
                            <label className="form-label">Username</label>
                            <input 
                                type="text" 
                                name="username" 
                                value={form.username} 
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Enter your username"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input 
                                type="email" 
                                name="email" 
                                value={form.email}  
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input 
                                type="password" 
                                name="password" 
                                value={form.password} 
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Create a password"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="submit-button">
                        Create Account
                    </button>

                    {message && (
                        <div className={`message-container ${message.includes('successful') ? 'message-success' : 'message-error'}`}>
                            <p className="message-text">{message}</p>
                        </div>
                    )}

                    <div className="login-link">
                        <p>Already have an account? 
                            <a href="/login" className="link-text">Sign in</a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RegisterForm;


// import React, {useState} from "react";
// import axios from "axios";

// const RegisterForm = () => {
//     const [form, setForm]= useState({
//         username: '', email: '', password: ''
//     })
//     const [ message, setMessage ] = useState('');

//     const handleChange = (e) => {
//         setForm({...form, [e.target.name]: e.target.value})
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             await axios.post('http://localhost:8000/api/register/', form);
//             setMessage('Registration successful!');
//         } catch (error) {
//             setMessage('Registration failed', + (error.response?.data?.username || error.message));

//         }
//       }    
//   return (
//     <div>
//         <form onSubmit={handleSubmit} >
//           <div> 
//             <label>Username</label>
//             <input type="text" name="username" value={form.username} onChange={handleChange}/><br />
//             <label>Email</label>
//             <input type="email" name="email" value={form.email}  onChange={handleChange}/><br />
//             <label>Password</label>
//             <input type="password" name="password" value={form.password} onChange={handleChange}/><br />
//             <button type="submit">Register</button>
//             {message && <p>{message}</p>}
//           </div>
//         </form>
//     </div>
//   )
   
// }

// export default RegisterForm;