import {
  FiGrid,
  FiShoppingBag,
  FiPackage,
  FiUsers,
  FiLayers,
  FiBox,
  FiStar,
  FiPercent,
  FiFileText,
  FiSettings,
} from 'react-icons/fi';

const sidebardata = [
  { title: 'Dashboard', path: '/admin/dashboard', icon: FiGrid },
  { title: 'Order', path: '/admin/orders', icon: FiShoppingBag },
  { title: 'Product', path: '/admin/products', icon: FiPackage },
  { title: 'Customer', path: '/admin/customers', icon: FiUsers },
  { title: 'Category', path: '/admin/categories', icon: FiLayers },
  // { title: 'Inventory', path: '/admin/inventory', icon: FiBox },
  // { title: 'Review', path: '/admin/reviews', icon: FiStar },
  // { title: 'Discount', path: '/admin/discounts', icon: FiPercent },
  { title: 'Content', path: '/admin/content', icon: FiFileText },
  { title: 'Settings', path: '/admin/settings', icon: FiSettings },
];

export default sidebardata;