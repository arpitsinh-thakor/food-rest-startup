
import React, { useState } from 'react'
import Image from 'next/image';
import { carouselData } from '../utils/constants'; 
import CarouselCard from './CarouselCard';
import CarouselShimmer from './Shimmers/CarouselShimmer';

const Carousel = () => {
    const images = carouselData;

    const [loading, setLoading] = useState(false);

     // fetch img from cloudinary via backend 

    if(loading) {
        return (
            <CarouselShimmer />
        )
    }
  return (
    <div className=' flex flex-col w-full'>
        <div
            className='w-full '
            >
            <CarouselCard images={images} />
        </div>
        
    </div>
  )
}

export default Carousel