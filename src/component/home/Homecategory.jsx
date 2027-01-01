import React from 'react'
import { Link } from 'react-router-dom'
import homePage from '../../data/Home/data'
import Categorycard from '../common/Categorycard'

const Homecategory = ({ mobileOnly = false }) => {
    const { category = [] } = homePage;

    return (
        <div>
            <h1 className='px-4 mt-5 text-secondary md:text-center md:hidden text-[22px] txt-primary'>Ingredients</h1>
            {!mobileOnly && (
                <div className="hidden mt-2 md:mt-0 md:grid p-2 grid-cols-5 justify-end shadow-md">
                    {category.map(item => (
                        <Link
                            key={item.id}
                            to="/shop"
                            state={{ ingredient: item.name }}
                            className='border-l border-secondary  first:border-l-0'
                        >
                            <Categorycard image={item.image} name={item.name} />
                        </Link>
                    ))}
                </div>
            )}

            <div className={`${mobileOnly ? 'grid' : 'grid md:hidden'}  grid-cols-2 `}>
                {category.slice(1, 5).map(item => (
                    <Link
                        key={item.id}
                        to="/shop"
                        state={{ ingredient: item.name }}
                    >
                        <Categorycard
                            image={item.image}
                            name={item.name}
                            variant={mobileOnly ? "footer" : "home"}
                        />                    </Link>
                ))}
            </div>

        </div>
    );
};

export default Homecategory;
