
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import Collection from './Pages/Collection'
import Product from './Pages/Product'
import Orders from './Pages/Orders'
import Cart from './Pages/Cart'
import PlaceOrder from './Pages/PlaceOrder'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import Error from './Components/Error'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'
function App() {
  
  return (

  <BrowserRouter>
    <Navbar/>
    <ToastContainer/>
  <Routes>   
     <Route path="/error" element={<Error />} />
    <Route path="/" element={<Home/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/collection" element={<Collection/>} />
    <Route path="/product/:id" element={<Product/>} />
    <Route path="/orders" element={<Orders/>} />
    <Route path="/cart" element={<Cart/>} />
    <Route path="/place-order" element={<PlaceOrder/>} />
  </Routes>
  <Footer/>
  </BrowserRouter>

  )
}

export default App
