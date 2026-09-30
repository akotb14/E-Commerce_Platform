import { useNavigate } from 'react-router-dom';
import RatedCustomers from '../RatedCustomers';
import { AppDispatch } from '../../Redux/store';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { CreateItemsCart } from '../../Redux/services/CartService/commands/cartCommandHandler';
import { fetchTotalQuantityCartItems } from '../../Redux/services/CartService/queries/cartQueryHandler';

const ProductDetails = ({product,selectSize ,setSelectSize} :any) => {
    const dispatch :AppDispatch = useDispatch()
   
    const nagivate = useNavigate()
    

    const addCartItemHandler = async ()=>{  
        const token = localStorage.getItem("token") ||'';               
       const {payload} =await dispatch(CreateItemsCart({productId:product?.productID,selectSize:selectSize, token:token}))    
       console.log(payload);  
       if(payload.succeeded){          
        await dispatch(fetchTotalQuantityCartItems(localStorage.getItem('token')||''))

            toast.success(payload.data);              
        }else {
            nagivate('/error' ,{state:{message: payload.message}})     
        }
    }
    

    
    const averageRating = 3.5
    
  return (
 
    <div className='sm:grid sm:grid-cols-[6fr_6fr] gap-6 flex flex-col border-t-2 pt-10'>
       <div className='flex flex-col items-center sm:items-stretch sm:grid sm:grid-cols-[2fr_9fr] xl:grid-cols-[1fr_5fr]  sm:gap-x-2  gap-y-2'>
            <div className='sm:order-none order-2 sm:flex flex-col  grid grid-cols-[1fr_1fr_1fr_1fr] gap-3 gap-x-2  sm:mb-0 mb-2'>
                    <img src={product?.imageURL} width={"95px"} alt=''/>
                    <img src={product?.imageURL}width={"95px"} alt=''/>
                    <img src={product?.imageURL} width={"95px"}alt=''/>
                    <img src={product?.imageURL}width={"95px"} alt=''/>
                </div>
            <div className=' sm:order-none order-1'><img src={product?.imageURL} width={"410px"} alt=''/></div>
       </div>
        <div className='flex flex-col items-start gap-1 '>
            <p className='text-2xl font-medium'>{product?.name}</p>
            <div className='text-xl flex gap-2 items-center'> <RatedCustomers totalStars={5} averageRating={averageRating}/><p className='text-base'>(122)</p></div>
            <p className='text-2xl font-semibold my-3'>${product?.price}</p>
            <p className='text-gray-500 '>{product?.description}</p>
            <div className='my-6'>
                <p className='font-medium'>Select Size</p>
                <div className='flex gap-2 mt-3'>
                    {product?.sizes.map((size :string , index:number) =>(
                        <button key={index}  
                            className={`${selectSize ==size?"border-red-600":"border-gray-300"} cursor-pointer bg-gray-100 border-[1px]   px-4 py-2 font-medium`} 
                            name={size} 
                            value={size}
                            onClick={(e:any)=>setSelectSize(e.target.value)}>
                            {size}
                        </button>
                    ))}
                    
                </div>
            </div>

            <button className='bg-black text-white p-3 rounded-sm text-sm my-5' onClick={addCartItemHandler}>
                ADD TO CART
            </button>
            

            <div className='border-t-2 w-3/4 pt-3 text-sm'>
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
            </div>
        </div>
    </div>

  )
}

export default ProductDetails