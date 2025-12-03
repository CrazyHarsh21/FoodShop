import React from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify';

const TotalPrice = () => {
  const cartData = useSelector(state => state.food.addToCart)
  const subTotal = cartData.reduce((total,item) => total + item.qty*item.price , 0);
  const deliveryFee = 20;
  const taxes = Math.floor((subTotal*5)/100)
  const total = subTotal + deliveryFee + taxes;
  return (
    <>
       {subTotal > 0 ?  
    <div className=' mt-5 border-t w-[90%] mx-auto'>
      <div className='flex flex-col my-3 w-full'>
          <div className='flex justify-between'>
            <p>Subtotal</p>
            <h3 className='text-green-500 font-medium'>Rs {subTotal}/-</h3>
          </div>
          <div className='flex justify-between'>
            <p>Delivery Fee</p>
            <h3 className='text-green-500 font-medium'>Rs {subTotal > 0 ? deliveryFee : 0}/-</h3>
          </div>
          <div className='flex justify-between'>
            <p>Taxes</p>
            <h3 className='text-green-500 font-medium'>Rs {taxes}/-</h3>
          </div>
      </div>

       <div className=' border-t w-full'>
        <div className='mt-2 flex justify-between text-xl font-semibold'>
           <p>Total</p>
           <h3 className='text-green-600'>Rs {subTotal>0 ?total : 0}/-</h3>
        </div>
        <button className='w-full bg-green-500 py-2 rounded-md mt-3 text-white hover:bg-green-600'
        onClick={() => toast.success("Order Ready to Ship...")}
        >Place Order</button>
      </div>
    </div>   : null
       }
</>
  )
}

export default TotalPrice
