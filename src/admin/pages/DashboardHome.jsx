import React from 'react';
// import StatCard from '../component/StatCard';
import admindata from '../data/AdminData/admin';
// import Productcard from '../../component/common/Productcard';
import StatCard from '../component/card/StatCard';
import Salescard from '../component/card/Salescard';
import Productcard from '../component/card/Productcard';
import Ordercard from '../component/card/Ordercard';


const dashboardProduct = admindata.products
const dashboardStats = admindata.dashboard;
const recentOrders = admindata.orders;
const salesData = admindata.salesdata;

const DashboardHome = () => {
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-sm font-medium uppercase tracking-[0.2em] text-green-600'>Overview</p>
          <h2 className='mt-1 text-3xl font-bold text-slate-800'>Dashboard</h2>
        </div>
        <button type='button' className='rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700'>
          Export Report
        </button>
      </div>

      <div className='grid gap-4 md:grid-cols-4 '>
        {dashboardStats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      {/* <div className='grid gap-6 xl:grid-cols-[1.8fr_1fr]'>
        <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
          <div className='mb-5 flex items-center justify-between'>
            <h3 className='text-lg font-semibold text-slate-800'>Sales Summary</h3>
            <span className='text-sm text-slate-500'>Last 7 days</span>
          </div>

          <div className='flex h-48 items-end gap-3'>
            {salesData.map((value, index) => (
              <div key={index} className='flex flex-1 flex-col items-center gap-2'>
                <div
                  className='w-full rounded-t-xl bg-gradient-to-t from-green-500 to-emerald-300'
                  style={{ height: `${value}%` }}
                />
                <span className='text-xs text-slate-400'>D{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
          <h3 className='text-lg font-semibold text-slate-800'>Popular Products</h3>
          <div className='mt-5 space-y-4'>
            {dashboardProduct 
              .map((item) => (
                <div key={item.name}>
                  <div className='mb-1 flex items-center justify-between text-sm text-slate-600'>
                    <span>{item.name}</span>
                    <span>{item.percent}</span>
                  </div>
                  <div className='h-2 rounded-full bg-slate-200'>
                    <div className='h-2 rounded-full bg-green-500' style={{ width: item.percent }} />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div> */}



      <div className=' grid gap-5 p- grid-cols-12'>
        <div className='col-span-8'>
          <Salescard data={salesData} />
        </div>

        <div className='col-span-4'>
          <Productcard products={dashboardProduct} />
        </div>

      </div>

      <div >
        <Ordercard order={recentOrders} />
      </div>
    </div>
  );
};

export default DashboardHome;
