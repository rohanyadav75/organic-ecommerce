
import React from 'react'
import '../home/Homecategory.css'

const Categorycard = ({ image, name, variant = "home" }) => {

    return (
        <>
            {/* FOR DESKTOP - HOME */}
            {variant === "home" && (
                <div className='hidden md:flex flex-col  items-center'>
                    <img
                        className='catimg border-3 border-primary/30 p-1 transition-all hover:border-fourth hover:scale-105'
                        src={image}
                        alt={name}
                    />
                    <span className='text-sm mt-2'>{name}</span>
                </div>
            )}

            {/* FOR MOBILE - HOME */}
            {variant === "home" && (
                <div className='md:hidden flex flex-col items-center'>
                    <img
                        className='h-30 rounded-lg transition-all hover:border-fourth hover:scale-105'
                        src={image}
                        alt={name}
                    />
                    <span className='text-sm mt-2'>{name}</span>
                </div>
            )}

            {/* FOR FOOTER - BOTH SCREENS */}
            {variant === "footer" && (
                <div className='grid  items-center'>
                    <img
                        className='h-20 w-25  md:h-auto md:w-12 object-cover mt-2 rounded-lg transition-all hover:border-fourth hover:scale-105'
                        src={image}
                        alt={name}
                    />
                    {/* <span className='text-3 mt-2'>{name}</span> */}
                </div>
            )}
        </>
    )
}

export default Categorycard
