import  {  useEffect, useState } from 'react'
import Title from '../Title';
import { Link, useParams  } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../Redux/store';
import { fetchProducts, Iproduct } from '../../Redux/Slices/productSlice';

const ProductRelated = ({CatID}:any) => {
    const [products,SetProducts] = useState<Iproduct[]>();
    const {id} = useParams()
    const dispatch :AppDispatch= useDispatch()
    useEffect(() => {
        const fetchData = async () => {
         
        try {
          
          const response = await dispatch(fetchProducts({selectCategory:[CatID]})).unwrap();
          const data = response.data.filter((e:Iproduct)=> e.productID != Number(id));
          SetProducts(data);
  
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      };
      if(CatID !== undefined){
        fetchData();
      }
      
    }, [CatID,id,dispatch]);
  return (
    <div className='mt-20 items-center flex flex-col justify-between '>
       <div className='sm:text-3xl text-2xl'>
             <Title text1='RELATED' text2='PRODUCTS' />
        </div> 
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 mt-5'>

         {products&& products.map(e => (
             <Link to={`/Product/${e.productID}`} key={e.productID}>
             <img  src={e.imageURL} alt=''/>
             <p className='text-sm'>{e.name}</p>
             <p className='text-sm font-bold'>${e.price}</p>
         </Link>
         ))}
        </div>
    </div>
  )
}

export default ProductRelated