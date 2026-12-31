import React from 'react'
import data from '../../data/Shop/data'
import { img } from 'motion/react-client'
import { BsArrowUpRightCircle } from 'react-icons/bs'
const Productcard2 = () => {
    return (
        <>
            <div className="grid md:grid-cols-4 p-4 mx-auto md:mt-10 gap-10 mb-10 ">
                {data.slice(1, 5).map((item) => (
                    <>
                        <div className='relative '>
                            <img className=' h-60 md:h-auto w-full object-cover rounded-2xl ' src={item.image} alt="" />
                            <div className='absolute grid content-center inset-0  rounded-2xl bg-secondary/80 text-white'>
                                <div className='p-5 content-center'>
                                    <h1 className='text-3'>{item.category}</h1>
                                    <h1 className='txt-primary font-[100] text-[22px]'>{item.name}</h1>
                                    <hr className='color-white mt-3' />
                                    <div className='flex items-center justify-between mt-4'>
                                        <h1 className='font-light txt-primary text-[18px] '>Explore Soap</h1>
                                        <BsArrowUpRightCircle style={{fontSize:30}} />
                                    </div>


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
