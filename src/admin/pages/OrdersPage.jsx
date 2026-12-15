import React from 'react'
import Ordercard from '../component/card/Ordercard'
import admindata from '../data/AdminData/admin'

const OrdersPage = () => {
  const recentOrders = admindata.orders

  return (
    <div>
      <Ordercard order={recentOrders} />
    </div>
  )
}

export default OrdersPage
