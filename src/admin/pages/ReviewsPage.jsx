import React from 'react';

const reviews = [
  { customer: 'John Doe', product: 'Organic Apples', rating: 5, comment: 'Fresh and delicious.' },
  { customer: 'Alice Smith', product: 'Green Tea', rating: 4, comment: 'Very tasty and healthy.' },
  { customer: 'Mark Wilson', product: 'Fresh Carrots', rating: 5, comment: 'Great quality and value.' },
];

const ReviewsPage = () => (
  <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
    <h2 className='mb-4 text-2xl font-bold text-slate-800'>Reviews</h2>
    <div className='space-y-4'>
      {reviews.map((review) => (
        <div key={`${review.customer}-${review.product}`} className='rounded-xl border border-slate-200 p-4'>
          <div className='flex items-center justify-between'>
            <h3 className='font-semibold text-slate-800'>{review.customer}</h3>
            <span className='text-amber-500'>{'★'.repeat(review.rating)}</span>
          </div>
          <p className='mt-2 text-sm text-slate-500'>{review.product}</p>
          <p className='mt-3 text-slate-600'>{review.comment}</p>
        </div>
      ))}
    </div>
  </div>
);

export default ReviewsPage;
