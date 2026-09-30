import AddressForm from '../Components/PlaceOrderComponents/AddressForm'
import CartTotals from '../Components/cartComponents/CartTotals'
import Title from '../Components/Title'
import { assets } from '../assets/frontend_assets/assets'
import { useLocation } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { CreateOrderApi } from '../utils/RouteApi'


const PlaceOrder = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    city: '',
    street: '',
    building: '',
    floor: '',
    apartment: '',
    state: '',
    postalCode: '',
    phoneNumber: ''
  });

  const location = useLocation();
  const subTotal = location.state; 
  const createOrderHandler = async (e:any) => { 
    e.preventDefault();
    try{
      console.log(formData)
      const res = await axios.post(CreateOrderApi,formData,{
        headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json", 
        }
      })
      console.log(res)
      window.location.href = `https://accept.paymob.com/api/acceptance/iframes/836788?payment_token=${res.data.data}`

    }catch(e){
      console.log(e)  
    }
   }

   
  
  return (
    <div className='border-t pt-16 '>
      <div className='sm:text-2xl'><Title text1='DELIVERY' text2='INFORMATION'/></div>
   
    <form className='flex  flex-col md:grid grid-cols-2 md:gap-24 justify-between mt-14' onSubmit={createOrderHandler}>
      <AddressForm formData={formData} setFormData={setFormData}/>
      <div className=' flex flex-col '>
          <div className=' min-w-80 w-full'>
          <CartTotals  text1='CART'  text2='TOTALS' SubTotal={subTotal} ShippingFee={10}  />
          </div>
          <div className='mt-5'>
            <Title text1='PAYMENT' text2='METHOD'/>
            
            <div className='text-end mt-3'>
              <div className='flex flex-col lg:flex-row gap-3'>
                <div className='border flex  lg:w-1/5 py-3 gap-3 pl-3 items-center'>
                  <input type='radio' id='stripe' name="payment" />
                  <img className='w-20' src={assets.card_icon_white} />
                </div>

                <div className='border flex gap-3  lg:w-1/3 py-3 pl-3  items-center '>
                  <input type='radio' id='razorpay' name="payment"/>
                  <img className='w-20' src={assets.razorpay_logo} />
                </div>

                <div className='border flex gap-3 pl-3  lg:w-1/2 py-3 items-center '>
                  <input type='radio' id='cash' name="payment" defaultChecked/>
                  <p className='lg:text-md text-sm'>CASH ON DELIVERY</p>
                </div>
              </div>
                <button className='bg-black text-gray-50   text-base p-2  mt-4 md:px-16 md:py-3 rounded-sm md:text-sm '>
                    PLACE ORDER
                </button>
            </div>
          </div>

      </div>

    </form>
    </div>
  )
}

export default PlaceOrder