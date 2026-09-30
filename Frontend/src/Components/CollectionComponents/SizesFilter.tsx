/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../Redux/Store';
import { selectSizeHandler } from '../../Redux/Slices/brandSlice';

const SizesFilter =  () => {

    const {selectSizes , sizes} = useSelector((state : RootState) => state.brands)
    const dispatch :AppDispatch= useDispatch();
    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = event.target;
        dispatch(selectSizeHandler({value, checked }))
      };
  return (
    <ul className='mt-3 text-sm'>
    {sizes.length >0 && sizes.map((ele:string ,index: number) => (
        <li key={index}>
            <input type="checkbox" name="sizes" checked={selectSizes.includes(ele)} value={ele} className='mr-2' onChange={handleCheckboxChange}/>
            {ele}
        </li>
    ))}
    
</ul> 
  )
}

export default SizesFilter