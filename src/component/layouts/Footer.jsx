import React, { useState } from 'react'
import './Footer.css'
import { logo } from '../../assest/images/img'
import { Link } from 'react-router-dom'
import data from '../../data/Shop/data'
import { GoChevronRight } from 'react-icons/go'
import Homecategory from '../home/Homecategory'
import { TfiPlus, TfiMinus } from 'react-icons/tfi'

// UI
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


const Footer = () => {
  const [expanded, setExpanded] = useState(null)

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
          <li className='hidden md:block left-line p-5'>
            <div className='flex items-center justify-between md:border-none md:pt-0 border-t-1 pt-5'>
              <p className='footer-heading txt-primary'>Quick Link</p>
              <TfiPlus className='md:hidden' />
            </div>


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
                    <GoChevronRight className=' hidden md:block  ml-auto' />
                  </Link>
                </p>
              ))}
            </div>
          </li>

          <li className='md:hidden !p-3'>
            <Accordion expanded={expanded === ''}
              onChange={() =>
                setExpanded(expanded === '' ? null : '')
              } className=' !rounded-none !shadow-none !bg-secondary !border-t-1  !text-white '>
              <AccordionSummary

                expandIcon={
                  expanded === '' ? <TfiMinus className="!text-white" /> : <TfiPlus className="!text-white" />
                }              >
                <Typography className='!pb-0' >Quick Link </Typography>
              </AccordionSummary>

              <AccordionDetails className=' !pt-0 !pb-0'>
                <Typography className='!pt-0'>
                  {[
                    ['Home', '/'],
                    ['About', '/about'],
                    ['Shop', '/shop'],
                    ['Contact', '/contact']
                  ].map(([name, path]) => (
                    <p key={path}>
                      <Link to={path} className='flex items-center hover:text-fourth hover:transition-all hover:scale-98'>
                        {name}
                        <GoChevronRight className=' hidden md:block  ml-auto' />
                      </Link>
                    </p>
                  ))}

                </Typography>

              </AccordionDetails>
            </Accordion>
          </li>

          {/* Ingredients */}
          <li className='hidden md:block left-line p-5'>
            <div className='flex items-center justify-between md:border-none md:pt-0 border-t-1 pt-5'>
              <p className='footer-heading txt-primary'>Ingredients</p>
              <TfiPlus className='md:hidden' />
            </div>

            <div className='txt-secondary nav space-y-0.5'>
              {ingredient.map((item) => (
                <p key={item}>
                  <Link to='/shop' className="flex  md:w-full items-center hover:text-fourth hover:transition-all hover:scale-98"
                    state={{ ingredient: item }}>
                    {item}
                    <GoChevronRight className='hidden md:block ml-auto' />

                  </Link>
                </p>
              ))}
            </div>
          </li>

          {/* Accordian for mobile */}
          <li className='md:hidden !p-3'>
            <Accordion expanded={expanded === 'ingredient'}
              onChange={() =>
                setExpanded(expanded === 'ingredient' ? null : 'ingredient')
              } className=' !rounded-none !shadow-none !bg-secondary !border-t-1  !text-white '>
              <AccordionSummary

                expandIcon={
                  expanded === 'ingredient' ? <TfiMinus className="!text-white" /> : <TfiPlus className="!text-white" />
                }              >
                <Typography className='!pb-0' >Ingredients</Typography>
              </AccordionSummary>

              <AccordionDetails className=' !pt-0 !pb-0'>
                <Typography className='!pt-0'>
                  {ingredient.map((item) => (
                    <p key={item}>
                      <Link to='/shop' className="flex w-full items-center hover:text-fourth hover:transition-all hover:scale-98"
                        state={{ ingredient: item }}>
                        {item}
                        <GoChevronRight className='hidden md:block  ml-auto' />
                      </Link>

                    </p>
                  ))}</Typography>

              </AccordionDetails>
            </Accordion>
          </li>

          {/* Products */}
          <li className='hidden md:block left-line p-5'>
            <div className='flex items-center justify-between md:border-none md:pt-0 border-t-1 pt-5'>
              <p className='footer-heading txt-primary'>Products</p>
              <TfiPlus className='md:hidden' />
            </div>

            <Homecategory mobileOnly={true} />
          </li>

          {/* Accordian for mobile */}
          <li className='md:hidden !p-3'>
            <Accordion expanded={expanded === 'products'}
              onChange={() =>
                setExpanded(expanded === 'products' ? null : 'products')
              } className=' !rounded-none !shadow-none !bg-secondary !border-t-1  !text-white '>
              <AccordionSummary

                expandIcon={
                  expanded === 'products' ? <TfiMinus className="!text-white" /> : <TfiPlus className="!text-white" />
                }              >
                <Typography className='!pb-0' >Products</Typography>
              </AccordionSummary>

              <AccordionDetails className=' !pt-0 !pb-0'>
                <Typography className='!pt-0'>
                  <Homecategory mobileOnly={true} />
                </Typography>

              </AccordionDetails>
            </Accordion>
          </li>

          {/* Skin Type */}
          <li className='hidden md:block left-line p-5'>
            <div className='flex items-center justify-between md:border-none md:pt-0 border-t-1 pt-5'>
              <p className='footer-heading txt-primary'>Skin Type</p>
              <TfiPlus className='md:hidden' />
            </div>

            <div className='txt-secondary nav '>
              {skin.map((item) => (
                <p key={item}>
                  <Link to='/shop' className="flex w-full items-center hover:text-fourth hover:transition-all hover:scale-98"
                    state={{ skinType: item }}>
                    {item}
                    <GoChevronRight className='hidden md:block  ml-auto' />
                  </Link>

                </p>
              ))}
            </div>
          </li>

          {/* Accordian for mobile */}
          <li className='md:hidden !p-3'>
            <Accordion expanded={expanded === 'skin'}
              onChange={() =>
                setExpanded(expanded === 'skin' ? null : 'skin')
              } className=' !rounded-none !shadow-none !bg-secondary !border-t-1  !text-white '>
              <AccordionSummary

                expandIcon={
                  expanded === 'skin' ? <TfiMinus className="!text-white" /> : <TfiPlus className="!text-white" />
                }              >
                <Typography className='!pb-0' >Skin Type</Typography>
              </AccordionSummary>

              <AccordionDetails className=' !pt-0 !pb-0'>
                <Typography className='!pt-0'>
                  {skin.map((item) => (
                    <p key={item}>
                      <Link to='/shop' className="flex w-full items-center hover:text-fourth hover:transition-all hover:scale-98"
                        state={{ skinType: item }}>
                        {item}
                        <GoChevronRight className='hidden md:block  ml-auto' />
                      </Link>

                    </p>
                  ))}</Typography>

              </AccordionDetails>
            </Accordion>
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