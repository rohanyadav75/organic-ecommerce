import React from 'react'

const StatCard = ({ label, value, change }) => {
  return (
    <div>
      <div className='bg-white font-primary p-10 rounded-2xl shadow-md'>
        <div className='flex justify-between'>
          <span className='text-secondary font-medium '>{label}</span>
          <span className='text-3 text-primary bg-primary/15 rounded-2xl py-1 px-1'>{change}</span>
        </div>

        <p className='font-semibold text-secondary text'>{value}</p>
      </div>

    </div>
  )
}

export default StatCard
