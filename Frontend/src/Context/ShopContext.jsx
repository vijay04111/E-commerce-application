import React, { createContext, useState } from "react";
import { useEffect } from "react";



export const ShopContext = createContext(null);

 function getDefoultCart  ()
        {
            let cart = {}
            for (let index = 0; index <300+1; index++) {
                cart[index]=0
            }
            return cart
        } 

    function ShopContextetProvider(props)
    {
        const [all_product,setAll_Product]=useState([])
        const [cartItems , setCartItems] = useState(getDefoultCart())

        useEffect(()=>{
            fetch('http://localhost:2001/allproducts')
            .then((response)=>response.json())
            .then((data)=>setAll_Product(data))

            if(localStorage.getItem('auth-token')){
                fetch('http://localhost:2001/getcart',{
                    method:'POST',
                    headers:{
                        Accept:'application/form-data',
                        'auth-token':`${localStorage.getItem('auth-token')}`,
                        'Content-Type':'application/json'
                    },
                    body:"",
                }).then((response)=>response.json())
                .then((data)=>setCartItems(data))
            }
        },[])
        
        const addToCart = (itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))

    if(localStorage.getItem('auth-token')){
        fetch('http://localhost:2001/addtocart',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('auth-token')
            },
            body:JSON.stringify({ itemId: itemId })
        })
        .then((response)=>response.json())
        .then((data)=>console.log(data))
    }
}
        
        const removefromCart = (itemId)=>{
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
            if(localStorage.getItem('auth-token'))
            {
                fetch('http://localhost:2001/removefromcart',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('auth-token')
            },
            body:JSON.stringify({ itemId: itemId })
        })
        .then((response)=>response.json())
        .then((data)=>console.log(data))
            }
        }
        
            const getTotalCartAmount =()=>
            {
                let totalAmount=0
                for(let item in cartItems)
                {
                    if(cartItems[item]>0)
                    {
                        let  itemInfo = all_product.find((product)=>product.id===Number(item))
                        totalAmount += itemInfo.new_price*cartItems[item]
                    }
                }
                return totalAmount;
            }

            function getTotalCartItems () {
                let totalItem = 0;
                for(let item in cartItems)
                {
                   if(cartItems[item]>0)
                    {
                        totalItem+= cartItems[item]
                    } 
                }
                return totalItem;
            } 

        const contextValue = {getTotalCartItems,getTotalCartAmount,all_product,cartItems,addToCart,removefromCart}
        return <>
            <ShopContext.Provider value={contextValue}>
                {props.children}
            </ShopContext.Provider>
        </>
    }


    export default ShopContextetProvider
