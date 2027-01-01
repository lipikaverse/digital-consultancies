
"use client";

import Link from "next/link";
import {
  Users,
  ShoppingCart,
  Package,
  MessageSquare,
  ArrowUpRight,
  ArrowRight,
  BarChart3,
  UserPlus,
  ClipboardList,
  CalendarDays,
  Inbox,
  Clock3,
  BriefcaseBusiness,
} from "lucide-react";

type ActivityPoint = {
  day: string;
  count: number;
};

type DashboardViewProps = {
  name: string;
  dateLabel: string;
  stats: {
    clients: number;
    orders: number;
    products: number;
    enquiries: number;
  };
  activity: ActivityPoint[];
  tasks: {
    title: string;
    status: string;
    priority: string;
    dueDate: string;
  }[];
  enquiries: {
    name: string;
    service: string;
    status: string;
    date: string;
  }[];
};

const statCards = [
  {
    key: "clients",
    title: "Total Clients",
    description: "Client records in your workspace",
    href: "/admin/clients",
    icon: Users,
    tone: "violet",
  },
  {
    key: "orders",
    title: "Total Orders",
    description: "Orders recorded in the system",
    href: "/admin/orders",
    icon: ShoppingCart,
    tone: "blue",
  },
  {
    key: "products",
    title: "Total Products",
    description: "Products in your catalogue",
    href: "/admin/products",
    icon: Package,
    tone: "orange",
  },
  {
    key: "enquiries",
    title: "Total Enquiries",
    description: "Enquiries received",
    href: "/admin/enquiries",
    icon: MessageSquare,
    tone: "pink",
  },
] as const;

const quickActions = [
  {
    title: "Add Client",
    description: "Create a client record",
    href: "/admin/clients",
    icon: UserPlus,
    tone: "violet",
  },
  {
    title: "Create Order",
    description: "Manage a new order",
    href: "/admin/orders",
    icon: ShoppingCart,
    tone: "blue",
  },
  {
    title: "Add Product",
    description: "Update your catalogue",
    href: "/admin/products",
    icon: Package,
    tone: "orange",
  },
  {
    title: "View Reports",
    description: "Explore business reports",
    href: "/admin/reports",
    icon: BarChart3,
    tone: "pink",
  },
] as const;

function statusClass(status: string) {
  const value = status.toUpperCase();

  if (["COMPLETED", "CONVERTED", "PAID"].includes(value)) {
    return "success";
  }

  if (["IN_PROGRESS", "PROCESSING", "CONTACTED"].includes(value)) {
    return "progress";
  }

  if (["CLOSED", "CANCELLED", "REFUNDED"].includes(value)) {
    return "muted";
  }

  if (["REVIEW", "PARTIAL"].includes(value)) {
    return "warning";
  }

  return "pending";
}

function priorityClass(priority: string) {
  return priority.toLowerCase().replace(/[^a-z]/g, "");
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "?";
}

