import React, { useState } from 'react'

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    
    const isValidEmail = (email) => {
    // Simple regex for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
    };

    const handleLoginSubmit = (e) => {
        e.preventDefault();

        if(!email || !password){
            alert('All field are required.');
            return
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        if(password.length < 8){
            alert('Password must be 8 characters long.');
        }
    }
    return (
        <div className='container'>
            <div className='form-container'>
                <div className='form-toggle'>
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}>SignUp</button>
                </div>
                {isLogin ? <>
                    <div className='form'>
                        <h2>Login Form</h2>
                        <input
                            type='email'
                            placeholder='Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type='password'
                            placeholder='Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <a href='#'>Forgot Password</a>
                        <button onClick={handleLoginSubmit}>Login</button>
                        <p>Not a member? <a href='#' onClick={() => setIsLogin(false)}>SignUp now</a></p>
                    </div>
                </> : <>
                    <div className='form'>
                        <h2>SignUp Form</h2>
                        <input type='email' placeholder='Email' />
                        <input type='password' placeholder='Password' />
                        <input type='password' placeholder='Confirm Password' />
                        <button>SignUp</button>
                    </div>
                </>}
            </div>
        </div>
    )
}
