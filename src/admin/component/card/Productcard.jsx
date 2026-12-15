import { percent } from 'motion'
import React from 'react'

const Productcard = ({ products}) => {
    return (
        <div>
            <div className='bg-white font-primary p-5 pb-12 rounded-2xl shadow-md '>
                <h1 className='font-semibold font-secondary'>Popular Products</h1>
                {products.map((data) => (
                    <>
                        <div key={data.name} className='mt-4 space-y-8 '>
                            <div className='flex justify-between'>
                                <span className='text-3 font-medium '>{data.name}
                                </span>
                                <span className='text-3  rounded-2xl py-1 px-1'>{data.percent}</span>
                            </div>
                        </div>

                        <div className='bg-slate-300 rounded-2xl h-2 w-full'>
                            <div className='h-2 rounded-2xl bg-primary' style={{ width: data.percent }}>

                            </div>
                        </div>
                    </>

                ))}

            </div>
        </div>
    )
}

export default Productcard
