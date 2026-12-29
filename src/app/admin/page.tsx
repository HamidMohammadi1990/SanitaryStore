import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { buildAdminDashboard } from "@/lib/admin-dashboard-stats";

export default function AdminDashboardPage() {
  return <AdminDashboard data={buildAdminDashboard()} />;
}
