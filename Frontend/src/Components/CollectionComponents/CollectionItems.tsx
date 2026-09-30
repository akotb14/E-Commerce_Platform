/* eslint-disable @typescript-eslint/no-explicit-any */
import Title from '../Title'
import { Link } from 'react-router-dom';
import { IproductData } from '../../assets/frontend_assets/assets';
import { AppDispatch, RootState } from '../../Redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { fetchProducts } from '../../Redux/Slices/productSlice';

const CollectionItems = ({search,filterMenu}:any) => {
  const dispatch  :AppDispatch=useDispatch()
  const { selectCategory} = useSelector((state:RootState)=>state.categories) 
  const { selectBrand ,selectSizes} = useSelector((state:RootState)=>state.brands)
  const {products}=useSelector((state:RootState)=>state.products);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState('');
  const [selectedSortDir ,setSelectedSortDir] = useState('Ascending');
  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= products.totalPages) {
      setCurrentPage(pageNumber);
    }
  };
  
  useEffect(() => {

    const fetchData = async () => {
      try {
       await dispatch(fetchProducts({selectCategory,selectBrand,selectSizes,search,selectedSort,currentPage,selectedSortDir,pageSize:10})).unwrap();    
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [currentPage,selectCategory,selectBrand,selectSizes,search,selectedSort ,selectedSortDir,dispatch]);






  const SortValue = 
    {
    '':'Default',
    'Name':'Product Name',
    'Price': 'Price',
    'StockQuantity' :'Available Product'
    ,'CategoryID':'Category',
    'BrandID':'Brand',
    "CreatedDate":'New Products'
  }
  const SortValueDir = 
  {
  'Ascending':'Ascending',
  'Descending':'Descending',
}

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSort(event.target.value);  
  };

  const handleSelectChangeDir = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSortDir(event.target.value);  
  };
 
  
  return (
    <div>
        <div className='flex justify-between items-center text-2xl lg:flex-row flex-col'>
            <Title text1='ALL' text2='COLLECTIONS'/>
              <div className='flex gap-2'>
                <select className='lg:text-sm text-xs border-[2px] w-fit py-2  rounded-sm' 
                 value={selectedSort} 
                 onChange={handleSelectChange}
                >
                    
                     { Object.entries(SortValue).map(([key,value])=>(
                        <option key={key} value={key}>Sort by: {value}  </option>
                      ))}
                </select>
                <select className='lg:text-sm text-xs border-[2px]  py-2  rounded-sm' 
                 value={selectedSortDir} 
                 onChange={handleSelectChangeDir}
                >
                    
                     { Object.entries(SortValueDir).map(([key,value])=>(
                        <option key={key} value={key}>Sort: {value}  </option>
                      ))}
                </select>
              </div>
                
        </div>
        <div className={`${!filterMenu ?'lg:grid-cols-4 ':'lg:grid-cols-5 '}grid grid-cols-2 md:grid-cols-3 gap-3 mt-4`}>
           {products.data && products.data.map((e:IproductData ) => 
              <Link to={`/product/${e.productID}`} key={e.productID} >
                <img src={e.imageURL} alt='' className='h-[250px] w-[230px]'  />
                <p className='text-sm pt-2'>{e.name} </p>
                <p className='font-medium text-sm'>${e.price} </p>
            </Link>
           )} 
        </div>
        <div className="mt-4 flex justify-end space-x-2">
          <button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 border rounded ${currentPage === 1 ? 'bg-gray-300' : 'bg-blue-500 text-white'}`}
          >
            First
          </button>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 border rounded ${currentPage === 1 ? 'bg-gray-300' : 'bg-blue-500 text-white'}`}
          >
            Previous
          </button>
          {Array.from({ length: products.totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              className={`px-4 py-2 border rounded ${currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}
            >
              {index + 1}
            </button>
          ))}
          
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= products.totalPages}
            className={`px-4 py-2 border rounded ${currentPage >= products.totalPages ? 'bg-gray-300' : 'bg-blue-500 text-white'}`}
          >
            Next
          </button>
          <button
            onClick={() => handlePageChange(products.totalPages)}
            disabled={currentPage >= products.totalPages}
            className={`px-4 py-2 border rounded ${currentPage >= products.totalPages ? 'bg-gray-300' : 'bg-blue-500 text-white'}`}
          >
          Last
        </button>
      </div>   


    </div>
  )
}

export default CollectionItems