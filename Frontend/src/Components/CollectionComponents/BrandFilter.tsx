/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../Redux/store';
import { fetchBrands, selectBrandHandler } from '../../Redux/Slices/brandSlice';

const BrandFilter = () => {
    const {brands , selectBrand} = useSelector((state:RootState)=>state.brands)
    const dispatch :AppDispatch= useDispatch();

    useEffect(()=>{
      dispatch(fetchBrands())
    },[dispatch])

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = event.target;
        dispatch(selectBrandHandler({value, checked}))

      };
  return (
    <ul className='mt-3 text-sm'>
        {(brands.length > 0) && brands.map((ele:any ,index: number) => (
            <li key={index}>
                <input type="checkbox" name="brands" checked={selectBrand.includes(ele.brandID)} value={ele.brandID} className='mr-2' onChange={handleCheckboxChange}/>
                {ele.brandName}
            </li>
        ))}
    
    </ul> 
  )
}

export default BrandFilter