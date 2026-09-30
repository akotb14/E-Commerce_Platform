import React, {  useEffect, useState } from 'react'
import Title from '../Title';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchProducts, IproductList } from '../../Redux/Slices/productSlice';
import { AppDispatch } from '../../Redux/Store';

const BestSeller = () => {
    const dispatch :AppDispatch= useDispatch();
    const [products , setProducts]  = useState<IproductList>();
    useEffect(() => {
        const fetchData = async () => {
          try {
          const res =  await dispatch(fetchProducts({isAvailable:true,isBestSellers:true})).unwrap();    
          setProducts(res)
        } catch (error) {
            console.error('Error fetching data:', error);
          }
        };
    
        fetchData();
      }, [dispatch]);
    return (
      <div className='my-20'>
          <div className='flex flex-col text-3xl items-center justify-center gap-2'>
              <Title text1='BEST' text2='SELLERS'/>
              <p className='text-gray-500 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.</p>
          </div>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-6 mt-5'>
          {products && products.data.map((el ) => (
              
              <Link to={`Product/${el.productID}`} key={el.productID} >
             <div className='overflow-hidden'><img className="hover:scale-110 transition ease-in-out" src={el.imageURL} alt={el.name} /></div> 
              <p className="sm:text-sm text-xs">{el.name}</p>
              <p className="sm:text-sm text-xs text-gray-500">{el.categoryName}</p>
              <p className="sm:text-sm text-xs text-gray-900 font-semibold">${el.price}</p>
              </Link>
              
        ))}
  
  
          </div>
      </div>
    )
}

export default BestSeller