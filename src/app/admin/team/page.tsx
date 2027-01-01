import AdminShell from "@/components/admin/AdminShell";
import TeamManager from "@/components/admin/TeamManager";
import { requireRole } from "@/lib/permissions";
import "@/components/admin/team-manager.css";

export const instant = false;

export default async function TeamPage() {
  const user = await requireRole(["SUPER_ADMIN", "ADMIN"]);

  return (
    <AdminShell user={user}>
      <TeamManager
        currentUserId={user.id}
        currentRole={user.role}
      />
    </AdminShell>
  );
}
