// Single source of truth for role homes and dashboard menus.
// Each role only links to pages under its own base — never into another
// role's dashboard (customer: /dashboard/customer, admin: /admin,
// owner: /dashboard/owner).

export const ROLE_HOME = {
  CUSTOMER: '/dashboard/customer',
  ADMIN: '/admin',
  OWNER: '/dashboard/owner',
};

export function dashboardPathForRole(role) {
  return ROLE_HOME[role] || ROLE_HOME.CUSTOMER;
}

export function profilePathForRole(role) {
  if (role === 'ADMIN') return '/admin/profile';
  if (role === 'OWNER') return '/dashboard/owner/profile';
  return '/dashboard/customer/profile';
}

// Human-readable profile details per role (shown on each role's Profile page).
export const ROLE_DETAILS = {
  CUSTOMER: {
    title: 'Customer account',
    description: 'Shop the drop, place orders, and track them from your own dashboard.',
    capabilities: ['Browse and shop Drop 01', 'Manage your profile', 'Track your orders'],
  },
  ADMIN: {
    title: 'Administrator account',
    description: 'Operate the store: catalog, inventory, orders, payments, and customers.',
    capabilities: [
      'Manage products and categories',
      'Adjust inventory and stock levels',
      'Review orders and payments',
      'Support customers',
      'View store analytics',
    ],
  },
  OWNER: {
    title: 'Owner account',
    description: 'Own the business outcome: performance, revenue, and store settings.',
    capabilities: [
      'View business analytics and revenue',
      'Review all orders and payments',
      'Oversee customers',
      'Manage business settings',
    ],
  },
};

export const CUSTOMER_MENU = [
  { label: 'Home', to: '/dashboard/customer', end: true },
  { label: 'Shop', to: '/dashboard/customer/shop' },
  { label: 'Categories', to: '/dashboard/customer/categories' },
  { label: 'Wishlist', to: '/dashboard/customer/wishlist' },
  { label: 'Cart', to: '/dashboard/customer/cart' },
  { label: 'My Account', to: '/dashboard/customer/profile' },
];

export const ADMIN_MAIN_MENU = [
  { label: 'Dashboard', to: '/admin', end: true },
  { label: 'Products', to: '/admin/products' },
  { label: 'Categories', to: '/admin/categories' },
  { label: 'Inventory', to: '/admin/inventory' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Payments', to: '/admin/payments' },
  { label: 'Customers', to: '/admin/customers' },
];

export const ADMIN_SYSTEM_MENU = [
  { label: 'Analytics', to: '/admin/analytics' },
  { label: 'Settings', to: '/admin/settings' },
  { label: 'Admin Profile', to: '/admin/profile' },
];

export const OWNER_MENU = [
  { label: 'Dashboard', to: '/dashboard/owner', end: true },
  { label: 'Analytics', to: '/dashboard/owner/analytics' },
  { label: 'Orders', to: '/dashboard/owner/orders' },
  { label: 'Payments', to: '/dashboard/owner/payments' },
  { label: 'Customers', to: '/dashboard/owner/customers' },
  { label: 'Settings', to: '/dashboard/owner/settings' },
  { label: 'Profile', to: '/dashboard/owner/profile' },
];
