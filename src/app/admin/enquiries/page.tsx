import AdminShell from "@/components/admin/AdminShell";
import ResourceManager from "@/components/admin/ResourceManager";
import { requireRole } from "@/lib/permissions";
import "@/components/admin/resource-manager.css";

export const instant = false;

export default async function EnquiriesPage() {
  const user = await requireRole(["SUPER_ADMIN", "ADMIN"]);

  return (
    <AdminShell user={user}>
      <ResourceManager resource="enquiries" canDelete={user.role === "SUPER_ADMIN"} />
    </AdminShell>
  );
}
