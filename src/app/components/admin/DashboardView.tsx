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

import "./dashboard-view.css";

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
    title: "Add New Client",
    description: "Bring a new business into your workspace.",
    label: "CLIENT MANAGEMENT",
    href: "/admin/clients",
    icon: UserPlus,
    tone: "violet",
    action: "Add client",
  },
  {
    title: "Create an Order",
    description: "Record and manage a customer's order.",
    label: "ORDER MANAGEMENT",
    href: "/admin/orders",
    icon: ShoppingCart,
    tone: "blue",
    action: "Create order",
  },
  {
    title: "Add New Product",
    description: "Expand and update your product catalogue.",
    label: "PRODUCT CATALOGUE",
    href: "/admin/products",
    icon: Package,
    tone: "orange",
    action: "Add product",
  },
  {
    title: "Business Reports",
    description: "Review your business data and performance.",
    label: "ANALYTICS & INSIGHTS",
    href: "/admin/reports",
    icon: BarChart3,
    tone: "pink",
    action: "View reports",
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
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  );
}

export default function DashboardView({
  name,
  dateLabel,
  stats,
  activity,
  tasks,
  enquiries,
}: DashboardViewProps) {
  const maxActivity = Math.max(...activity.map((item) => item.count), 1);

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
              <span>New enquiries will appear here as they arrive.</span>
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
                    <div
                      className="chart-column"
                      key={`${item.day}-${index}`}
                    >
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
              <p>Everything you need to keep business moving.</p>
            </div>

            <span className="quick-count">04 ACTIONS</span>
          </div>

          <div className="quick-grid">
            {quickActions.map((action, index) => {
              const Icon = action.icon;

              return (
                <Link
                  href={action.href}
                  key={action.title}
                  className={`quick-action ${action.tone}`}
                  style={{ animationDelay: `${index * 65}ms` }}
                >
                  <div className="quick-action-top">
                    <div className="quick-icon">
                      <Icon size={22} strokeWidth={2} />
                    </div>

                    <ArrowUpRight className="quick-arrow" size={19} />
                  </div>

                  <div className="quick-copy">
                    <span className="quick-label">{action.label}</span>
                    <strong>{action.title}</strong>
                    <span className="quick-description">
                      {action.description}
                    </span>
                  </div>

                  <div className="quick-action-bottom">
                    <span>{action.action}</span>
                    <ArrowRight size={15} />
                  </div>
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
                        <span
                          className={`priority-label ${priorityClass(task.priority)}`}
                        >
                          {task.priority.replace(/_/g, " ")}
                        </span>
                      </td>

                      <td className="due-date">{task.dueDate}</td>

                      <td>
                        <span
                          className={`status-pill ${statusClass(task.status)}`}
                        >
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

                  <span
                    className={`status-pill ${statusClass(enquiry.status)}`}
                  >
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
    </main>
  );
}