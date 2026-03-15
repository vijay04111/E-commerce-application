import React from 'react'
import './Addproduct.css'
import upload_area from '../../assets/upload_area.svg'
import { useState } from 'react'

function Addproduct() {

    const [image , setImage] = useState(false)

    const [productDetails,setProductDetails] = useState({
        name:"",
        image:"",
        category:"women",
        new_price:"",
        old_price:""
    })

    const imageHandler = (e)=>{
        setImage(e.target.files[0]);
    }

    const changeHandler = (e)=>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
    }

    const Add_product = async ()=>{

        let responseData;
        let product = {...productDetails};   // FIX

        let formData = new FormData()
        formData.append('product',image)

        await fetch('http://localhost:2001/upload',{
            method:'POST',
            body:formData
        })
        .then((resp)=>resp.json())
        .then((data)=>{responseData=data})

        if(responseData.success){

            product.image = responseData.image_url

            await fetch('http://localhost:2001/addproduct',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(product)
            })
            .then((resp)=>resp.json())
            .then((data)=>{
                data.success?alert("Product Added"):alert("Failed")
            })
        }
    }

  return (
  <div className="add-product">

    <div className="addproduct-itemfiled">
        <p>Product Title</p>
        <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Type here'/>
    </div>

    <div className="addproduct-price">

        <div className="addproduct-itemfiled">
            <p>Price</p>
            <input value={productDetails.old_price} onChange={changeHandler} type="text" name='old_price'/>
        </div>

        <div className="addproduct-itemfiled">
            <p>Offer Price</p>
            <input value={productDetails.new_price} onChange={changeHandler} type="text" name='new_price'/>
        </div>

    </div>

    <div className="addproduct-itemfield">
        <p>Product Category</p>
        <select value={productDetails.category} onChange={changeHandler} name="category">

            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="kid">Kid</option>

        </select>
    </div>

    <div className="addproduct-itemfield">

        <label htmlFor="file-input">
            <img src={image?URL.createObjectURL(image):upload_area} className='addproduct-thumnail-img' alt=""/>
        </label>

        <input onChange={imageHandler} type="file" id="file-input" hidden/>

    </div>

    <button onClick={()=>{Add_product()}} className='addproduct-btn'>ADD</button>

  </div>
  )
}

export default Addproduct