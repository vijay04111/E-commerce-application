import React from 'react'
import Navbar from './Component/navbar/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ShopCategory from './Pages/ShopCategory'
import Shop from './Pages/Shop'
import Product from './Pages/Product'
import Cart from './Pages/Cart'
import LoginSignUp from './Pages/LoginSignUp'
import Footer from './Component/Footer/Footer'
import men_banner from './Component/Assets/Frontend_Assets/banner_mens.png'
import women_banner from './Component/Assets/Frontend_Assets/banner_women.png'
import kid_banner from './Component/Assets/Frontend_Assets/banner_kids.png'
import NewCollections from './Component/NewCollections/NewCollections'
import Contact from './Component/Contact/Contact'
import Company from './Component/Company/Company'
import Offices from './Component/Office/Office'

function App() {
  return<>
  <BrowserRouter>
  <Navbar/>
  
    <Routes>
        <Route path='/' element={<Shop/>}></Route>
        <Route path='/mens' element={<ShopCategory banner={men_banner} category='men'/>}></Route>
        <Route path='/womens' element={<ShopCategory banner={women_banner} category='women'/>}></Route>
        <Route path='/kids' element={<ShopCategory banner={kid_banner} category='kid'/>}></Route>
        <Route path='/product' element={<NewCollections/>}></Route>
        <Route path='/product/:productId' element={<Product/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/login' element={<LoginSignUp/>}></Route>
        <Route path='/contact'element={<Contact/>}></Route>
        <Route path='/company'element={<Company/>}></Route>
        <Route path='/office'element={<Offices/>}></Route>
    </Routes>
    <Footer/>
  </BrowserRouter>
  </>
}

export default App
