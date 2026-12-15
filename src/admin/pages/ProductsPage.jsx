import React from 'react'
import Productcard from '../../component/common/Productcard'
import products from '../../data/Shop/data'

const ProductsPage = () => {
  return (
    <div className='grid gap-5 md:grid-cols-3'>
      {products.map((product) => (
        <Productcard key={product.id} {...product} showActions={false} />
      ))}
    </div>
  )
}

export default ProductsPage
