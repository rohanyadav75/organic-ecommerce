import React from 'react'
import admindata from '../data/AdminData/admin'
import Categorycard from '../component/card/Categorycard'
const categories = admindata.category
const CategoriesPage = () => {
  return (
    <div>
      <Categorycard category={categories} />
    </div>
  )
}

export default CategoriesPage
