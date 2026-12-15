import React, { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from '../component/Sidebar';
import Sideheader from '../component/Sideheader';
import DashboardHome from '../pages/DashboardHome';
import OrdersPage from '../pages/OrdersPage';
import ProductsPage from '../pages/ProductsPage';
import CustomersPage from '../pages/CustomersPage';
import CategoriesPage from '../pages/CategoriesPage';
import InventoryPage from '../pages/InventoryPage';
import ReviewsPage from '../pages/ReviewsPage';
import DiscountPage from '../pages/DiscountPage';
import ContentPage from '../pages/ContentPage';
import SettingsPage from '../pages/SettingsPage';

const Layout = () => {
  const [search, setSearch] = useState('');

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='grid min-h-screen md:grid-cols-12'>
        <aside className='bg-secondary p-5 text-white md:col-span-2'>
          <h1 className='mb-6 text-xl font-bold'>Organic Admin</h1>
          <Sidebar />
        </aside>

        <main className='md:col-span-10'>
          <Sideheader search={search} setSearch={setSearch} />

          <div className='p-6'>
            <Routes>
              <Route index element={<Navigate to='dashboard' replace />} />
              <Route path='dashboard' element={<DashboardHome search={search} />} />
              <Route path='orders' element={<OrdersPage />} />
              <Route path='order' element={<OrdersPage />} />
              <Route path='products' element={<ProductsPage />} />
              <Route path='customers' element={<CustomersPage />} />
              <Route path='categories' element={<CategoriesPage />} />
              <Route path='inventory' element={<InventoryPage />} />
              <Route path='reviews' element={<ReviewsPage />} />
              <Route path='discounts' element={<DiscountPage />} />
              <Route path='content' element={<ContentPage />} />
              <Route path='settings' element={<SettingsPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
