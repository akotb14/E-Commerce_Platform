import  {    useEffect, useState } from 'react'
import { assets } from '../assets/frontend_assets/assets';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../Redux/store';
import { openSearchHandler } from '../Redux/Slices/uiSlice';
import { fetchTotalQuantityCartItems } from '../Redux/services/CartService/queries/cartQueryHandler';

const Navbar = () => {
  const {totalQuantity , IsRefreshQuantity} = useSelector((state:RootState) =>state.cart)
  const dispatch :AppDispatch= useDispatch();
  const [visible,setVisible] = useState(false);
  const token = localStorage.getItem('token');
  const navigate = useNavigate()
  useEffect(()=>{
    const responseHandler = async () =>{
      if(IsRefreshQuantity){
        await dispatch(fetchTotalQuantityCartItems(localStorage.getItem('token')||''))
      
        
      }
      
    }
    responseHandler();
  },[dispatch,IsRefreshQuantity])
  const logoutHandler =()=>{
    localStorage.removeItem("token")
    localStorage.removeItem("refresh-token")
    navigate("/")
  }
  
  return (
    <header className='flex w-full justify-between items-center  font-medium'>
      {/*left side nav */}
      <img className='w-20' src={assets.zekologo} alt='' />

      {/*center  nav */}
      <ul className="hidden sm:flex  flex-col sm:flex-row gap-4 sm:text-sm">
          <NavLink to="/" className="flex flex-col  items-center">
            <p>HOME</p>
            <hr className='hidden w-1/2  border-none h-[1.3px] bg-gray-700 ' />
          </NavLink>

          <NavLink to="/collection" className="flex flex-col items-center">
            <p>COLLECTION</p>
            <hr className='hidden w-1/2  border-none h-[1.3px] bg-gray-700 ' />
          </NavLink>

          <NavLink to="/about" className="flex flex-col items-center">
            <p>ABOUT</p>
            <hr className='hidden w-1/2  border-none h-[1.3px] bg-gray-700 ' />
          </NavLink>

          <NavLink to="/contact" className="flex flex-col items-center">
            <p>CONTACT</p>
            <hr className='hidden w-1/2  border-none h-[1.3px] bg-gray-700 ' />
          </NavLink>

    </ul>
    {/*right side nav */}
    <div className='flex gap-6 items-center'>
        <Link to="/Collection">
          <img src={assets.search_icon} className='w-5 cursor-pointer' onClick={()=>dispatch(openSearchHandler(true))} alt='' />
        </Link>
        { token !=null ? 
          <div className='group relative'>
          
          <img src={assets.profile_icon} className='w-5   cursor-pointer' alt='' />
            
            
            <div className='group-hover:block hidden absolute  right-0 pt-3 z-10 '>
              <div className='w-36 py-3 px-5 flex flex-col gap-2 bg-gray-100 rounded-md text-gray-500 '>
                <Link to="/" className='cursor-pointer hover:text-black'>Profile</Link>
                <Link to="/orders" className='cursor-pointer hover:text-black'>Orders</Link>
                <Link onClick={logoutHandler} to="/" className='cursor-pointer hover:text-black'>Logout</Link>
              </div>
            </div> 

          </div> :
          <Link to="/login" >
            <img src={assets.profile_icon} className='w-5   cursor-pointer' alt='' />

          </Link>
            }
        <Link to="/cart" className='w-5 relative'>
          <img src={assets.cart_icon} alt='' />
          <p className='absolute bg-black text-[0.5rem] w-3/4   leading-normal text-center  bottom-[-2px] right-[-4px] text-white rounded-full '>{totalQuantity}</p>
        </Link>
        <img src={assets.menu_icon} className='sm:hidden w-5 cursor-pointer' alt='' onClick={()=>setVisible(true)} />


      </div>
     
      {/* sidebar menu for small screens*/}
      <div className={`absolute bottom-0 right-0 top-0 overflow-hidden z-10 bg-white transition-all ${visible ? "w-full": "w-0"}`}>
        <div className="flex flex-col text-gray-600 ">
          <div className='flex gap-2 items-center px-2 p-3 cursor-auto' onClick={()=>setVisible(false)}>
            <img className='h-5 rotate-180' src={assets.dropdown_icon} alt=''/>
            <p>Back</p>
          </div>

    
        <NavLink to="/" className="pl-6 py-2 border-y-2 ">
            HOME
          </NavLink>
          <NavLink to="/collection" className="pl-6 py-2 border-b-2">
            COLLECTION
          </NavLink>
          <NavLink to="/about" className="pl-6 py-2 border-b-2">
            ABOUT
          </NavLink>
          <NavLink to="/contact" className="pl-6 py-2 border-b-2">
            CONTACT
          </NavLink>
        

        </div>
      </div>


    </header>
  )
}

export default Navbar;