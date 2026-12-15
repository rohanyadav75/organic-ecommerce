import { h1 } from 'motion/react-client'
import React from 'react'

const Ordercard = ({ order }) => {
    return (
        <div>
            <div className='bg-white font-primary p-5 pb-25  rounded-2xl shadow-md '>
                <div className='flex justify-between'>
                    <h1 className='font-semibold font-secondary'>Recent Orders
                    </h1>
                    <p className='text-primary font-bold text-3 '>View all</p>
                </div>
                <div className="overflow-x-auto mt-5">
                    <table className="w-full text-left">

                        <thead>
                            <tr className="border-b font-light text-[16px] border-slate-200  text-slate-500">
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {order.map((order) => (
                                <tr key={order.id} className="border-b border-slate-100 last:border-0">

                                    <td className="py-4 font-medium text-slate-800">
                                        {order.id}
                                    </td>

                                    <td className="py-4 text-slate-700">
                                        {order.customer}
                                    </td>

                                    <td className="py-4 text-slate-700">
                                        {order.total}
                                    </td>

                                    <td className="py-4">
                                        <span
                                            className={`rounded-full px-3 py-2 text-sm font-medium ${order.status === "Paid"
                                                ? "bg-emerald-100 text-emerald-700"
                                                : order.status === "Pending"
                                                    ? "bg-amber-100 text-amber-700"
                                                    : "bg-blue-100 text-blue-700"
                                                }`}
                                        >
                                            {order.status}
                                        </span>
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
