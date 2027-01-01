import React from 'react'
import shop from '../../data/Shop/data'
import FluidGlass from './Fluidglass'
import Button from '../common/Button'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide, } from 'swiper/react'
import './Swiper.css'
import 'swiper/css';
import 'swiper/css/scrollbar';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';

import { Autoplay, Navigation, Pagination, Scrollbar } from 'swiper/modules'
import Productcard from '../common/Productcard'





const Homeshop = ({ wishlist = [], toggleWishlist = () => { } }) => {
    return (
        <div>

            <div className='grid grid-cols-2 p-3 items-center mt-5 md:grid-cols-2 md:justify-center md:mt-10 md:px-30'>

                {/* <h1 className='leading-none p-1 md:p-0 txt-primary text-secondary text-[22px] font-semibold md:font-bold md:text-[30px] md:leading-tight'>
                    Explore Collections
                </h1> */}
                <FluidGlass
                    className="txt-primary  "
                    text="Explore Collections"
                    textColor="#164333"
                    fontSize={35}
                    fontWeight={700}
                    shape="pill"
                    size={280}
                    refraction={1}
                    dispersion={0.35}
                    interaction="follow"
                    frost={0}
                    color="#ffffff"
                    tint={0.8}
                    reflection={1}
                    shadow={0.2}
                    elevation={0.4}
                    smoothness={1.5}
                    wobble={0.25}
                    fit
                    preset="Heavy"
                    spin={0.3}
                    idle
                    morphOnClick
                    intro
                />


                <div className='text-2 txt-secondary justify-self-end'>
                    <Button />
                </div>

            </div>

            {/* SWIPER SLIDER */}

            <div className='relative p-5 md:p-0 mt-0 md:mt-5 max-w-6xl mx-auto'>
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, Autoplay]}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true
                    }}
                    loop={true}
                    spaceBetween={50}
                    slidesPerView={3}
                    navigation={{
                        nextEl: '.custom-next',
                        prevEl: '.custom-prev',
                    }}
                    autoplay={{ delay: 3000, disableOnInteraction: true }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                        },
                    }}
                >

                    {shop.map((data) => (
                        <SwiperSlide key={data.id}>
                            <Link
                                to={`/product/${data.id}`}
                                state={{ product: data }}
                                className="block"
                            >
                                <Productcard {...data} wishlist={wishlist} toggleWishlist={toggleWishlist} />
                                {/* <div className='txt-primary text-secondary mt-5 flex items-center justify-between'>
                                    <span className='text-[16px]'>{data.name}</span>
                                    <span className='text-3'>₹{data.price}</span>
                                </div>
                                <p className='text-3 mt-2 txt-primary'>{data.category}</p> */}
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <button type='button' className='custom-prev' aria-label='Previous slide'>
                    <span aria-hidden='true'>‹</span>
                </button>
                <button type='button' className='custom-next' aria-label='Next slide'>
                    <span aria-hidden='true'>›</span>
                </button>
            </div>


        </div>
    )
}

export default Homeshop