export default function DashboardView({
  name,
  dateLabel,
  stats,
  activity,
  tasks,
  enquiries,
}: DashboardViewProps) {
  const maxActivity = Math.max(
    ...activity.map((item) => item.count),
    1
  );

  const totalActivity = activity.reduce(
    (total, item) => total + item.count,
    0
  );

  return (
    <main className="dashboard">
      <header className="welcome dashboard-animate">
        <div className="welcome-copy">
          <div className="eyebrow">
            <span className="live-dot" />
            YOUR BUSINESS AT A GLANCE
          </div>

          <h1>
            Welcome back, <span>{name}.</span>
          </h1>

          <p>
            Here&apos;s what&apos;s happening across your business today.
          </p>
        </div>

        <div className="date-pill">
          <CalendarDays size={17} />
          <span>{dateLabel}</span>
        </div>
      </header>

      <section className="stats-grid" aria-label="Business statistics">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const value = stats[card.key];

          return (
            <Link
              href={card.href}
              key={card.key}
              className={`stat-card ${card.tone} dashboard-animate`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={21} strokeWidth={2.1} />
                </div>
                <ArrowUpRight className="stat-arrow" size={19} />
              </div>

              <div className="stat-copy">
                <span className="stat-label">{card.title}</span>
                <strong className="stat-number">
                  {value.toLocaleString("en-IN")}
                </strong>
                <span className="stat-description">
                  {card.description}
                </span>
              </div>
            </Link>
          );
        })}
      </section>

      <section className="main-grid">
        <article className="panel activity-panel dashboard-animate">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">PERFORMANCE</span>
              <h2>Enquiries activity</h2>
              <p>New enquiries received over the last seven days.</p>
            </div>

            <Link href="/admin/enquiries" className="panel-link">
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="chart-summary">
            <div>
              <strong>{totalActivity.toLocaleString("en-IN")}</strong>
              <span>Enquiries in this period</span>
            </div>
            <div className="chart-summary-icon">
              <BarChart3 size={21} />
            </div>
          </div>

          {totalActivity === 0 ? (
            <div className="chart-empty">
              <div className="empty-chart-icon">
                <Inbox size={25} />
              </div>
              <strong>No enquiry activity yet</strong>
              <span>
                New enquiries will appear here as they arrive.
              </span>
            </div>
          ) : (
            <div className="chart-area">
              <div className="chart-grid-lines">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="chart-bars">
                {activity.map((item, index) => {
                  const height =
                    item.count === 0
                      ? 3
                      : Math.max((item.count / maxActivity) * 100, 7);

                  return (
                    <div className="chart-column" key={`${item.day}-${index}`}>
                      <div className="bar-track">
                        <div
                          className="chart-bar"
                          style={{ height: `${height}%` }}
                          title={`${item.count} enquiries`}
                        />
                      </div>
                      <span className="chart-day">{item.day}</span>
                      <span className="chart-count">{item.count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </article>

        <article className="panel quick-panel dashboard-animate">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">SHORTCUTS</span>
              <h2>Quick actions</h2>
              <p>Jump straight into your daily work.</p>
            </div>
          </div>

          <div className="quick-list">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  href={action.href}
                  key={action.title}
                  className="quick-action"
                >
                  <div className={`quick-icon ${action.tone}`}>
                    <Icon size={20} />
                  </div>

                  <div className="quick-copy">
                    <strong>{action.title}</strong>
                    <span>{action.description}</span>
                  </div>

                  <ArrowUpRight className="quick-arrow" size={17} />
                </Link>
              );
            })}
          </div>
        </article>
      </section>

      <section className="lower-grid">
        <article className="panel dashboard-animate">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">WORKSPACE</span>
              <h2>Recent tasks</h2>
              <p>Latest tasks recorded by your team.</p>
            </div>

            <Link href="/admin/tasks" className="panel-link">
              All tasks <ArrowRight size={15} />
            </Link>
          </div>

          {tasks.length === 0 ? (
            <div className="inline-empty">
              <div className="empty-small-icon">
                <ClipboardList size={21} />
              </div>
              <div>
                <strong>No tasks have been created yet.</strong>
                <span>Your team&apos;s latest work will appear here.</span>
              </div>
            </div>
          ) : (
            <div className="task-table-wrap">
              <table className="task-table">
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Priority</th>
                    <th>Due date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {tasks.map((task, index) => (
                    <tr key={`${task.title}-${index}`}>
                      <td>
                        <div className="task-title">
                          <span
                            className={`priority-dot ${priorityClass(task.priority)}`}
                          />
                          <span>{task.title}</span>
                        </div>
                      </td>

                      <td>
                        <span className={`priority-label ${priorityClass(task.priority)}`}>
                          {task.priority.replace("_", " ")}
                        </span>
                      </td>

                      <td className="due-date">{task.dueDate}</td>

                      <td>
                        <span className={`status-pill ${statusClass(task.status)}`}>
                          {task.status.replace(/_/g, " ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>

        <article className="panel dashboard-animate">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">INCOMING</span>
              <h2>Latest enquiries</h2>
              <p>Recently received business enquiries.</p>
            </div>

            <Link href="/admin/enquiries" className="panel-link">
              All enquiries <ArrowRight size={15} />
            </Link>
          </div>

          {enquiries.length === 0 ? (
            <div className="inline-empty">
              <div className="empty-small-icon">
                <MessageSquare size={21} />
              </div>
              <div>
                <strong>No enquiries have been received yet.</strong>
                <span>New business enquiries will appear here.</span>
              </div>
            </div>
          ) : (
            <div className="enquiry-list">
              {enquiries.map((enquiry, index) => (
                <div
                  className="enquiry-row"
                  key={`${enquiry.name}-${index}`}
                >
                  <div className="enquiry-avatar">
                    {initials(enquiry.name)}
                  </div>

                  <div className="enquiry-copy">
                    <strong>{enquiry.name}</strong>
                    <span>{enquiry.service}</span>
                    <small>
                      <Clock3 size={12} /> {enquiry.date}
                    </small>
                  </div>

                  <span className={`status-pill ${statusClass(enquiry.status)}`}>
                    {enquiry.status.replace(/_/g, " ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>

      <footer className="dashboard-footer">
        <div className="footer-icon">
          <BriefcaseBusiness size={17} />
        </div>
        <span>
          <strong>Your business workspace</strong>
          All figures and activity shown here are loaded from your
          Digital Consultancies database.
        </span>
        <Link href="/admin/reports">
          Explore reports <ArrowRight size={15} />
        </Link>
      </footer>

      <style jsx>{`
        .dashboard {
          --ink: #25243b;
          --muted: #8c8ba2;
          --line: #eeedf4;
          --surface: #ffffff;
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 4px 0 28px;
          color: var(--ink);
          font-family: "Manrope", "DM Sans", sans-serif;
        }

        .dashboard * {
          box-sizing: border-box;
        }

        .dashboard-animate {
          animation: riseIn 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(13px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .welcome {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 27px;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 11px;
          color: #8170bd;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .live-dot {
          width: 8px;
          height: 8px;
          flex: 0 0 8px;
          border-radius: 50%;
          background: #62c9a0;
          box-shadow: 0 0 0 4px #62c9a01c;
        }

        .welcome h1 {
          margin: 0;
          color: #25243b;
          font-family: "Plus Jakarta Sans", "Manrope", sans-serif;
          font-size: clamp(26px, 3vw, 35px);
          font-weight: 800;
          letter-spacing: -1.4px;
          line-height: 1.2;
        }

        .welcome h1 span {
          color: #8170c8;
        }

        .welcome p {
          margin: 9px 0 0;
          color: #9291a5;
          font-size: 13px;
          line-height: 1.6;
        }

        .date-pill {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          flex: 0 0 auto;
          padding: 11px 15px;
          border: 1px solid #eceaf4;
          border-radius: 13px;
          background: #fff;
          color: #69677f;
          font-size: 11px;
          font-weight: 750;
          box-shadow: 0 4px 15px #34305b08;
        }

        .date-pill :global(svg) {
          color: #8978cb;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
          margin-bottom: 21px;
        }

        .stat-card {
          position: relative;
          display: flex;
          min-width: 0;
          min-height: 174px;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          padding: 19px 19px 18px;
          border: 1px solid transparent;
          border-radius: 19px;
          color: var(--ink);
          text-decoration: none;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            border-color 0.25s ease;
        }

        .stat-card::after {
          position: absolute;
          right: -32px;
          bottom: -60px;
          width: 145px;
          height: 145px;
          border: 1px solid #ffffff80;
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px #34305b14;
        }

        .stat-card.violet {
          border-color: #e8e0fa;
          background: linear-gradient(135deg, #f2edff 0%, #e9e3fc 100%);
        }

        .stat-card.blue {
          border-color: #dce9fb;
          background: linear-gradient(135deg, #edf5ff 0%, #e3edfc 100%);
        }

        .stat-card.orange {
          border-color: #f6e8d9;
          background: linear-gradient(135deg, #fff4e9 0%, #ffebdc 100%);
        }

        .stat-card.pink {
          border-color: #f5e1ed;
          background: linear-gradient(135deg, #fff0f7 0%, #f8e5f0 100%);
        }

        .stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .stat-icon {
          display: grid;
          width: 43px;
          height: 43px;
          place-items: center;
          border: 1px solid #ffffffb8;
          border-radius: 14px;
          background: #ffffffb8;
          box-shadow: 0 4px 12px #34305b0b;
        }

        .violet .stat-icon {
          color: #806ac6;
        }

        .blue .stat-icon {
          color: #5686ca;
        }

        .orange .stat-icon {
          color: #d38a4e;
        }

        .pink .stat-icon {
          color: #c36e9c;
        }

        .stat-arrow {
          color: #89869e;
          opacity: 0.7;
          transition: transform 0.2s ease;
        }

        .stat-card:hover .stat-arrow {
          transform: translate(3px, -3px);
        }

        .stat-copy {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 3px;
        }

        .stat-label {
          color: #747188;
          font-size: 12px;
          font-weight: 750;
        }

        .stat-number {
          color: #29273f;
          font-size: 31px;
          font-weight: 850;
          letter-spacing: -1.3px;
          line-height: 1.2;
          font-variant-numeric: tabular-nums;
        }

        .stat-description {
          overflow: hidden;
          max-width: 100%;
          margin-top: 3px;
          color: #88869c;
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(290px, 0.9fr);
          gap: 19px;
          margin-bottom: 19px;
        }

        .lower-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(290px, 0.95fr);
          gap: 19px;
        }

        .panel {
          min-width: 0;
          padding: 21px;
          border: 1px solid var(--line);
          border-radius: 19px;
          background: var(--surface);
          box-shadow: 0 5px 22px #34305b07;
        }

        .panel-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 19px;
        }

        .section-kicker {
          display: block;
          margin-bottom: 7px;
          color: #9a8acb;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.4px;
        }

        .panel-heading h2 {
          margin: 0;
          color: #2c2a42;
          font-size: 17px;
          font-weight: 850;
          letter-spacing: -0.45px;
        }

        .panel-heading p {
          margin: 6px 0 0;
          color: #9997a9;
          font-size: 11px;
          line-height: 1.5;
        }

        .panel-link {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          gap: 5px;
          padding-top: 19px;
          color: #8371c4;
          font-size: 10px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
        }

        .panel-link:hover {
          color: #5d4b9f;
        }

        .chart-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 2px 0 12px;
        }

        .chart-summary > div:first-child {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .chart-summary strong {
          color: #29273f;
          font-size: 25px;
          font-weight: 850;
          letter-spacing: -0.8px;
        }

        .chart-summary span {
          color: #9997a9;
          font-size: 10px;
        }

        .chart-summary-icon {
          display: grid;
          width: 37px;
          height: 37px;
          place-items: center;
          border-radius: 12px;
          background: #f2effb;
          color: #8775c8;
        }

        .chart-area {
          position: relative;
          height: 190px;
          padding-top: 7px;
        }

        .chart-grid-lines {
          position: absolute;
          inset: 7px 0 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .chart-grid-lines span {
          width: 100%;
          border-top: 1px dashed #efedf5;
        }

        .chart-bars {
          position: relative;
          display: grid;
          height: 100%;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 9px;
        }

        .chart-column {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 5px;
        }

        .bar-track {
          display: flex;
          width: 100%;
          height: 145px;
          align-items: flex-end;
          justify-content: center;
        }

        .chart-bar {
          width: min(35px, 75%);
          min-height: 3px;
          border-radius: 7px 7px 3px 3px;
          background: linear-gradient(180deg, #a897ec 0%, #718de2 100%);
          box-shadow: 0 4px 12px #8b7bdb20;
          animation: barGrow 0.7s ease both;
          transform-origin: bottom;
        }

        @keyframes barGrow {
          from {
            transform: scaleY(0.15);
          }
          to {
            transform: scaleY(1);
          }
        }

        .chart-day {
          color: #9290a5;
          font-size: 10px;
          font-weight: 700;
        }

        .chart-count {
          color: #aaa8b8;
          font-size: 9px;
        }

        .chart-empty {
          display: flex;
          min-height: 175px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;
          text-align: center;
        }

        .empty-chart-icon,
        .empty-small-icon {
          display: grid;
          width: 45px;
          height: 45px;
          place-items: center;
          border-radius: 14px;
          background: #f4f1fb;
          color: #8d7acb;
        }

        .chart-empty strong {
          color: #56536c;
          font-size: 12px;
        }

        .chart-empty span {
          color: #aaa8b8;
          font-size: 10px;
        }

        .quick-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .quick-action {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 12px;
          padding: 11px 10px;
          border: 1px solid #f0eef5;
          border-radius: 13px;
          background: #fff;
          text-decoration: none;
          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease;
        }

        .quick-action:hover {
          transform: translateX(3px);
          border-color: #e7e0f5;
          background: #fbfaff;
        }

        .quick-icon {
          display: grid;
          width: 40px;
          height: 40px;
          flex: 0 0 40px;
          place-items: center;
          border-radius: 12px;
        }

        .quick-icon.violet {
          background: #f0ebff;
          color: #806bc5;
        }

        .quick-icon.blue {
          background: #eaf2ff;
          color: #5b87c8;
        }

        .quick-icon.orange {
          background: #fff1e5;
          color: #d28b51;
        }

        .quick-icon.pink {
          background: #fcecf5;
          color: #c1749c;
        }

        .quick-copy {
          display: flex;
          min-width: 0;
          flex: 1;
          flex-direction: column;
          gap: 4px;
        }

        .quick-copy strong {
          color: #343149;
          font-size: 11px;
          font-weight: 800;
        }

        .quick-copy span {
          overflow: hidden;
          color: #9997a9;
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .quick-arrow {
          flex: 0 0 auto;
          color: #aaa7bb;
        }

        .task-table-wrap {
          width: 100%;
          overflow-x: auto;
        }

        .task-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .task-table th {
          padding: 11px 9px;
          border-bottom: 1px solid #efedf4;
          color: #a09eaf;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .task-table td {
          padding: 13px 9px;
          border-bottom: 1px solid #f3f1f6;
          color: #77758c;
          font-size: 10px;
          white-space: nowrap;
        }

        .task-table tbody tr:last-child td {
          border-bottom: 0;
        }

        .task-title {
          display: flex;
          max-width: 240px;
          align-items: center;
          gap: 9px;
          color: #403e56;
          font-size: 11px;
          font-weight: 750;
        }

        .task-title > span:last-child {
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .priority-dot {
          width: 7px;
          height: 7px;
          flex: 0 0 7px;
          border-radius: 50%;
          background: #9e9bad;
        }

        .priority-dot.low,
        .priority-label.low {
          color: #6d9e91;
          background-color: #e9f5f0;
        }

        .priority-dot.medium,
        .priority-label.medium {
          color: #7791c4;
          background-color: #edf2fc;
        }

        .priority-dot.high,
        .priority-label.high {
          color: #d18b4c;
          background-color: #fff2e6;
        }

        .priority-dot.urgent,
        .priority-label.urgent {
          color: #cf6f78;
          background-color: #fcecef;
        }

        .priority-dot.low {
          background: #6dbaa0;
        }

        .priority-dot.medium {
          background: #7996d5;
        }

        .priority-dot.high {
          background: #e5a35d;
        }

        .priority-dot.urgent {
          background: #d96e79;
        }

        .priority-label {
          display: inline-flex;
          padding: 5px 7px;
          border-radius: 7px;
          font-size: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .due-date {
          color: #9290a4 !important;
          font-variant-numeric: tabular-nums;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 130px;
          padding: 6px 9px;
          overflow: hidden;
          border-radius: 20px;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 0.35px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .status-pill.success {
          background: #eaf7f0;
          color: #4e9b76;
        }

        .status-pill.progress {
          background: #edf2ff;
          color: #6683c7;
        }

        .status-pill.pending {
          background: #fff4e8;
          color: #c68c4e;
        }

        .status-pill.warning {
          background: #fff0e8;
          color: #cb8055;
        }

        .status-pill.muted {
          background: #f0eff4;
          color: #9290a0;
        }

        .enquiry-list {
          display: flex;
          flex-direction: column;
        }

        .enquiry-row {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #f1eff5;
        }

        .enquiry-row:last-child {
          border-bottom: 0;
        }

        .enquiry-avatar {
          display: grid;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          place-items: center;
          border-radius: 12px;
          background: linear-gradient(135deg, #eee9fc, #e5eafa);
          color: #7769b5;
          font-size: 11px;
          font-weight: 850;
        }

        .enquiry-copy {
          display: flex;
          min-width: 0;
          flex: 1;
          flex-direction: column;
          gap: 4px;
        }

        .enquiry-copy strong {
          overflow: hidden;
          color: #403e56;
          font-size: 11px;
          font-weight: 800;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .enquiry-copy > span {
          overflow: hidden;
          color: #9290a4;
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .enquiry-copy small {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #aaa8b7;
          font-size: 9px;
        }

        .inline-empty {
          display: flex;
          min-height: 125px;
          align-items: center;
          gap: 13px;
        }

        .empty-small-icon {
          width: 40px;
          height: 40px;
          flex: 0 0 40px;
        }

        .inline-empty > div:last-child {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .inline-empty strong {
          color: #656279;
          font-size: 11px;
          font-weight: 800;
        }

        .inline-empty span {
          color: #aaa8b7;
          font-size: 10px;
          line-height: 1.5;
        }

        .dashboard-footer {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: 19px;
          padding: 14px 16px;
          border: 1px solid #ece9f4;
          border-radius: 14px;
          background: linear-gradient(110deg, #f7f4ff, #f5f8ff);
        }

        .footer-icon {
          display: grid;
          width: 35px;
          height: 35px;
          flex: 0 0 35px;
          place-items: center;
          border-radius: 11px;
          background: #fff;
          color: #8976c9;
        }

        .dashboard-footer > span {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 3px;
          color: #9290a4;
          font-size: 9px;
          line-height: 1.5;
        }

        .dashboard-footer > span strong {
          color: #514d6b;
          font-size: 10px;
        }

        .dashboard-footer > a {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          gap: 5px;
          color: #8170bd;
          font-size: 10px;
          font-weight: 850;
          text-decoration: none;
          white-space: nowrap;
        }

        @media (max-width: 1150px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .main-grid,
          .lower-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (max-width: 700px) {
          .welcome {
            align-items: flex-start;
            flex-direction: column;
            gap: 15px;
          }

          .welcome h1 {
            font-size: 27px;
          }

          .date-pill {
            padding: 9px 12px;
          }

          .stats-grid {
            gap: 11px;
          }

          .stat-card {
            min-height: 155px;
            padding: 15px;
          }

          .stat-number {
            font-size: 27px;
          }

          .panel {
            padding: 16px;
          }

          .dashboard-footer {
            align-items: flex-start;
            flex-wrap: wrap;
          }

          .dashboard-footer > span {
            min-width: calc(100% - 55px);
          }

          .dashboard-footer > a {
            margin-left: 46px;
          }
        }

        @media (max-width: 430px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .stat-card {
            min-height: 145px;
            padding: 13px;
            border-radius: 15px;
          }

          .stat-icon {
            width: 36px;
            height: 36px;
            border-radius: 11px;
          }

          .stat-number {
            font-size: 25px;
          }

          .stat-description {
            font-size: 9px;
          }

          .panel-heading {
            gap: 6px;
          }

          .panel-heading h2 {
            font-size: 15px;
          }

          .panel-link {
            font-size: 9px;
          }

          .task-table th,
          .task-table td {
            padding-right: 7px;
            padding-left: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dashboard-animate,
          .chart-bar {
            animation: none !important;
          }

          .stat-card,
          .quick-action,
          .stat-arrow {
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
