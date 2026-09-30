/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {  useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import CategoryFilter from './CategoryFilter';
import BrandFilter from './BrandFilter';
import SizesFilter from './SizesFilter';


const SiderBar = ({onHandleProductClick}:any) => {
    const [filterMenu ,setFilterMenu]= useState(false)
   
    
    const setfilterMenuHandler =()=>{
        onHandleProductClick(filterMenu)
        setFilterMenu(!filterMenu)
    }
  return (
    <div  >
        <div className='flex items-center gap-3'>
            <p className='font-normal text-xl'>FILTERS</p>
            <div onClick={()=>setfilterMenuHandler()} className={`${filterMenu ? "rotate-90":"rotate-0"} w-2  cursor-pointer`} >       
             <img src={assets.dropdown_icon} alt=''/>
        </div>
        </div>
        {filterMenu && 
        <div className={`${!filterMenu ? "hidden":""}`}>
      
            <div className='border border-gray-300 px-5 py-3 mt-5 '>
                <p className='font-medium'>CATEGORIES</p>
                <CategoryFilter  />
            </div>
        
        

            <div className='border border-gray-300 px-5 py-3 mt-5 text-sm'>
                <p className='font-medium'>BRANDS</p>
                <BrandFilter />

            </div>


            <div className='border border-gray-300 px-5 py-3 mt-5 text-sm'>
                <p className='font-medium'>BRANDS</p>
                <SizesFilter />
            </div>
        </div>
    }
    </div>
  )
}

export default SiderBar


