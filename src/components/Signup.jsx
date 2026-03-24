import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declaring state variables
  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const[password,setPassword]=useState("")
  // status messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")

  // functions to submit
  const handleSubmit=async(e)=>{
    e.preventDefault();
    setLoading("please wait....")
    try {
      // retrieving user details
      const formData=new FormData();
      formData.append("username",username)
      formData.append("email",email)
      formData.append("phone",phone)
      formData.append("password",password)

      //  adding base url
      const response=await axios.post("https://francishyrax.alwaysdata.net/api/signup",formData)

      setSuccess(response.data.success)
    } catch (error) {
      setError(error)
    }
  }
  return (
    <div className='row justify-content-center '>
      <div className='col-md-6 card shadow m-2 p-4 'id='form-color' >
        <h1 className='header'>Sign Up</h1>
        {/* binding values from form*/}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        
        {/* signup form */}
        <form onSubmit={handleSubmit}>
          <fieldset>
            <input type="text" placeholder='enter username' className='form-control' onChange={(e)=>setUsername(e.target.value)}/><br />
            <input type="email" placeholder='enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br />
            <input type="phone" placeholder='enter phone number(+254xxxxxxxxx)' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br />
            <input type="password" placeholder='password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br />
            <input type="submit" value='Signup' className='btn btn-primary form-control'/>
          </fieldset><br />
          {/* incase someolne already has an account */}
          <Link to='/signin' className=''><b>Already have an account? Signin</b></Link>
        </form>
            
      </div>
     
    </div>
  )
}


export default Signup