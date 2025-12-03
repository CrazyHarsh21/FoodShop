import React, { useState } from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import {useDispatch} from 'react-redux'
import { addToCartItem } from '../redux/createSlice';
import { toast } from 'react-toastify';

const FoodItems = ({food_name,food_category,food_type,food_image,price,id,qty}) => {
  const dispatch = useDispatch()
    
  return (
    <div className='mb-5'>
      <div className='sm:w-[230px] w-[300px] h-[340px]  sm:h-[300px] flex justify-between flex-col bg-white rounded-md  mx-6 px-3 py-3'>
        <div>
            <img src={food_image} alt="" className='w-full sm:h-[150px] h-[180px] rounded-md object-cover' />
        </div>
        <div className='mb-3 my-1'>
            <h1 className='text-xl font-semibold'> {food_name} </h1>
        </div>
        <div className='flex justify-between items-center mb-3'>
            <h2 className='font-bold text-green-500'>Rs {price}/-</h2>
            <div className='flex  gap-2 justify-center items-center text-green-500 font-semibold'>
                {food_type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
                <div> {food_type} </div>
            </div>
        </div>
        <div onClick={() => {dispatch(addToCartItem({id,food_name,food_type,food_image,price,qty}));
         toast.success("Item Added..")}} 
         className='w-full bg-green-400 text-center py-2 rounded-md mt-2 hover:bg-green-500 active:bg-green-600'>
            <button  className='text-md text-white'>Add to dish</button>
        </div>
      </div>
    </div>
  )
}

export default FoodItems
