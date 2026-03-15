import React from 'react'
import './CartItems.css'
import { useContext } from 'react'
import remove_icon from '../Assets/Frontend_Assets/cart_cross_icon.png'
import { ShopContext } from '../../Context/ShopContext'


function CartItems() {
  const {all_product,cartItems, removefromCart,getTotalCartAmount} = useContext(ShopContext)
  return  <>
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
       {all_product.map((e)=>{
          if(cartItems[e.id]>0)
          {
            return  <div>
        <div className="cartitems-format cartitems-format-main">
          <img src={e.image} alt="" className='carticon-product-icon' />
          <p>{e.name}</p>
          <p>${e.new_price}</p>
          <button className='cartitems-quantity'>{cartItems[e.id]}</button>
          <p>${e.new_price * cartItems[e.id]}</p>
          <img src={remove_icon} onClick={()=>{removefromCart(e.id)}} alt=""  className='cartitems-remove-icon'/>
        </div>
        <hr />
       
      </div>
          }
          return null;
        })}
        <div className="cartitems-down">
          <div className="cartitems-total">
            <h3>Cart Totals</h3>
            <div>
              <div className="cartitems-total-item">
                <p>Subtotal</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <p>Shipping Free</p>
                <p>Free</p>
              </div>
              <hr />
                <div className="cartitems-total-item">
                  <h5>Total</h5>
                  <h3>${getTotalCartAmount()}</h3>
                </div>
            </div>
            <button>PROCEED TO CHECKOUT</button>
          </div>
              <div className="cartitems-promocode">
                <p>If you have a promo Code , enter it Here</p>
                <div className="cartitems-promobox">
                  <input type="text" placeholder='promo code' />
                  <button>Submit</button>
                </div>
              </div>
        </div>
     
    </div>
  
  
  </>
}

export default CartItems
