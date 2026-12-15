import React from 'react';

const discounts = [
  { name: 'Weekend Fresh', value: '15%', status: 'Active' },
  { name: 'Combo Offer', value: '20%', status: 'Scheduled' },
  { name: 'New Customer', value: '10%', status: 'Active' },
];

const DiscountPage = () => (
  <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
    <h2 className='mb-4 text-2xl font-bold text-slate-800'>Discounts</h2>
    <div className='grid gap-4 md:grid-cols-3'>
      {discounts.map((discount) => (
        <div key={discount.name} className='rounded-xl border border-slate-200 p-4'>
          <p className='text-sm text-slate-500'>Campaign</p>
          <h3 className='mt-2 text-xl font-bold text-slate-800'>{discount.name}</h3>
          <p className='mt-4 text-2xl font-semibold text-green-600'>{discount.value}</p>
          <span className={`mt-4 inline-block rounded-full px-2 py-1 text-xs font-medium ${discount.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
            {discount.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default DiscountPage;
