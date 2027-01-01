import AdminShell from "@/components/admin/AdminShell";
import ResourceManager from "@/components/admin/ResourceManager";
import { requireRole } from "@/lib/permissions";
import "@/components/admin/resource-manager.css";

export const instant = false;

export default async function SupportPage() {
  const user = await requireRole(["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"]);

  return (
    <AdminShell user={user}>
      <ResourceManager resource="support" canDelete={user.role === "SUPER_ADMIN"} />
    </AdminShell>
  );
}
