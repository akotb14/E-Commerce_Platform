

interface TitleProps {
    text1: string;
    text2: string;
  }

const Title = ({text1 ,text2 }:TitleProps) => {
  return (
    <div className='inline-flex items-center gap-2 '>
        <p className=' text-gray-500 '>{text1} <span className='text-black font-medium'>{text2}</span></p>
        <p className='sm:w-12 w-8  h-[2px] bg-gray-700 mt-2'></p>
    </div>
  )
}

export default Title