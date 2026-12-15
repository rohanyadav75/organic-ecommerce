import React from 'react'

const Categorycard = ({ category = [] }) => {
    return (
        <div className='rounded-3xl border border-[#e8ebea] bg-white p-6 shadow-[0_10px_30px_rgba(22,67,51,0.08)]'>
            <div className='mb-6 flex items-center justify-between gap-3'>
                <div>
                    <p className='font-secondary text-[11px] font-bold uppercase tracking-[0.22em] text-[#164333]/60'>
                        Categories
                    </p>
                    <h2 className='mt-1 font-primary text-2xl font-bold text-[#164333]'>Top Categories</h2>
                </div>

                <span className='rounded-full bg-[#e8ebea] px-3 py-1 text-[11px] font-bold text-[#164333]'>
                    Live
                </span>
            </div>

            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                {category.map((data) => {
                    const statusStyle =
                        data.status?.toLowerCase() === 'active' || data.status?.toLowerCase() === 'available'
                            ? 'bg-[#43aa5c]/10 text-[#43aa5c]'
                            : 'bg-[#F8C32C]/15 text-[#164333]'

                    return (
                        <div
                            key={data.name}
                            className='group rounded-2xl border border-[#e8ebea] bg-gradient-to-br from-white to-[#f8faf9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#43aa5c]/40 hover:shadow-[0_18px_25px_rgba(67,170,92,0.12)]'
                        >
                            <div className='mb-4 flex items-center justify-between'>
                                <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#164333] font-primary text-sm font-bold text-white shadow-sm'>
                                    {data.name?.charAt(0)?.toUpperCase() || 'C'}
                                </div>

                                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusStyle}`}>
                                    {data.status}
                                </span>
                            </div>

                            <h3 className='font-primary text-lg font-semibold text-[#164333]'>{data.name}</h3>
                            <p className='mt-2 font-secondary text-sm text-[#164333]/70'>
                                {data.product} products
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Categorycard
