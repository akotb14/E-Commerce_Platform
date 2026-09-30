/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../Redux/store';
import { fetchCategories, selectCategoryHandler } from '../../Redux/Slices/categorySlice';

const CategoryFilter = () => {
    const {categories , selectCategory} = useSelector((state:RootState)=>state.categories)
    const dispatch: AppDispatch = useDispatch();

    useEffect(()=>{
      dispatch(fetchCategories())
    },[dispatch])

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = event.target;
        dispatch(selectCategoryHandler({ value ,checked}))
    };

  return (
    <ul className='mt-3 text-sm'>
      {categories.length >0 && categories.map((ele:any ,index: number) => (
          <li key={index}>
              <input type="checkbox" name="categories" checked={selectCategory.includes(ele.categoryID)} value={ele.categoryID} className='mr-2' onChange={handleCheckboxChange}/>
              {ele.categoryName}
          </li>
      ))}
    </ul> 
  )
}

export default CategoryFilter