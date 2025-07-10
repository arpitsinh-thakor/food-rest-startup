
import React, { useState, useEffect } from 'react'
import Image from 'next/image';
import { carouselData } from '../utils/constants'; 
import CarouselCard from './CarouselCard';
import CarouselShimmer from './Shimmers/CarouselShimmer';

const Carousel = () => {

    const [images, setImages] = useState([carouselData]);
    const [loading, setLoading] = useState(false);

    const fetchImages = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/public/carousel');
            const data = await response.json();
            if (data && data.images) {
                setImages(data.images);
            } else {
                console.error("No images found");
            }
        } catch (error) {
            console.error("Error fetching images:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchImages();
    }, []);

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