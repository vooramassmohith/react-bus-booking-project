import React, {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./LoginForm.css";

const LoginForm = ({onLogin}) => {
    const [form, setForm] = useState({
        username: '', password: ''
    })
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {   
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:8000/api/login/', form);
            setMessage('Login successful!');

            if(onLogin){
                onLogin(response.data.token, response.data.user_id);
            }

            setTimeout(() => {
                navigate('/buses');
            }, 1000);

        } catch (error) {
            setMessage('Login failed: ' + (error.response?.data?.message || error.message));
        }
    }  
        
    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h2 className="login-title">Welcome Back</h2>
                    <p className="login-subtitle">Sign in to your bus booking account</p>
                </div>
                
                <form onSubmit={handleSubmit} className="login-form">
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
                            <label className="form-label">Password</label>
                            <input 
                                type="password" 
                                name="password" 
                                value={form.password} 
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="login-button">
                        Sign In
                    </button>

                    {message && (
                        <div className={`message-container ${message.includes('successful') ? 'message-success' : 'message-error'}`}>
                            <p className="message-text">{message}</p>
                        </div>
                    )}

                    <div className="register-link">
                        <p>Don't have an account? 
                            <a href="/register" className="link-text">Create account</a>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginForm;


// import React, {useState} from "react";
// import axios from "axios";

// const LoginForm = ({onLogin}) => {
//     const [form, setForm]= useState({
//         username: '', password: ''
//     })
//     const [ message, setMessage ] = useState('');

//     const handleChange = (e) => {
//         setForm({
//             ...form,
//             [e.target.name]: e.target.value
//         })
//     }

    
// const handleSubmit = async (e) => {   
//     e.preventDefault()
//     try {
//         const response = await axios.post('http://localhost:8000/api/login/', form);
//         setMessage('Login successful!');

//         if(onLogin){
//             onLogin(response.data.token, response.data.user_id);
//         }

//     } catch (error) {
//         setMessage('Login failed')
        
//     }
// }  
        
       
//   return (
//     <div>
//         <form onSubmit={handleSubmit} >
//           <div> 
//             <label>Username</label>
//             <input type="text" name="username" value={form.username} onChange={handleChange}/><br />
//             <label>Password</label>
//             <input type="password" name="password" value={form.password} onChange={handleChange}/><br />
//             <button type="submit">Login</button>
//             {message && <p>{message}</p>}
//           </div>
//         </form>
//     </div>
//   )
   
// }

// export default LoginForm;