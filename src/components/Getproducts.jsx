import React, { useEffect, useState } from 'react'
import image from'../logo.svg'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Mycarousel from './Mycarousel'

const Getproducts = () => {

  // declaring state variables
  const[products,setProducts]=useState([])
  const[loadind,setLoading]=useState("")
  const[error,setError]=useState("")

  // image url
  const img_url="https://francishyrax.alwaysdata.net/static/images/"

  // navigation
  const navigate=useNavigate()

  // function call products
  const Getproducts =async()=>{
  setLoading("please wait as we retrieve products")
try {
  const response = await axios.get("https://francishyrax.alwaysdata.net/api/get_product_details")
  setProducts(response.data)
  setLoading("")
} catch (error) {
  setError(error.message)
}}

  // useEffect to retrieve products automatically
  useEffect(()=>{
    Getproducts()
  },[]);
  return (
      <div className='row'>
        <h3 className='header'>Available Products</h3>
        <Mycarousel/>
        {loadind}
        {error}

        {/* designing the products card */}
         {products.map((product)=>(

      <div className='col-md-3 justify-content-center mb-4'   key={product.product_id}>
        <div className='card shadow card-margin'>
        <img className='mt-2 product_img' src={img_url+product.product_photo} alt={product.product_photo} />

        {/* the products details */}
        <div className='card-body'>
          <h5 className='mt-2'>{product.product_name}</h5>
          <p className='text-muted'>{product.product_description}</p>
          <b className='text-warning'>Ksh.{product.product_cost}</b><br />
          <button className='btn btn-dark mr-2 w-100' onClick={()=>navigate("/makepayment",{state:{product}})}>Purchase Now</button>
        </div>
        </div>
      </div>
      ))}
     
    </div>
  )
}

  <footer class="text-light bg-dark text-center p-2">
  <h5>Developed by Fergus. &copy ;2026.All right reserved</h5>
  </footer>
export default Getproducts