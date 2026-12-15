import { h1 } from 'motion/react-client'
import React from 'react'

const Ordercard = ({ customer }) => {
    return (
        <div>
            <div className='bg-white font-primary p-5 pb-25  rounded-2xl shadow-md '>
                <div className='flex justify-between'>
                    <h1 className='font-semibold font-secondary'>Customers
                    </h1>
                    <p className='text-primary font-bold text-3 '>View all</p>
                </div>
                <div className="overflow-x-auto mt-5">
                    <table className="w-full text-left">

                        <thead>
                            <tr className="border-b font-light text-[16px] border-slate-200  text-slate-500">
                                <th>Name</th>
                                <th>Email</th>
                                <th>Order</th>
                                <th>Spend</th>
                            </tr>
                        </thead>

                        <tbody>
                            {customer.map((item) => (
                                <tr key={item.id} className="border-b border-slate-100 last:border-0">

                                    <td className="py-4 font-medium text-slate-800">
                                        {item.name}
                                    </td>

                                    <td className="py-4 text-slate-700">
                                        {item.email}
                                    </td>

                                    <td className="py-4 text-slate-700">
                                        {item.orders}
                                    </td>

                                    <td className="py-4 text-slate-700">
                                        {item.spend}
                                    </td>



                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    )
}

export default Ordercard
