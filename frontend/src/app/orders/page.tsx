"use client";

import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { AppShell } from "@/components/app-shell";
import { Protected } from "@/components/protected";
import { PageHeader } from "@/components/ui/page";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

const GET_ORDERS = gql`query { getMyOrders { id total status orderItems { id menuItemId quantity } } }`;

function statusVariant(status: string) {
  if (status === "PAID") return "success";
  if (status === "CANCELLED") return "danger";
  return "warning";
}

export default function OrdersPage() {
  const { data, loading } = useQuery<{ getMyOrders: { id: string; total: number; status: string; orderItems: { id: string; quantity: number }[] }[] }>(GET_ORDERS);

  return (
    <Protected>
      <AppShell>
        <PageHeader
          title="My Orders"
          description="View your past and current orders."
        />

        {loading && (
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <Spinner />
            <span>Loading orders…</span>
          </div>
        )}

        {!loading && !data?.getMyOrders?.length && (
          <div className="text-sm text-slate-600">No orders yet.</div>
        )}

        <div className="space-y-3">
          {data?.getMyOrders?.map(
            (order: {
              id: string;
              total: number;
              status: string;
              orderItems: { id: string; quantity: number }[];
            }) => (
              <Card key={order.id}>
                <CardContent className="pt-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="font-medium text-slate-900">
                        Order #{order.id}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        Total: ${order.total.toFixed(2)}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        Items: {order.orderItems.reduce(
                          (sum: number, item) => sum + item.quantity,
                          0,
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-600">Status</span>
                      <Badge variant={statusVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ),
          )}
        </div>
      </AppShell>
    </Protected>
  );
}
