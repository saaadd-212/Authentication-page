import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { auth, db } from './firebase';
const  Profile=()=> {
    const [userDetails, setUserDetails]= useState('');
    const fetchUserData=async()=>{
      auth.onAuthStateChanged(async(user)=>{
        console.log(user);
        const docRef = doc(db ,"Users" ,user.uid);
        const docSnap = await getDoc(docRef);
        if(docSnap.exists()){
          setUserDetails(docSnap.data());
          console.log(docSnap.data());
          console.log("log in 000")
        }else{
          console.log("User is not logged in")
        }
      })
    }
    useEffect(()=>{
      fetchUserData()
    },[]);
  return (
    <div>
{userDetails ? (
  <>
  <h3>Welcome {userDetails.firstName}</h3>
  <div>
    <p>Email: {userDetails.email}</p>
    <p>First Name:: {userDetails.firstName}</p>
    <p>Last Name: {userDetails.lastName}</p>
    
  </div>
  <button className="btn btn-primary"> Logout</button>
  </>
):(
  <p>Loading...</p>
)}
    </div>
  )
}

export default Profile
