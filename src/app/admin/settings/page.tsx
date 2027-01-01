import AdminShell from "@/components/admin/AdminShell";
import { requireRole } from "@/lib/permissions";

export const instant = false;

export default async function SettingsPage() {
  const user = await requireRole(["SUPER_ADMIN", "ADMIN"]);

  const settings = [
    {
      title: "Account information",
      description: "Your administrator account details.",
      details: [
        ["Name", user.name],
        ["Email", user.email],
        ["Access role", user.role.replaceAll("_", " ")],
        ["Account status", user.active ? "Active" : "Inactive"],
      ],
    },
    {
      title: "Security",
      description: "Account security and authentication.",
      details: [
        ["Authentication", "Email and password"],
        ["Session duration", "8 hours"],
        ["Access control", "Role-based permissions"],
      ],
    },
    {
      title: "Business settings",
      description: "Business profile, contact information and website preferences.",
      details: [
        ["Business name", "Digital Consultancies"],
        ["Website content", "Managed through Website CMS"],
        ["Contact details", "Business configuration pending"],
      ],
    },
  ];

  return (
    <AdminShell user={user}>
      <main style={{ padding: "4px 0" }}>
        <div style={{ marginBottom: 25 }}>
          <div style={{ color: "#8275c5", fontSize: 10, fontWeight: 800, letterSpacing: 1.5 }}>
            PORTAL CONFIGURATION
          </div>
          <h1 style={{ margin: "8px 0", fontSize: 28, fontWeight: 800 }}>
            Settings
          </h1>
          <p style={{ color: "#85899d", fontSize: 13 }}>
            Account information, security and business configuration.
          </p>
        </div>

        <div style={{ display: "grid", gap: 18 }}>
          {settings.map((section) => (
            <section key={section.title} style={{
              padding: 22,
              border: "1px solid #e9e8f3",
              borderRadius: 13,
              background: "#fff",
            }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>
                {section.title}
              </h2>
              <p style={{ margin: "6px 0 18px", color: "#85899d", fontSize: 12 }}>
                {section.description}
              </p>

              <div style={{ display: "grid", gap: 13 }}>
                {section.details.map(([label, value]) => (
                  <div key={label} style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(120px, 200px) 1fr",
                    gap: 12,
                    paddingBottom: 11,
                    borderBottom: "1px solid #f0f0f5",
                    fontSize: 13,
                  }}>
                    <span style={{ color: "#85899d" }}>{label}</span>
                    <strong style={{ color: "#38364d", overflowWrap: "anywhere" }}>
                      {value}
                    </strong>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div style={{
          marginTop: 18,
          padding: 15,
          borderRadius: 10,
          background: "#f3f0ff",
          color: "#61558f",
          fontSize: 12,
          lineHeight: 1.7,
        }}>
          Advanced settings such as password changes, business contact details,
          notification preferences and website integrations will be connected
          in the Settings implementation batch. Protected Super Admin settings
          will remain restricted by role.
        </div>
      </main>
    </AdminShell>
  );
}
