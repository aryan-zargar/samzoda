import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AuthComponent = () => {

  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({ username: '', password: '' });
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState('');
  localStorage.setItem("theme","light")
  useEffect(() => {
    // Check if user is already logged in
    const username = localStorage.getItem('username');
    if (username) {
      setLoggedIn(true);
    }
  }, []);

  const handleLogin = async () => {
    try {
      const response = await axios.get(`http://localhost:8184/users?username=${loginData.username}&password=${loginData.password}`);
      const ss = response.data[0].username;
      localStorage.setItem('username', ss);
      setLoggedIn(true);
      window.location.href = '../../'; // Redirect after login
    } catch (error) {
      setError('نام کاربری یا رمز عبور اشتباه میباشد');
      setTimeout(() => {
        setError('')
      }, 3000);
    }
  };

  const handleRegister = async () => {
    try {
      // Check if the username already exists
      const usernameExists = await axios.get(`http://localhost:8184/users?username=${loginData.username}`);
      
      if (usernameExists.data.length > 0) {
        alert('این نام کاربی قبلا انتخاب شده نام دیگری انتخاب کن!');
        return; // Stop the registration process
      }
  
      // Continue with registration if username doesn't exist
      const response = await axios.post('http://localhost:8184/users', loginData);
      const response2 = await axios.get(`http://localhost:8184/users?username=${loginData.username}`);
      const ss = response2.data[0].username;
      localStorage.setItem('username', ss);
      setLoggedIn(true);
      window.location.href = '../../'; // Redirect after registration
    } catch (error) {
      setError('Registration failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setLoggedIn(false);
  };

  return (
    <div className={`container-fluid`} style={{  borderRadius: '10px',fontSize:"large" }}>
      {isLoggedIn ? (
        <div>
          <h2 className="mb-4">Welcome, {localStorage.getItem('username')}! You are logged in.</h2>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        
        <div class="row " >
          <div className='col col-md-4 bg-dark d-flex justify-content-center align-items-center flex-column ' style={{height:'100vh'}}  >
            <img src={require('./components/images/logo.png')} width={100} height={100} />
            <h2 className='text-light fw-normal' >سم زدا</h2>
            <p className='text-light mt-1'>سامانه مدیریت زمان دانش آموزی</p>
          </div>
          <div className='col col-md-8 ' style={{marginTop:'200px'}} >
          <h2 className='d-flex justify-content-center' style={{direction:"rtl",color:'#00ab41'}}>ورود و ثبت نام</h2>
          <div style={{direction:"rtl"}}  className="mb-3">
            <div className='d-flex justify-content-center' >
            <label htmlFor="loginUsername" style={{direction:"rtl"}} className="form-label w-50 fs-6">
              نام کاربری
            </label>
            </div>
            <div className='d-flex justify-content-center '>
            
            <input
              type="text"
              id="loginUsername"
              placeholder='نام کاربری'
              className="form-control border border-solid border-dark w-50 "
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
            />
            </div>
            
          </div>
          <div style={{direction:"rtl"}}  className="mb-3">
            <div className='d-flex justify-content-center'>
            <label htmlFor="loginPassword" className="form-label w-50 fs-6">
              رمز عبور
            </label>
            </div>
            <div className='d-flex justify-content-center' >
            <input
              type="password"
              id="loginPassword"
              placeholder='رمز عبور'
              className="form-control border border-solid border-dark w-50"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            />
            </div>
          </div>
          <div class='d-flex justify-content-center w-100' >
          <button className="btn btn-primary m-2" style={{ backgroundColor: '#00ab41',border:"solid 0px black",fontSize:"large",width:"23%" }} onClick={handleLogin}>
            ورود
          </button>
          <button className="btn btn-success  m-2" style={{ backgroundColor: '#00ab41',fontSize:"large",width:"23%" }} onClick={handleRegister}>
            ثبت نام
          </button>
          </div>
          <div className='d-flex justify-content-center' >
            <p className="text-danger mt-2">{error}</p>
          </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default AuthComponent;
