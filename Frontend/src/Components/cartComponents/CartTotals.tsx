import Title from '../Title'

interface CartTotalsDetail{
    text1: string,
    text2: string,
    ShippingFee? :number,
    SubTotal:number
}

const CartTotals = ({text1,text2,SubTotal,ShippingFee=0} : CartTotalsDetail) => {   
    
  return (
    <>
        <div className='sm:text-2xl mb-4 text-start '> <Title text1={text1} text2={text2}/></div>
        <div >
            <div className='flex justify-between items-center border-b'>
                <p>Subtotal</p>
                <p>$ {SubTotal}</p>
            </div>
           
                <div className='flex justify-between items-center border-b'>
                    <p>Shipping Fee</p>
                    <p>$ {ShippingFee}</p>
                </div>
                <div className='flex justify-between items-center border-b'>
                    <p>Total</p>
                    <p>$ {SubTotal+ShippingFee}</p>
                </div>
           
           
        </div> 
    </>
  )
}

export default CartTotals