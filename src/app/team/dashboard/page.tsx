import Link from "next/link";
import {
  ClipboardList,
  Clock3,
  FolderOpen,
  ArrowUpRight,
  CheckCircle2,
  BriefcaseBusiness,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { requireRole } from "@/lib/permissions";
import clientPromise from "@/lib/mongodb";
import "../../admin/dashboard/dashboard.css";

export const instant = false;

export default async function TeamDashboardPage() {
  const user = await requireRole(["TEAM_MEMBER"]);

  const client = await clientPromise;
  const db = client.db("digital_consultancies");

  const [taskCount, pendingTasks, completedTasks, fileCount] =
    await Promise.all([
      db.collection("tasks").countDocuments({
        assignedTo: user.id,
      }),
      db.collection("tasks").countDocuments({
        assignedTo: user.id,
        status: { $in: ["TODO", "IN_PROGRESS", "REVIEW"] },
      }),
      db.collection("tasks").countDocuments({
        assignedTo: user.id,
        status: "COMPLETED",
      }),
      db.collection("file_records").countDocuments({
        assignedTo: user.id,
      }),
    ]);

  const cards = [
    {
      label: "My Tasks",
      value: taskCount,
      note: "Tasks assigned to you",
      icon: ClipboardList,
      tone: "violet",
      href: "/admin/tasks",
    },
    {
      label: "Pending Tasks",
      value: pendingTasks,
      note: "Work that needs attention",
      icon: Clock3,
      tone: "orange",
      href: "/admin/tasks",
    },
    {
      label: "Completed Tasks",
      value: completedTasks,
      note: "Tasks marked completed",
      icon: CheckCircle2,
      tone: "blue",
      href: "/admin/tasks",
    },
    {
      label: "My Files",
      value: fileCount,
      note: "Files shared with you",
      icon: FolderOpen,
      tone: "pink",
      href: "/admin/files",
    },
  ];

  return (
    <AdminShell user={user}>
      <div className="dashboard-page">
        <section className="dashboard-welcome dashboard-enter">
          <div>
            <div className="dashboard-eyebrow">
              <span className="dashboard-live-dot" />
              YOUR PERSONAL WORKSPACE
            </div>
            <h1>
              Welcome back, <span>{user.name.split(" ")[0]}.</span>
            </h1>
            <p>
              Here&apos;s your overview. Stay organised and keep your work moving.
            </p>
          </div>

          <div className="dashboard-date">
            <BriefcaseBusiness size={16} />
            Team Workspace
          </div>
        </section>

        <section className="dashboard-stat-grid" aria-label="My work statistics">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <Link
                href={card.href}
                key={card.label}
                className={`dashboard-stat-card ${card.tone} dashboard-enter`}
                style={{ animationDelay: `${index * 85}ms` }}
              >
                <div className="dashboard-stat-heading">
                  <span>{card.label}</span>
                  <div className="dashboard-stat-icon">
                    <Icon size={20} />
                  </div>
                </div>

                <div className="dashboard-stat-number">
                  {card.value.toLocaleString("en-IN")}
                </div>

                <div className="dashboard-stat-bottom">
                  <span>{card.note}</span>
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            );
          })}
        </section>

        <section className="dashboard-panel dashboard-enter">
          <div className="dashboard-panel-heading">
            <div>
              <span className="dashboard-section-kicker">GET THINGS DONE</span>
              <h2>Your workspace</h2>
              <p>Open the tools you need to manage your assigned work.</p>
            </div>
          </div>

          <div className="dashboard-quick-grid">
            <Link href="/admin/tasks" className="dashboard-quick-action">
              <div className="dashboard-quick-icon violet">
                <ClipboardList size={20} />
              </div>
              <strong>My Tasks</strong>
              <span>View and update your assigned tasks.</span>
              <ArrowUpRight className="dashboard-quick-arrow" size={15} />
            </Link>

            <Link href="/admin/files" className="dashboard-quick-action">
              <div className="dashboard-quick-icon blue">
                <FolderOpen size={20} />
              </div>
              <strong>Files &amp; Work</strong>
              <span>Access files and work shared with you.</span>
              <ArrowUpRight className="dashboard-quick-arrow" size={15} />
            </Link>

            <Link href="/admin/support" className="dashboard-quick-action">
              <div className="dashboard-quick-icon green">
                <BriefcaseBusiness size={20} />
              </div>
              <strong>Help &amp; Support</strong>
              <span>Get help with your workspace.</span>
              <ArrowUpRight className="dashboard-quick-arrow" size={15} />
            </Link>
          </div>
        </section>

        <section className="dashboard-footer-note" style={{ marginTop: 18 }}>
          <div className="dashboard-footer-icon">
            <CheckCircle2 size={17} />
          </div>
          <div>
            <strong>You&apos;re all set</strong>
            <span>
              Your workspace displays tasks and files assigned to your account.
            </span>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}