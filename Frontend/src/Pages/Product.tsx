import  { useEffect, useState } from 'react'
import ProductDetails from '../Components/ProductComponents/ProductDetails'
import ProductRelated from '../Components/ProductComponents/ProductRelated'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchProduct, Iproduct } from '../Redux/Slices/productSlice'
import { AppDispatch } from '../Redux/store'
import { useDispatch } from 'react-redux'


const Product = () => {
  
  const {id}= useParams();
  const nagivate = useNavigate();
  const [selectSize,setSelectSize] = useState<string|null>();
  const dispatch :AppDispatch = useDispatch();
  const [product , setProduct] = useState<Iproduct>();
  useEffect(()=>{
        const getProduct =async()=>
        {
       
           const resultActionProduct= await  dispatch(fetchProduct(Number(id)))
            if(fetchProduct.fulfilled.match(resultActionProduct)){
                setProduct(resultActionProduct.payload)
                if(resultActionProduct.payload.sizes.length > 0){
                  setSelectSize(resultActionProduct.payload.sizes[0])
                }else{
                  setSelectSize(null)
                }
            }else if(fetchProduct.rejected.match(resultActionProduct)){
              nagivate('/error',{ state: {
                message : resultActionProduct.payload
               }})
            }   
        }
             

    getProduct()
},[id, nagivate, dispatch])


  return (
    <div>
      <ProductDetails product={product} selectSize={selectSize} setSelectSize={setSelectSize}/>
      <div className='mt-11'>
        <div className='flex '>
            <p className='border rounded-sm font-medium px-4 py-2'>Description</p>
            <p className='border px-4 py-2'>Reviews (122)</p>
        </div>
        <div className='border px-4 text-sm text-gray-500'>
            <p className='my-5'>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
            <p className='my-5' >E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
        </div>
      </div>
      <ProductRelated CatID={product?.categoryID}/>
    </div>
           
)
}

export default Product