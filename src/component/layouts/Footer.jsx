import React from 'react'
import './Footer.css'
import { logo } from '../../assest/images/img'
import { Link } from 'react-router-dom'
import data from '../../data/Shop/data'
import { GoChevronRight } from 'react-icons/go'
import Homecategory from '../home/Homecategory'

const Footer = () => {

  const ingredient = [...new Set(data.flatMap((item) => item.ingredients))];
  const skin = [...new Set(data.flatMap((item) => item.skinType).flat())];

  return (
    <>
      <div className='md: w-full bg-secondary'>

        {/* Footer Grid */}
        <ul className='color-third grid  md:grid-cols-5  md:gap-10 py-5 md:px-10'>


          {/* Logo */}
          <li className='text-3 md:pt-5'>
            <img src={logo} className='h-auto w-40 object-cover' alt='Leelaraj' />
          </li>

          

          {/* Quick Link */}
          <li className='left-line p-5'>
            <p className='footer-heading txt-primary'>Quick Link</p>

            <div className='txt-secondary nav space-y-0.5'>
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Shop', '/shop'],
                ['Contact', '/contact']
              ].map(([name, path]) => (
                <p key={path}>
                  <Link to={path} className='flex items-center hover:text-fourth hover:transition-all hover:scale-98'>
                    {name}
                    <GoChevronRight className='ml-auto' />
                  </Link>
                </p>
              ))}
            </div>
          </li>

          {/* Ingredients */}
          <li className='left-line p-5'>
            <p className='footer-heading txt-primary'>Ingredients</p>

            <div className='txt-secondary nav space-y-0.5'>
              {ingredient.map((item) => (
                <p key={item}>
                  <Link to='/shop' className="flex  md:w-full items-center hover:text-fourth hover:transition-all hover:scale-98"
                    state={{ ingredient: item }}>
                    {item}
                    <GoChevronRight className='ml-auto' />

                  </Link>
                </p>
              ))}
            </div>
          </li>

          {/* Multiple Ingredients */}
          <li className='left-line p-5'>
            <p className='footer-heading txt-primary'>Products</p>

            <Homecategory mobileOnly={true} />
          </li>

          {/* Skin Type */}
          <li className='left-line p-5'>
            <p className='footer-heading txt-primary'>Skin Type</p>

            <div className='txt-secondary nav '>
              {skin.map((item) => (
                <p key={item}>
                  <Link to='/shop' className="flex w-full items-center hover:text-fourth hover:transition-all hover:scale-98"
                    state={{ skinType: item }}>
                    {item}
                    <GoChevronRight className='ml-auto' />
                  </Link>

                </p>
              ))}
            </div>
          </li>

        </ul>

        {/* Copyright Links */}
        <div className='border-t border-white text-3 text-white py-3'>
          <ul className='flex justify-center md:gap-5'>
            <li>Privacy Policy |</li>
            <li>Term & Condition |</li>
            <li>Shipping Policy |</li>
            <li>Return & Refund |</li>
            <li>FAQ</li>
          </ul>
        </div>

      </div>
    </>
  )
}

export default Footer