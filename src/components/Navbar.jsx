import React, { useEffect, useState } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { FiShoppingBag } from "react-icons/fi";
import {useDispatch, useSelector} from 'react-redux'
import {searchItem} from '../redux/createSlice'
import { food_items } from './food';
import { RxCross1 } from "react-icons/rx";
import Cart2 from './cart2';



const Navbar = ({cate, setCate, setInputData}) => {
  const [input,setInput] = useState('')
  const dispatch = useDispatch()
  const [cross, setCross] = useState(false)
  const cart2Count = useSelector(state => state.food.addToCart)

  useEffect(() => {
    setInputData(input)
    const newList = food_items.filter(item => item.food_name.toLowerCase().includes(input.toLowerCase()))
    setCate(newList)
    dispatch(searchItem(cate))
  },[input])

  return (
    <>
    <div className='flex justify-between items-center h-20 py-2'>
      <div className='h-[60px] w-[60px] bg-white flex justify-center items-center shadow-md rounded-md'>
        <MdFastfood className='w-8 h-8 text-green-500'/>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className='flex md:w-[70%] w-[50%] bg-white h-[60px] items-center gap-5 px-3 shadow-md rounded-md'>
        <IoMdSearch className='w-5 h-5 text-green-500' />
        <input className=' w-full outline-none text-md' type="text" placeholder='Search Items...' 
        onChange={(e) => setInput(e.target.value)}
        value={input}
        />
      </form>
      <div className='relative h-[60px] w-[60px] bg-white flex justify-center items-center shadow-md rounded-md cursor-pointer'
      onClick={() => setCross(true)}
      >
        <div className='absolute top-0 right-2 text-green-600 font-semibold'>{cart2Count.length}</div>
        <FiShoppingBag className='w-8 h-8 text-green-500' />
      </div>
    </div>
    
    
      <div className={`w-full md:w-[40vw] h-full bg-white px-4 py-4 fixed top-0 right-0 transition-all duration-500 overflow-auto ${cross ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='flex justify-between items-center pb-3 mb-3  text-green-400 border-b'>
            <div>Order items</div>
            <RxCross1 className='text-2xl cursor-pointer hover:text-green-600' onClick={() => setCross(false)} />
        </div>
        <Cart2 />
    </div>

</>
  )
}

export default Navbar
