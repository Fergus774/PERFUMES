import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom'
import axios from 'axios';

const Mpesapayment = () => {

  // declaring state variables
  const{product}=useLocation().state ||{};
  const[phone,setPhone]=useState("")
  const[message,setMessage]=useState("")
  const[error,setError]=useState("")

  // image url
  const img_url="https://francishyrax.alwaysdata.net/static/images/"

  const handlesubmit=async(e)=>{
    e.preventDefault()
    setMessage("please wait as we process the transaction")
    try {
      // retrieving user and product details
      const formData=new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)
      // adding our base url
      const response=await axios.post("https://francishyrax.alwaysdata.net/api/mpesa_payment",formData)
      console.log(response.data)
    } catch (error) {
      setError(error.message)
    }
  }
  return (
    <div className='row justify-content-center mb-4'>
      <h1>LIPA NA MPESA</h1>
      <div className='col-md-6 card shadow card-margin'>
      <img src={img_url+product.product_photo} alt={product.product_photo} />
      <p>Product Name:{product.product_name}</p>
      <p className='text-warning'>Product Cost:Ksh.{product.product_cost}</p>

      {/* binding variables */}
      {phone}
      {message}
      {error}

      {/* phone input */}
      <form action="" onSubmit={handlesubmit}>
        <label htmlFor=""><b>Phone Number</b></label>
        <input 
        type="text" 
        placeholder='enter phone number'
        className='form-control'
        onChange={(e)=>setPhone(e.target.value)}/><br/>
        <button className='btn btn-dark mb-2'>
          Make payment
          </button>
      </form>
    </div>
   
    </div>
  )
}
  <footer class="text-light bg-dark text-center p-2">
  <h5>Developed by Fergus. &copy ;2026.All right reserved</h5>
  </footer>

export default Mpesapayment