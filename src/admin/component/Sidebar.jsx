import React from 'react';
import { NavLink } from 'react-router-dom';
import sidebardata from '../data/Sidebardata';

const Sidebar = () => {
  return (
    <div className='space-y-2'>
      {sidebardata.map(({ title, path, icon: Icon }) => (
        <NavLink
          key={title}
          to={path}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
              isActive
                ? 'bg-green-600 text-white'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          <Icon className='text-lg' />
          <span>{title}</span>
        </NavLink>
      ))}
    </div>
  );
};

export default Sidebar;
