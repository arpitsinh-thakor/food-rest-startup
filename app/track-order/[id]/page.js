
import React, { use } from 'react'

const TrackOrderIdPage = ({params}) => {

    const { id } = use(params);

  return (
    <div className="w-full p-4 mx-auto 
    bg-gradient-to-r from-[#ff9a56] to-[#ffb366]
    flex items-center justify-center min-h-screen">
      <div className='w-2/3'>
        <h1 className="text-3xl text-white mt-4 font-bold mb-6 text-center">Track Your Order</h1>
        <p className="text-white text-lg mb-4">Order ID: {id}</p>
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
          <p className="text-gray-700">Tracking information for order ID: {id} will be displayed here.</p>
        <p className="text-gray-500 mt-2">Please check back later for updates.</p>
        </div>
      </div>
    </div>
  )
}

export default TrackOrderIdPage