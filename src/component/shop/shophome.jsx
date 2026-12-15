import React from 'react'
import {shophero} from '../../assest/videos/video'

const Shophome = () => {
    return (
        <div>
            <div className='mt-15'>
                <video src={shophero} alt="Shop hero" autoPlay loop muted className="w-full h-[500px] object-cover"
                />
                <div className='absolute top-0  w-full h-full grid md:grid content-center items-center gap-y-2 justify-start  pl-10'>
                    <p className='text-[12px] w-fit md:text-white text-3 uppercase '>Handcrafted Natural Care</p>
                    <h1 className='text-6xl txt-primary text-white font-bold'>Find Your <span className='text-secondary'>Everyday</span> <br /> Natural Essentials </h1>
                    <p className='w-fit md:txt-secondary md:w-100 text-white '>Explore our collection of handmade soaps, thoughtfully crafted with simple plant-based ingredients like Neem, Aloe Vera, Turmeric, and more.
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Shophome
