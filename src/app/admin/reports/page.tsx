import AdminShell from "@/components/admin/AdminShell";
import { requireRole } from "@/lib/permissions";
import clientPromise from "@/lib/mongodb";

export const instant = false;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default async function ReportsPage() {
  const user = await requireRole(["SUPER_ADMIN", "ADMIN"]);

  const client = await clientPromise;
  const db = client.db("digital_consultancies");

  const [
    totalClients,
    totalOrders,
    totalProducts,
    totalEnquiries,
    paidOrders,
    pendingOrders,
    completedOrders,
    enquiryPipeline,
    monthlyOrders,
  ] = await Promise.all([
    db.collection("clients").countDocuments(),
    db.collection("orders").countDocuments(),
    db.collection("products").countDocuments(),
    db.collection("enquiries").countDocuments(),
    db.collection("orders").aggregate([
      { $match: { paymentStatus: "PAID" } },
      { $group: { _id: null, revenue: { $sum: "$total" } } },
    ]).toArray(),
    db.collection("orders").countDocuments({ paymentStatus: { $in: ["UNPAID", "PARTIAL"] } }),
    db.collection("orders").countDocuments({ orderStatus: "COMPLETED" }),
    db.collection("enquiries").aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]).toArray(),
    db.collection("orders").aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      },
      { $group: { _id: null, count: { $sum: 1 }, value: { $sum: "$total" } } },
    ]).toArray(),
  ]);

  const revenue = Number(paidOrders[0]?.revenue ?? 0);
  const monthCount = Number(monthlyOrders[0]?.count ?? 0);
  const monthValue = Number(monthlyOrders[0]?.value ?? 0);

  const stats = [
    { label: "Total clients", value: totalClients },
    { label: "Total orders", value: totalOrders },
    { label: "Total products", value: totalProducts },
    { label: "Total enquiries", value: totalEnquiries },
    { label: "Paid order revenue", value: formatCurrency(revenue) },
    { label: "Pending payments", value: pendingOrders },
    { label: "Completed orders", value: completedOrders },
    { label: "Orders this month", value: monthCount },
    { label: "Order value this month", value: formatCurrency(monthValue) },
  ];

  return (
    <AdminShell user={user}>
      <main style={{ padding: "4px 0" }}>
        <div style={{ marginBottom: 25 }}>
          <div style={{ color: "#8275c5", fontSize: 10, fontWeight: 800, letterSpacing: 1.5 }}>
            BUSINESS ANALYTICS
          </div>
          <h1 style={{ margin: "8px 0", fontSize: 28, fontWeight: 800 }}>
            Reports
          </h1>
          <p style={{ color: "#85899d", fontSize: 13 }}>
            Business performance calculated from your database records.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: 15,
        }}>
          {stats.map((stat) => (
            <section key={stat.label} style={{
              padding: 20,
              border: "1px solid #e9e8f3",
              borderRadius: 13,
              background: "#fff",
            }}>
              <div style={{ color: "#85899d", fontSize: 12 }}>{stat.label}</div>
              <div style={{
                marginTop: 12,
                color: "#29263e",
                fontSize: 25,
                fontWeight: 800,
                overflowWrap: "anywhere",
              }}>
                {stat.value}
              </div>
            </section>
          ))}
        </div>

        <section style={{
          marginTop: 25,
          padding: 22,
          border: "1px solid #e9e8f3",
          borderRadius: 13,
          background: "#fff",
        }}>
          <h2 style={{ margin: "0 0 16px", fontSize: 17, fontWeight: 800 }}>
            Enquiry pipeline
          </h2>

          {enquiryPipeline.length === 0 ? (
            <p style={{ color: "#85899d", fontSize: 13 }}>
              No enquiry records available yet.
            </p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {enquiryPipeline.map((item) => (
                <div key={String(item._id)} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 15,
                  paddingBottom: 10,
                  borderBottom: "1px solid #f0f0f5",
                  fontSize: 13,
                }}>
                  <span style={{ color: "#55596d" }}>
                    {String(item._id ?? "Unspecified").replaceAll("_", " ")}
                  </span>
                  <strong>{Number(item.count)}</strong>
                </div>
              ))}
            </div>
          )}
        </section>

        <p style={{ marginTop: 18, color: "#9296a8", fontSize: 11 }}>
          Revenue includes orders marked PAID only. Monthly order value includes all orders created this month, regardless of payment status.
        </p>
      </main>
    </AdminShell>
  );
}
