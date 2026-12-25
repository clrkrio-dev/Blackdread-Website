import DashboardLayout from '../components/Dashboard/DashboardLayout';

export default function OwnerDashboard() {
  return (
    <DashboardLayout
      eyebrow="Role / Owner"
      title="Owner"
      lead="Full business overview across products, orders, and team access."
      cards={[
        {
          label: 'Overview',
          title: 'Business',
          text: 'Monitor store performance, revenue, and key activity.',
        },
        {
          label: 'Team',
          title: 'Access',
          text: 'Manage admin and customer access roles across the system.',
        },
        {
          label: 'Catalog',
          title: 'Products',
          text: 'Control the catalog, pricing, and inventory decisions.',
          to: '/shop',
          linkLabel: 'View shop',
        },
      ]}
    />
  );
}
