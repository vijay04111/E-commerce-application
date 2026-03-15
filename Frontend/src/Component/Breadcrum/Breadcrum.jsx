import React from 'react'
import arrow_icon from '../Assets/Frontend_Assets/breadcrum_arrow.png'
import './Breadcrum.css'
function Breadcrum(props) {
    const {product} = props
  return <>
    <div className="breadcrum">
        Home <img src={arrow_icon} alt="" /> SHOP <img src={arrow_icon} alt="" />{props.product.category} <img src={arrow_icon} alt="" />{props.product.name}
    </div>
  
  </>
}

export default Breadcrum
