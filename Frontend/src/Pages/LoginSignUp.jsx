import React from 'react'
import './CSS/LoginSignUp.css'
import { useState } from 'react'

function LoginSignUp() {

    const [state , setState]= useState('Login');
    const [formData , setFormData] = useState({
      username:"",
      password:"",
      email:""
    })

    const changeHandler =(e) =>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

    const login = async () =>{
        console.log('Login Function Exicuted',formData);
         let responseData;
        await fetch('http://localhost:2001/login',{
          method:'POST',
          headers:{
            Accept:'application/form-data',
            'Content-Type':'application/json'
          },
          body: JSON.stringify(formData)
        }).then((response)=>response.json()).then((data)=>responseData=data)

        if(responseData.success){
          localStorage.setItem('auth-token',responseData.token);
          window.location.replace('/')
        }
        else{
          alert(responseData.errors)
        }

    }

    const signup = async () =>{
        console.log('signup function Exicuted',formData);
        let responseData;
        await fetch('http://localhost:2001/signup',{
          method:'POST',
          headers:{
            Accept:'application/form-data',
            'Content-Type':'application/json'
          },
          body: JSON.stringify(formData)
        }).then((response)=>response.json()).then((data)=>responseData=data)

        if(responseData.success){
          localStorage.setItem('auth-token',responseData.token);
          window.location.replace('/')
        }
        else{
          alert(responseData.errors)
        }
    }

  return <>

    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">

         {state==='Signup'? <input type="text" name='username' value={formData.username} onChange={changeHandler} placeholder='Your Name' />:<></>}

          <input type="email" name='email' value={formData.email} onChange={changeHandler} placeholder='Email Address' />
          <input type="password" name='password' value={formData.password} onChange={changeHandler} placeholder='password' />
        </div>

        <button onClick={()=>{state==='Login'?login():signup()}}>Continue</button>

       {state === 'Signup'
        ?<p className="logisignup-login">Alreday Have An account ? <span onClick={()=>{setState('Login')}}>Login here</span></p>
        :<p className="logisignup-login">Create an account ? <span onClick={()=>{setState('Signup')}}>Click Here</span></p>}

        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By Continuing , i agree to the terms of use & privacy Policy</p>
        </div>

      </div>
    </div>

  </>
}

export default LoginSignUp