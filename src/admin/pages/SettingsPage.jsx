import React from 'react';

const SettingsPage = () => (
  <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
    <h2 className='mb-4 text-2xl font-bold text-slate-800'>Settings</h2>
    <div className='space-y-4'>
      <div className='rounded-xl border border-slate-200 p-4'>
        <h3 className='font-semibold text-slate-800'>Store Details</h3>
        <p className='mt-2 text-slate-600'>Business name, email, logo, and contact details.</p>
      </div>
      <div className='rounded-xl border border-slate-200 p-4'>
        <h3 className='font-semibold text-slate-800'>Payment & Shipping</h3>
        <p className='mt-2 text-slate-600'>Configure payment methods, tax rules, and delivery zones.</p>
      </div>
    </div>
  </div>
);

export default SettingsPage;
