import React from 'react'
import signinphoto from '../assets/signinphoto.jpg'

const Signin = () => {
  return (
    <div>
      <div className='flex flex-row-reverse gap-37'>
        <img src={signinphoto} alt="" className='left-0 sticky my-5 rounded-l-4xl h-130 w-170 animate-slideLeft' />
        <div className="flex flex-col justify-center items-center animate-slideRight">
          <h1 className="text-4xl font-bold text-gray-800">Welcome to Our Site</h1>
          <p className="text-lg text-gray-600 mt-2">Explore our services and offerings.</p>
        </div>
      </div>
    </div>
  )
}

export default Signin