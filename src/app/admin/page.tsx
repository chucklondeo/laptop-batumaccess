import { prisma } from "@/lib/prisma";
import { Package, FileText, Eye, TrendingUp } from "lucide-react";

async function getStats() {
  const [products, inquiries, pending, views] = await Promise.all([
    prisma.product.count({ where: { isActive: true } }),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: "PENDING" } }),
    prisma.product.aggregate({ _sum: { viewCount: true } }),
  ]);
  return { products, inquiries, pending, views: views._sum.viewCount || 0 };
}

async function getRecentInquiries() {
  return prisma.inquiry.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      items: { include: { product: { select: { name: true } } } },
    },
  });
}

export default async function AdminDashboardPage() {
  const [stats, recentInquiries] = await Promise.all([
    getStats(),
    getRecentInquiries(),
  ]);

  const cards = [
    { icon: Package, label: "Active Products", value: stats.products, color: "blue" },
    { icon: FileText, label: "Total Inquiries", value: stats.inquiries, color: "purple" },
    { icon: TrendingUp, label: "Pending Replies", value: stats.pending, color: "amber" },
    { icon: Eye, label: "Total Views", value: stats.views.toLocaleString(), color: "green" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {cards.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg mb-4 bg-${color}-50 border border-${color}-100`}>
              <Icon className={`h-5 w-5 text-${color}-600`} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            <div className="text-sm text-gray-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent Inquiries */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
          <h2 className="font-semibold text-gray-900">Recent Inquiries</h2>
          <a href="/admin/inquiries" className="text-sm text-blue-600 hover:text-blue-700">
            View all →
          </a>
        </div>
        <div className="divide-y divide-gray-50">
          {recentInquiries.map((inquiry) => (
            <div key={inquiry.id} className="flex items-center gap-4 px-6 py-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-gray-900">{inquiry.company}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {inquiry.contactName} · {inquiry.email}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {inquiry.items.length} product(s):{" "}
                  {inquiry.items
                    .slice(0, 2)
                    .map((i) => i.product.name)
                    .join(", ")}
                  {inquiry.items.length > 2 && "..."}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                    inquiry.status === "PENDING"
                      ? "bg-yellow-50 text-yellow-600 border border-yellow-100"
                      : inquiry.status === "REPLIED"
                      ? "bg-green-50 text-green-600 border border-green-100"
                      : "bg-gray-50 text-gray-500 border border-gray-100"
                  }`}
                >
                  {inquiry.status}
                </span>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(inquiry.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
          {recentInquiries.length === 0 && (
            <div className="px-6 py-10 text-center text-gray-400 text-sm">
              No inquiries yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
