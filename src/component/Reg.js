import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from "firebase/firestore"
import { useState } from 'react'
import { toast } from 'react-toastify'
import { auth, db } from './firebase'
import SignInWithGoogle from './signInWithGoogle'

function Reg() {
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')
    const[fname,setFname] = useState('')
    const[lname,setLname] = useState('')

    const handleRegister=async (e)=>{
        e.preventDefault();
        try{
      await  createUserWithEmailAndPassword(auth,email,password);
      const user = auth.currentUser;
      console.log(user);
      if(user){
        await setDoc(doc(db, "User", user.uid),{
            email: user.email,
            firstName: fname,
            lastName: lname,
            password: password,
        });
      }
      console.log("USER REGISTER SUCCESSFULLY");
      toast.success("USER REGISTER SUCCESSFULLY", {
        position: "top-center",
      });
 } catch (error){
console.log(error.message);
toast.success(error.message, {
        position: "bottom-center",
      });
 }
    }

  return (
    <div>
      <div className='d-flex justify-content-centre align-items-centre vh-100 vw-100 loginPage'>
    <div className="SignUpForm">
       <div className='log'>
 
        <h2>Sign-Up Page</h2>
        <form  onSubmit={handleRegister}>

            <div className='mb-3'>
                <label htmlFor="name" style={{fontSize:"20px"}}>First Name:</label>
                <input type="text"  autoComplete='off' placeholder='Enter your first name'
              value={fname}    onChange={(e)=> setFname(e.target.value)}
                  required
                className="form-control rounded-0"></input>
            </div> 

            <div className='mb-3'>
                <label htmlFor="name" style={{fontSize:"20px"}}>Last Name:</label>
                <input type="text"  autoComplete='off' placeholder='Enter your last name'
                value={lname}   onChange={(e)=> setLname(e.target.value)}
                   required
                className="form-control rounded-0"></input>
            </div> 

            <div className='mb-3'>
                <label htmlFor="email" style={{fontSize:"20px"}}>Email:</label>
                <input type="email" name="email" autoComplete='off' placeholder='Enter Email'
                  value={email} onChange={(e)=> setEmail(e.target.value)}
                  required
                className="form-control rounded-0"></input>
            </div>  <div className='mb-3'>
                <label htmlFor="password" style={{fontSize:"20px"}}>Password:</label>
                <input type="password" name="password"  placeholder='Enter Password'
                 value={password} onChange={(e)=>setPassword(e.target.value)}   className="form-control rounded-0"></input>
            </div>
            <button className='btn btn-success w-100 rounded-0 mb-3' >Sign-Up</button>
        </form>
        <div className='mb-3'>
            <input type="checkbox" name="tick" id="tick" className='me-2'></input>
            <label htmlFor="password">You are Agree with terms & Conditions</label>
        </div>
        </div>
        <div className='SignIn'>
       <p className='already'>Already have an account?</p>
       <a className='signin' href='/Authentication-page'>Sign-IN</a>
      
    </div>
     <SignInWithGoogle/>
   </div>
    </div>
    
    </div>
  )
}

export default Reg
