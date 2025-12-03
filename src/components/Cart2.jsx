import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { decreamentQty, DeleteAddToCartItem, increamentQty } from '../redux/createSlice';
import TotalPrice from './TotalPrice';
import { toast } from 'react-toastify';

const Cart2 = () => {
    const allAddToCartData = useSelector(state => state.food.addToCart)
    const dispatch = useDispatch()
  return (
    <>
    {allAddToCartData.length > 0 ?
        allAddToCartData.map(item => (
         <div key={item.id} className='bg-white w-full h-[120px] shadow-md flex justify-between p-2 mb-2 rounded-md overflow-hidden'>
        <div className='w-[70%] h-full rounded-md flex'>
            <img src={item.food_image} alt="" className='w-[40%] object-cover rounded-md'  />
            <div className='px-4 py-1 w-[60%] flex flex-col justify-between text-green-500 '>
                <p className='text-black text-md'>{item.food_name}</p>
                <div className='cursor-pointer border border-green-500 shadow-md rounded-md w-[100px] h-[35px] flex  justify-center items-center'>
                    <button className='text-xl w-full h-full flex justify-center items-center hover:bg-green-100 active:bg-green-400' onClick={() => dispatch(decreamentQty(item.id))}>-</button>
                    <span className='px-3 h-full bg-gray-200 flex justify-center items-center text-lg'>{item.qty}</span>
                    <button className='text-xl flex justify-center items-center active:bg-green-400 hover:bg-green-100 w-full h-full' onClick={() => dispatch(increamentQty(item.id))}>+</button>
                </div>
            </div>
        </div>

        <div className='flex flex-col  items-end justify-between pr-2'>
            <h1 className='text-xl font-bold text-green-500'>Rs {item.price}/-</h1>
            <RiDeleteBin6Line onClick={() => {dispatch(DeleteAddToCartItem(item.id)), toast.error('Item Removed...')}} className='text-2xl mb-3 text-red-400 cursor-pointer hover:text-red-500' />
        </div>
    </div>
    ))
    : <div className='bg-green-100 w-full flex justify-center mt-5 items-center text-gray-400 text-2xl'>Add To Cart Items...</div> }
   <TotalPrice />
</>
  )}

export default Cart2
