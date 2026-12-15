import React from 'react'
import Customercard from '../component/card/Customercard'
import admindata from '../data/AdminData/admin'
const customers = admindata.customer
const CustomersPage = () => {
  return (
    <div>
      <Customercard customer={customers} />
    </div>
  )
}

export default CustomersPage
