import  {  useEffect, useState } from 'react'
import Title from '../Title'
import { assets } from './../../assets/frontend_assets/assets';
import { useDispatch,  } from 'react-redux';
import { AppDispatch, } from '../../Redux/store';
import { editItemsCart,  removeItemsCart} from '../../Redux/services/CartService/commands/cartCommandHandler';
import { ICartItems } from '../../Redux/services/CartService/cartAbstract';
import {  getItemsCart } from '../../Redux/services/CartService/queries/cartQueryHandler';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const CartDetails = () => {
    const dispatch :AppDispatch = useDispatch();
    const [cartItems , setCartItems] =useState<ICartItems[]>([]);
    const [subTotal,setSubTotal] = useState<number>(0);
    const [refresh , setRefresh] = useState(true);
    useEffect(()=>{
        const respoeseHandler = async()=>{
            const res = await dispatch(getItemsCart(localStorage.getItem('token') || '')).unwrap();
            if(refresh){
                let total = 0
                if(res.data !=undefined){
                    for(const value of res.data) {
                        total = total + value.totalPrice 
                    }
                    setSubTotal(total||0)
                }
                setSubTotal(total)
                setCartItems(res.data);          
                setRefresh(false);
                console.log('refreshed');
            }
        }

        respoeseHandler();  
    },[dispatch,refresh])
    
    const editQuantityvalue = (e:any,id:number)=>{
        setCartItems(prevItems => prevItems.map(
            item=> item.cartItemID ==id ? {...item, quantity: parseInt(e.target.value)} :item
            )
        )
    }
    const editQuantityHandler =async (id:number)=>{
        const item = cartItems.find(item => item.cartItemID ==id);
       if (item) {
            if(item.quantity >0){
               const {payload} =await  dispatch(editItemsCart({cartItemID:id,quantity:item.quantity,token:(localStorage.getItem('token')||'')}));
                if(payload.succeeded){
                    setRefresh(true);
                    toast.success(payload.data);   
                }
            }
            else{
               await removeQuantityHandler(id);
            }
        }
    }

    const removeQuantityHandler =async (id:number)=>{
        const item = cartItems.find(item => item.cartItemID ==id);
       if (item) {
            const {payload} = await dispatch(removeItemsCart({cartItemID:id,token:(localStorage.getItem('token')||'')}));
            if(payload.succeeded){
                toast.success(payload.data);   
                setRefresh(true);
            }
           
        }
    }

  return (
    
    <div className='pt-16 border-t relative h-fit pb-20'>
     
        <div className='flex text-2xl mb-4 justify-between items-center'> 
            <Title text1='YOUR' text2='CART'/>
            <p className='text-lg  text-gray-700 items-center'>SubTotal: <span className='text-base font-bold'> { subTotal}$</span></p>
        </div>
           
        <div className='flex flex-col mb-4'>

            {cartItems?.map(item =>
            
                <div className='flex  gap-3 items-center py-4 border-y' key={item.cartItemID}>
                   
                   <img className='w-20 h-24' src={item.imageURL}/>
   
                   <div className='grid grid-cols-[5fr_3fr_1fr]  w-full px-3 items-center'>
                       <div >
                           <p className='font-medium sm:text-lg text-sm mb-3'>{item.productName}</p>
                           <div className='flex gap-5 items-center'>
                               <p className='sm:text-base text-sm' >${item.unitPrice}</p>
                               <p className='bg-gray-100 border-[1px] border-gray-300 px-3 py-1'>{item.size}</p>
                           </div>
                       </div>
                                 
                        <input type='number'  defaultValue={item.quantity} min={0}  onChange={(e) => editQuantityvalue(e,item.cartItemID)} 
                         className='sm:w-14 w-10 border rounded-sm px-2 py-1 sm:mr-0 mr-2 ' />

                        <div className='flex gap-5 items-center sm:flex-row flex-col'>
                            <button className='border px-2 py-1 font-medium sm:text-base text-sm'onClick={()=>editQuantityHandler(item.cartItemID)} >Edit</button>
                            <button onClick={()=>removeQuantityHandler(item.cartItemID)}>
                                <img src={assets.bin_icon} alt='' className='w-4' />
                            </button>
                        </div>                          
                   </div>
               </div>
            )}    
            




            
        </div>

        <Link to={`/place-order`} state={subTotal} className='bg-black text-gray-50   text-base p-2  mt-3 md:px-7 md:py-3 rounded-sm md:text-sm '>
                        PROCEED TO CHECKOUT
        </Link>
            
            
 
        

    </div>
   
  )
}

export default CartDetails

