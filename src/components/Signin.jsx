import { wait } from '@testing-library/user-event/dist/utils'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Footer from './Footer'

const Signin = () => {

  // declaring state variables
   const[email,setEmail]=useState("")
   const[password,setPassword]=useState("")

  //  status messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")

  // navigation
  const navigate=useNavigate()
  const handleSignin=async(e)=>{
    e.preventDefault();
    setLoading("Please wait...")
    try {
      // retrieving user data
      const formData=new FormData();
      formData.append("email",email)
      formData.append("password",password)

  // adding base url
  const response=await axios.post("https://francishyrax.alwaysdata.net/api/signin",formData)
  if (response.data.user){
    setSuccess(response.data.message)
    setLoading("")
    localStorage.setItem("user",JSON.stringify(response.data.user))

    // navigation on successful signin
    navigate("/")
  }
    } catch (error) {
      setError(error)
    }
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4 'id='form-color'>
        <h1 className='header'>Sign In</h1>
        {/* binding */}
       
        {loading}<br/>
        {error}<br/>
        {success}<br/>

        <form action="" onSubmit={handleSignin}>
          <fieldset>
          <input type="email" placeholder='enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br /><br />
          <input type="password" placeholder='enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="submit" value='sign in' className='form-control btn btn-primary'/><br />
          </fieldset><br />
          <Link to='/signip' className=''><b>Dont have an account yet..? Sign Up</b></Link>
        </form>
      </div>
    
    </div>
  )
}
 

export default Signin