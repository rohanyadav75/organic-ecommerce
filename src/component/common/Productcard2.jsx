import React from 'react'
import data from '../../data/Shop/data'
import { img } from 'motion/react-client'
const Productcard2 = () => {
    return (
        <>
            <div className="grid md:grid-cols-4 mx-auto md:mt-10 w-6xl gap-10 mb-10 ">
                {data.slice(1, 5).map((item) => (
                    <>
                        <div className='relative '>
                            <img className=' h-70 w-full object-cover rounded-2xl ' src={item.image} alt="" />
                            <div className='absolute top-0 grid content-center inset-0  rounded-2xl bg-secondary/80 text-white'>
                                <div className='p-5'>
                                    <h1 className='text-3'>{item.category}</h1>
                                    <h1 className='txt-primary font-[100] text-[22px]'>{item.name}</h1>
                                    <hr className='color-white mt-3'/>
                                    <h1 className='font-light txt-primary text-[18px] mt-4'>Explore Soap</h1>
                                </div>
                            </div>
                        </div>

                    </>
                ))}
            </div>

        </>
    )
}

export default Productcard2
