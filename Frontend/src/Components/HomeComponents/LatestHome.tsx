import React from 'react'

const LatestHome = () => {
  return (
    <div className='flex flex-col justify-center items-center my-8 '>
       <p className='font-semibold sm:text-2xl text-xl'>Subscribe now & get 20% off</p>
       <p className='text-gray-400 text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
       <form className='flex my-4'>
            <input 
                type='text'
                placeholder='Enter Your Email'
                className='border px-4 py-3 sm:w-[480px] w-full'
            />
            
            <button className='bg-black text-gray-100 px-3'>
                SUBSCRIBE
            </button>
       </form>
    </div>
  )
}

export default LatestHome