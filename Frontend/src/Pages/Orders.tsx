import {  useEffect, useState } from 'react'
import Title from '../Components/Title'
import axios from 'axios'
import { GetOrdersApi } from '../utils/RouteApi';

export interface IOrder {
    orderID: number;
    orderItemID: number;
    productName: string;
    productDescription: string;
    imageUrl: string;
    size: string;
    orderDate: string;
    status: string;
    quantity: number;
    totalPrice: number;
}

const Orders = () => {
    const [orders , setOrder] = useState<IOrder[]>([]);
    useEffect(()=>{
        const getOrderHandler = async () => {
            const response = await axios.get(GetOrdersApi,{headers: {
                'Authorization':`bearer ${localStorage.getItem('token')}`
            }})
            setOrder(response.data.data)
        }
        getOrderHandler();
    },[])

  return (
    <div className='pt-14 border-t'>
        <div className='text-2xl mb-5'> <Title text1='YOUR' text2='CART'/></div>
           
        <div className='flex flex-col mb-4'>
         {orders.length>0 && orders.map((item)=>(
            <div className='flex  gap-3 items-center py-4 border-y' key={item.orderItemID}>
                    
                    <img className='w-20' src={item.imageUrl} alt='' />
  
                    <div className='grid grid-cols-[4fr_2fr_1fr] w-full px-3 items-center'>
                            <div>
                                <p className='font-medium sm:text-lg text-sm mb-'>{item.productName}</p>
                                <div className='flex gap-5 items-center'>
                                    <p >$ {item.totalPrice}</p>
                                    <p className=''>Quantity: {item.quantity}</p>
                                    <p className=''>Size: {item.size}</p>
                                </div>
                                <p>Date: <span className='text-gray-400 text-sm'>{item.orderDate.split("T")[0]}</span></p>
                                <p>Payment:<span className='text-gray-400 text-sm'> COD</span></p>
                            </div>
                            <div className='flex gap-3  items-center'>
                                <div className='border-green-400 w-2 h-1 border-4 rounded-full'></div>
                                <p>{item.status}</p>
                            </div>    
                            
                                  
                            <div className='border rounded-sm px-3 py-2 w-fit'>Track Order</div>
                    </div>
                </div>
         )) }     
              




          
        </div>
    </div>
  )
}

export default Orders