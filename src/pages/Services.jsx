import React from 'react'
import servicesphoto from '../assets/servicesphoto.jpg'

const Services = () => {
  return (
    <div>
      <div className='flex flex-row-reverse gap-10'>
        <img src={servicesphoto} alt="" className='right-0 sticky my-5 rounded-l-4xl h-130 w-170 animate-slideLeft' />
        <div className="flex flex-col justify-center items-start animate-slideRight gap-4">
          <h1 className="text-4xl font-bold text-gray-800">🧰 Services</h1>
          <p className="text-xl text-gray-600 mt-2">
            We don't just plan trips — we craft experiences. <br /> Here's how we make your journey seamless and unforgettable:
            <ul className='flex flex-col justify-center items-start gap-4 mt-4'>
              <li>✨ <p className='font-bold'>✈️ Flight Booking</p>
                <p>Find the best fares across the globe with flexible options and zero hassle.</p>
              </li>
              <li>🌿 <p className='font-bold'>Bali</p> — Tranquility meets adventure</li>
              <li>🏔️ <p className='font-bold'>Switzerland </p> — Nature's masterpiece</li>
              <li>🏙️ <p className='font-bold'>Tokyo</p> — Tradition and technology in sync</li>
              <li><p className='font-bold'>And Many More...</p></li>
            </ul>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Services