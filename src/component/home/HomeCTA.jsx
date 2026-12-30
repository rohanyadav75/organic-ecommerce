import React from 'react'
import { abthero, cta } from '../../assest/images/img'
import Button from '../common/Button'
import homePage from '../../data/Home/data'

const { contact } = homePage

const HomeCTA = () => {
    return (
        <div>
            <div className='home-cta object-cover md:bg-[position:center_80%] bg-cover h-40 md:mt-15 md:h-80 md:object-cover'
                style={{ backgroundImage: `url(${cta})` }}>

                <div className='p-5 flex items-center h-full'>
                    <div className='txt-primary space-y-2'>
                        <h1 className='font-bold text-[24px] md:text-5xl md:mt-5 leading-tight text-third'>
                            {contact.title}
                        </h1>
                        <Button />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default HomeCTA
