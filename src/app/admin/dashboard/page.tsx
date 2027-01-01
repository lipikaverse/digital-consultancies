
import AdminShell from "@/components/admin/AdminShell";
import DashboardView from "@/components/admin/DashboardView";
import { requireRole } from "@/lib/permissions";
import clientPromise from "@/lib/mongodb";
import type { Document } from "mongodb";

export const instant = false;

type DashboardRecord = Document & {
  createdAt?: Date | string;
  title?: string;
  status?: string;
  priority?: string;
  dueDate?: Date | string;
  name?: string;
  service?: string;
  email?: string;
};

function getRecordDate(value: Date | string | undefined): Date | null {
  if (!value) return null;

  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function buildDailyCounts(
  records: DashboardRecord[],
  now: Date
) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    return {
      date,
      day: date.toLocaleDateString("en-IN", {
        weekday: "short",
      }),
      count: 0,
    };
  });

  for (const record of records) {
    const recordDate = getRecordDate(record.createdAt);
    if (!recordDate) continue;

    const matchingDay = days.find(
      (item) =>
        item.date.getFullYear() === recordDate.getFullYear() &&
        item.date.getMonth() === recordDate.getMonth() &&
        item.date.getDate() === recordDate.getDate()
    );

    if (matchingDay) matchingDay.count += 1;
  }

  return days.map(({ day, count }) => ({ day, count }));
}

function formatDate(value: Date | string | undefined) {
  const date = getRecordDate(value);

  if (!date) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

async function getDashboardData() {
  const client = await clientPromise;
  const db = client.db("digital_consultancies");

  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setHours(0, 0, 0, 0);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

  const [
    totalClients,
    totalOrders,
    totalProducts,
    totalEnquiries,
    enquiryRecords,
    taskRecords,
    latestEnquiries,
  ] = await Promise.all([
    db.collection("clients").countDocuments(),
    db.collection("orders").countDocuments(),
    db.collection("products").countDocuments(),
    db.collection("enquiries").countDocuments(),

    db.collection<DashboardRecord>("enquiries")
      .find({ createdAt: { $gte: sevenDaysAgo } })
      .project({ createdAt: 1 })
      .toArray(),

    db.collection<DashboardRecord>("tasks")
      .find({})
      .project({
        title: 1,
        status: 1,
        priority: 1,
        dueDate: 1,
        createdAt: 1,
      })
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray(),

    db.collection<DashboardRecord>("enquiries")
      .find({})
      .project({
        name: 1,
        service: 1,
        status: 1,
        createdAt: 1,
      })
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray(),
  ]);

  return {
    stats: {
      clients: totalClients,
      orders: totalOrders,
      products: totalProducts,
      enquiries: totalEnquiries,
    },

    activity: buildDailyCounts(enquiryRecords, now),

    tasks: taskRecords.map((task) => ({
      title: task.title || "Untitled task",
      status: task.status || "TODO",
      priority: task.priority || "MEDIUM",
      dueDate: formatDate(task.dueDate),
    })),

    enquiries: latestEnquiries.map((enquiry) => ({
      name: enquiry.name || "Unknown",
      service: enquiry.service || "General enquiry",
      status: enquiry.status || "NEW",
      date: formatDate(enquiry.createdAt),
    })),

    dateLabel: now.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}

export default async function AdminDashboardPage() {
  const user = await requireRole(["SUPER_ADMIN", "ADMIN"]);
  const data = await getDashboardData();

  return (
    <AdminShell user={user}>
      <DashboardView
        name={user.name || "there"}
        stats={data.stats}
        activity={data.activity}
        tasks={data.tasks}
        enquiries={data.enquiries}
        dateLabel={data.dateLabel}
      />
    </AdminShell>
  );
}
