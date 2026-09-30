/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'
import { AppDispatch, RootState } from '../../Redux/Store'
import { useDispatch } from 'react-redux'
import { openSearchHandler } from '../../Redux/Slices/uiSlice'
import { useSelector } from 'react-redux';

const SearchBar = ({search ,setSearch}:any) => {
  const dispatch :AppDispatch = useDispatch();
  const {searchUI} = useSelector((state :RootState)=>state.UI)
  const searchChangeHandler =(e: React.ChangeEvent<HTMLInputElement> ): void=>{
    setSearch(e.target.value)
  } 
  return (
    <div className={`${searchUI ? "":"hidden"}  border-b py-5 bg-gray-50 `}>
        <div className=' w-3/6 mx-auto  flex items-center  '>
         <div className='border rounded-3xl pl-6 pr-3 border-black p-1 w-full flex justify-between items-center'>
          <input type='text'
            placeholder='Search'
            value={search}
            className='bg-inherit w-full outline-none'
            onChange={(e)=>searchChangeHandler(e)}
            />
            <img className=' h-4' src={assets.search_icon} alt='' />
          </div>
          <img className='w-4 ml-2 cursor-pointer' onClick={()=>dispatch(openSearchHandler(false))} src={assets.cross_icon} alt=''/>
        </div>
      
    </div>
  )
}

export default SearchBar