import React from 'react'
import explorephoto from '../assets/explorephoto.jpg'

const Explore = () => {
  return (
    <div>
      <div className='flex flex-row gap-37'>
        <img src={explorephoto} alt="" className='left-0 sticky my-5 rounded-r-4xl h-130 w-170 animate-slideRight' />
        <div className="flex flex-col justify-center items-center p-5 animate-slideLeft">
          <h1 className="text-4xl font-bold text-gray-800">Welcome to Our Site</h1>
          <p className="text-lg text-gray-600 mt-2">Explore our services and offerings.</p>
        </div>
      </div>
    </div>
  )
}

export default Explore