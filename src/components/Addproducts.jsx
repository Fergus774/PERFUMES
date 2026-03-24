import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addproducts = () => {

// declaring state variables
const[product_name,setProductName]=useState("")
const[product_description,setProductDescription]=useState("")
const[product_cost,setProductCost]=useState("")
const[product_photo,setProductPhoto]=useState("")

// status messages
const[loading,setLoading]=useState("")
const[error,setError]=useState("")
const[success,setSuccess]=useState("")

// function to add products in database
const handleSubmit=async(e)=>{
  e.preventDefault()
  setLoading("Please wait..")
  try {
    // retrieving products details
    const formData=new FormData();
    formData.append("product_name",product_name);
    formData.append("product_description",product_description);
    formData.append("product_cost",product_cost);
    formData.append("product_photo",product_photo);


  // adding base url
  const response=await axios.post("http://francishyrax.alwaysdata.net/api/add_product",formData)
  setLoading("")
  setSuccess(response.data.success)
  } catch (error) {
    setError(error.message)
  }
}



  return (
    <div className='row justify-content-center '>
      <div  className='col-md-6 card shadow m-2 p-4 'id='form-color'>
        <h1 className='header'>Add Products</h1>
      
      {/* binding variables */}
      {loading}
      {error}
      {success}

      <nav>
        <Link to="/" className='btn btn-dark'>GET ALL PRODUCTS </Link>
      </nav>

        <form action="" onSubmit={handleSubmit}>
        <input
         type="text" 
         placeholder='Product name'  
         className='form-control m-2'
          onChange={(e)=>setProductName(e.target.value)}
          required/>
       
        <br />
           

        <textarea
         name="" id=""
        placeholder='leave your message' 
        className='form-control m-2'
        onChange={(e)=>setProductDescription(e.target.value)}
        required></textarea><br />
        

        <input 
        type="number" 
        placeholder='product cost' 
        className='form-control m-2'
        onChange={(e)=>setProductCost(e.target.value)}
        required/><br />
        

        <input
        type="file" 
        className='form-control m-2'
        onChange={(e)=>setProductPhoto(e.target.files[0])}
        required/>

        <input 
        type="submit" 
        value='Add Product' 
        className='btn btn-primary form-control'/>
        </form>

      </div>
      <div>
        <footer class="text-light bg-dark text-center p-2">
<h5>Developed by Fergus. &copy ;2026.All right reserved</h5>
</footer>
      </div>
    </div>
  )
}


export default Addproducts