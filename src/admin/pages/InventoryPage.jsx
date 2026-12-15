import React from 'react'
import admininventory from '../../data/Shop/data'
import Inventorycard from '../component/card/Inventorycard'
const InventoryPage = () => {
  const inventory = admininventory.stock
  return (
    <div>
      <Inventorycard inventorydata={inventory} />
    </div>
  )
}

export default InventoryPage
