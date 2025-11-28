import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { auth } from "./firebase";
import SignInWithGoogle from './signInWithGoogle';
import './style.css';

const Log = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log("USER LOGIN SUCCESSFULLY");
      window.location.href = "/profile"
      toast.success("USER LOGIN SUCCESSFULLY", {
        position: "top-center",
      });
    } catch (error) {
      console.log(error.message);
      toast.success(error.message, {
        position: "top-center",
      });
    }
  };

  return (
    <div className='d-flex justify-content-centre align-items-centre vh-100 vw-100 loginPage'>
      <div className="loginForm">
        <div className='log'>

          <h2>Sign-In Page</h2>
          <form onSubmit={handleSubmit}>
            <div className='mb-3'>
              <label htmlFor="email" style={{ fontSize: "20px" }}>Email:</label>
              <input type="email" name="email" autoComplete='off' placeholder='Enter Email'
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="form-control rounded-0"></input>
            </div>  <div className='mb-3'>
              <label htmlFor="password" style={{ fontSize: "20px" }}>Password:</label>
              <input type="password" name="password" placeholder='Enter Password'
                value={password} onChange={(e) => setPassword(e.target.value)} className="form-control rounded-0"></input>
            </div>
            <button className='btn btn-success w-100 rounded-0 mb-3' >Sign-In</button>
          </form>
          <div className='mb-3'>
            <input type="checkbox" name="tick" id="tick" className='me-2'></input>
            <label htmlFor="password">You are Agree with terms & Conditions</label>
          </div>
        </div>
        <div className='signUp'>
          <p className='newUser'>New-User  </p>
          <a className='signup' href='/reg'>Register-here</a>
          <SignInWithGoogle/>
        </div>
        
      </div>
    </div>
  )
}

export default Log
