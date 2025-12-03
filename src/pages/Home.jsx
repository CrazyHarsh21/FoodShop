import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Categories  from '../components/Category'
import FoodItems from '../components/FoodItems'
import { food_items } from '../components/food'
import { useSelector } from 'react-redux'

const Home = () => {
const [cate, setCate] = useState(food_items)
const [inputData, setInputData] = useState('')

function filterItem(category){
  if (category === "All") {
    setCate(food_items)
  }else{
    let newList = food_items.filter(item => item.food_category === category)
    setCate(newList)
  }
}


  return (
    <>
    <div className='min-h-screen w-full bg-sky-100 sm:px-10 px-2'>
      <Navbar cate={cate} setCate={setCate} setInputData={setInputData} />
      <ul className='container flex flex-wrap justify-center items-center mt-5 gap-5 mb-8'>
        {inputData.length > 0 ? null :
        Categories.map(item => {
          return (
            <div 
            key={item.id} 
            className='active:bg-green-500 rounded-md shadow-md w-[120px] h-[120px] bg-white flex flex-col justify-center items-center gap-2' 
            onClick={() => filterItem(item.name)}
            >
              <li className='text-green-600 font-bold'>{item.image}</li>
              <li className='text-md font-semibold'>{item.name}</li>
            </div>
          )
        })
      }
      </ul>

      <ul className='flex flex-wrap justify-center items-center mx-6'>
        { cate.length === 0 ? <div className='text-xl text-gray-500 flex justify-center'>Item Not Found</div>
         : cate.map(data => {
            return (
              <li key={data.id}>
                   <FoodItems qty={data.food_quantity} id={data.id} food_name={data.food_name} food_category={data.food_category} food_type={data.food_type} food_image={data.food_image} price={data.price} />
              </li>
            )
          }) 

        }
      </ul>
    </div>
    </>
  )
}

export default Home
