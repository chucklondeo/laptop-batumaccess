"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ChevronDown, Mail, Phone, Building2, Package } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "PENDING" | "REPLIED" | "CLOSED";

async function fetchInquiries(status?: string) {
  const qs = status ? `?status=${status}` : "";
  const res = await fetch(`/api/admin/inquiries${qs}`);
  return res.json();
}

export default function AdminInquiriesPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-inquiries", statusFilter],
    queryFn: () => fetchInquiries(statusFilter),
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Status }) => {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-inquiries"] });
    },
  });

  const statusColors: Record<Status, string> = {
    PENDING: "bg-yellow-50 text-yellow-600 border-yellow-100",
    REPLIED: "bg-green-50 text-green-600 border-green-100",
    CLOSED: "bg-gray-50 text-gray-500 border-gray-100",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="REPLIED">Replied</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="space-y-3">
          {data?.inquiries?.map((inquiry: {
            id: string;
            company: string;
            contactName: string;
            phone: string;
            email: string;
            status: Status;
            message: string | null;
            createdAt: string;
            items: Array<{
              id: string;
              quantity: number;
              note: string | null;
              product: { name: string; model: string | null; images: string[] };
            }>;
          }) => (
            <div key={inquiry.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div
                className="flex items-center gap-4 p-5 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setExpandedId(expandedId === inquiry.id ? null : inquiry.id)}
              >
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-400 shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-gray-900">{inquiry.company}</p>
                      <p className="text-xs text-gray-400">{inquiry.contactName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{inquiry.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Package className="h-3.5 w-3.5 shrink-0" />
                    <span>{inquiry.items.length} product(s)</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border",
                      statusColors[inquiry.status]
                    )}
                  >
                    {inquiry.status}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(inquiry.createdAt).toLocaleDateString()}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-gray-400 transition-transform",
                      expandedId === inquiry.id && "rotate-180"
                    )}
                  />
                </div>
              </div>

              {expandedId === inquiry.id && (
                <div className="border-t border-gray-50 p-5 bg-gray-50">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-5">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Contact Info
                      </h4>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-3.5 w-3.5 text-gray-400" />
                          <span>{inquiry.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-3.5 w-3.5 text-gray-400" />
                          <a href={`mailto:${inquiry.email}`} className="text-blue-600 hover:underline">
                            {inquiry.email}
                          </a>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Message
                      </h4>
                      <p className="text-sm text-gray-600">{inquiry.message || "—"}</p>
                    </div>
                  </div>

                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Products Requested
                  </h4>
                  <div className="space-y-2 mb-5">
                    {inquiry.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-100">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                          {item.product.model && (
                            <p className="text-xs text-gray-400">Model: {item.product.model}</p>
                          )}
                          {item.note && <p className="text-xs text-gray-500 mt-1">Note: {item.note}</p>}
                        </div>
                        <span className="text-sm font-semibold text-gray-700">
                          Qty: {item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {(["PENDING", "REPLIED", "CLOSED"] as Status[]).map((s) => (
                      <button
                        key={s}
                        disabled={inquiry.status === s || updateStatus.isPending}
                        onClick={() => updateStatus.mutate({ id: inquiry.id, status: s })}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                          inquiry.status === s
                            ? statusColors[s] + " cursor-default"
                            : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600 bg-white"
                        )}
                      >
                        Mark {s}
                      </button>
                    ))}
                    <a
                      href={`mailto:${inquiry.email}?subject=Re: Your Inquiry to Batum Technology&body=Dear ${inquiry.contactName},%0A%0A`}
                      className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Reply by Email
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
          {data?.inquiries?.length === 0 && (
            <div className="text-center py-12 text-gray-400">No inquiries found</div>
          )}
        </div>
      )}
    </div>
  );
}
