import React from 'react';

const ContentPage = () => (
  <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
    <h2 className='mb-4 text-2xl font-bold text-slate-800'>Content</h2>
    <div className='space-y-4'>
      <div className='rounded-xl border border-slate-200 p-4'>
        <h3 className='font-semibold text-slate-800'>Homepage Banner</h3>
        <p className='mt-2 text-slate-600'>Fresh organic products for healthy living.</p>
      </div>
      <div className='rounded-xl border border-slate-200 p-4'>
        <h3 className='font-semibold text-slate-800'>About Section</h3>
        <p className='mt-2 text-slate-600'>Seasonal items sourced from verified farms and eco-friendly suppliers.</p>
      </div>
    </div>
  </div>
);

export default ContentPage;
