import React from 'react'
import homephoto from '../assets/homephoto.jpg'

const Home = () => {
  return (
    <div className="">
      <div className='flex flex-row gap-17'>
        <img src={homephoto} alt="" className='left-0 sticky my-5 rounded-r-4xl h-130 w-170 animate-slideRight' />
        <div className="flex flex-col justify-center items-start gap-5 animate-slideLeft">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-700 via-yellow-500 to-yellow-200 bg-clip-text text-transparent">Wander Far. Discover More.</h1>
          <p className="text-lg text-gray-600 mt-2">Explore breathtaking destinations, unforgettable adventures, <br /> and hidden gems across the globe — all in one place..</p>
          <button className='bg-blue-700 px-6 py-3 text-white rounded-xl hover:bg-blue-600 transition cursor-pointer'>🧭 Start Your Journey</button>
        </div>
      </div>
    </div>
  )
}

export default Home