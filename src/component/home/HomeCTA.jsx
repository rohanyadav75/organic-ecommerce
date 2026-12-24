import React from 'react'
import { abthero, cta } from '../../assest/images/img'
import Button from '../common/Button'
import homePage from '../../data/Home/data'

const { contact } = homePage

const HomeCTA = () => {
    return (
        <div>
            <div className='home-cta object-cover md:bg-[position:center_80%] bg-cover h-75 md:mt-15 md:h-auto md:object-cover' style={{ backgroundImage: `url(${cta})` }}>
                <div className='p-5 md:p-20 grid items-center  '>
                    <div className='txt-primary space-y-3 '>
                        <h1 className='font-bold text-[30px] md:text-5xl  md:mt-5 leading-tight text-third'>{contact.title}</h1>
                        <Button />
                    </div>

                </div>
            </div>

        </div>
    )
}

export default HomeCTA
