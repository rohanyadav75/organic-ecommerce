import React from 'react'
import { Link } from 'react-router-dom'
import homePage from '../../data/Home/data'
import Categorycard from '../common/Categorycard'

const Homecategory = ({ mobileOnly = false }) => {
    const { category = [] } = homePage;

    return (
        <div>

            {!mobileOnly && (
                <div className="hidden md:grid p-2 grid-cols-5 justify-items-center shadow-md">
                    {category.map(item => (
                        <Link
                            key={item.id}
                            to="/shop"
                            state={{ ingredient: item.name }}
                        >
                            <Categorycard image={item.image} name={item.name} />
                        </Link>
                    ))}
                </div>
            )}

            <div className={`${mobileOnly ? 'grid' : 'grid md:hidden'} grid-cols-3 gap-y-3`}>
                {category.map(item => (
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
