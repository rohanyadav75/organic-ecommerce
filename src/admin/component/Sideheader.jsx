import React from 'react'

const Sideheader = ({ search, setSearch }) => {
    return (
        <div>
            <div className="hidden md:grid p-5 h-auto shadow-md">
                    <input
                        type="text"
                        value={search}
                        placeholder='Search Product, Order, Customers ...'
                        onChange={(e) => setSearch(e.target.value)}
                        className='border-1 rounded-2xl p-1 pr-10 w-6/12'
                    />
                

            </div>
        </div>
    )
}

export default Sideheader
