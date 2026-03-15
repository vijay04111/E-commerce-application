import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/Frontend_Assets/star_icon.png'
import star_dull_icon from '../Assets/Frontend_Assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'

function ProductDisplay(props) {
    const {product} =props
    const {addToCart} =useContext(ShopContext);

  return <>
  <div className="productdisplay">
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={props.product.image} alt="" />
                <img src={props.product.image} alt="" />
                <img src={props.product.image} alt="" />
                <img src={props.product.image} alt="" />
            </div>
            <div className="productdisplay-img">
                <img className='productdisplay-main-img' src={props.product.image} alt="" />
            </div>
        </div>
        <div className="productdisplay-right">
            <h1>{props.product.name}</h1>
            <div className="productdisplay-right-star">
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
                <p>(144)</p>
            </div>
            <div className="productdispaly-right-prices">
                <div className="productdisplay-right-price-old">${props.product.old_price}</div>
                <div className="productdisplay-right-price-new">${props.product.new_price}</div>
            </div>
            <div className="productdisplay-right-descripation">
                A lightweight, usually knitted pullover shirt that is close-fitting, with a round neckline and short sleeves. It can be worn as an undershirt or as an outer garment for casual wear.
            </div>
            <div className="productdisplay-right-size">
                <h1>Select Size</h1>

                <div className="productdisplay-right-sizes">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>
            <button onClick={()=>{addToCart(props.product.id)}}>ADD TO CART</button>
            <p className='productdisplay-right-category'>
                <span>Category :</span> 
                Women , T-shirt , Crop Top
            </p>

            <p className='productdisplay-right-category'>
                <span>Tags :</span> 
                Modern , Latest
            </p>
        </div>
  </div>
  </>
}

export default ProductDisplay
