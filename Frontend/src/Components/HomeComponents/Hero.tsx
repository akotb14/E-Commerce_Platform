import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'

const Hero = () => {
  return (
    <section className='flex sm:flex-row flex-col border mt-14 border-gray-400'>
      {/*Hero left side */}
      <div className='sm:w-1/2 w-full flex  items-center  justify-center p-10 smp-0'>
          <div className='text-[#414141]'>
            <div className='flex  items-center gap-2'>
            <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
            <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
          </div>
          
            <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>
          
          <div className='flex  items-center gap-2'>
            
            <p className='font-semibold text-sm md:text-base'>SHOP NOW</p>
             <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
          </div>
          </div>
      </div>
      {/*Hero left side */}
      <img src={assets.a1} className='sm:w-1/2 w-full'   alt=''/>
    </section>
  )
}

export default Hero