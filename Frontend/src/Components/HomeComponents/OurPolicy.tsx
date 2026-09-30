import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around items-center sm:py-10 sm:gap-0 gap-6'>
      <div className='flex flex-col items-center justify-center  '>
          <img className='w-14' src={assets.exchange_icon} alt=''/>
          <p className='font-semibold'>Easy Exchange Policy</p>
          <p className='text-gray-500'>We offer hassle free exchange policy</p>
      </div>
      <div className='flex flex-col items-center justify-center'>
          <img className='w-14'  src={assets.quality_icon} alt=''/>
          <p className='font-semibold '>7 Days Return Policy</p>
          <p className='text-gray-500'>We provide 7 days free return policy</p>
      </div>
      <div className='flex flex-col items-center justify-center'>
          <img className='w-10 pt-3 ' src={assets.support_img} alt=''/>
          <p className='font-semibold mt-1'>Best customer support</p>
          <p className='text-gray-500'>we provide 24/7 customer support</p>
      </div>

    </div>
  )
}

export default OurPolicy