import DashboardLayout from '../components/Dashboard/DashboardLayout';

export default function AdminDashboard() {
  return (
    <DashboardLayout
      eyebrow="Role / Admin"
      title="Admin"
      lead="Manage the store catalog, inventory, and day-to-day operations."
      cards={[
        {
          label: 'Catalog',
          title: 'Products',
          text: 'Review and manage products, variants, and pricing.',
          to: '/shop',
          linkLabel: 'View shop',
        },
        {
          label: 'Operations',
          title: 'Inventory',
          text: 'Track stock levels and inventory movements for each variant.',
        },
        {
          label: 'Support',
          title: 'Orders',
          text: 'Review customer orders and support order issues.',
        },
      ]}
    />
  );
}
