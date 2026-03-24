"use client";

import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { AppShell } from "@/components/app-shell";
import { Protected } from "@/components/protected";
import { getUser } from "@/lib/auth";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

const GET_ORDERS = gql`query { getMyOrders { id total status } }`;
const CHECKOUT = gql`mutation($orderId: String!) { checkoutOrder(orderId: $orderId) { id status } }`;
const CANCEL = gql`mutation($orderId: String!) { cancelOrder(orderId: $orderId) { id status } }`;
const ADD_PAYMENT = gql`mutation($input: AddPaymentMethodInput!) { addPaymentMethod(input: $input) { id type } }`;

export default function CheckoutPage() {
  const user = getUser();
  const { data, refetch } = useQuery<{ getMyOrders: { id: string; status: string; total: number }[] }>(GET_ORDERS);
  const [checkoutOrder] = useMutation(CHECKOUT);
  const [cancelOrder] = useMutation(CANCEL);
  const [addPaymentMethod] = useMutation(ADD_PAYMENT);

  const canManageOrders = user?.role === "ADMIN" || user?.role === "MANAGER";
  const canManagePayments = user?.role === "ADMIN";

  return (
    <Protected>
      <AppShell>
        <PageHeader
          title="Checkout"
          description="Managers/Admins can checkout or cancel orders; Admins can also add payment methods."
        />
        {!canManageOrders ? (
          <Alert variant="warning">Members cannot checkout or cancel orders.</Alert>
        ) : (
          <div className="space-y-3">
            {data?.getMyOrders?.map((order: { id: string; status: string; total: number }) => (
              <Card key={order.id}>
                <CardContent className="pt-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm text-slate-900">
                      <div className="font-medium">Order #{order.id}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-slate-600">
                        <Badge>{order.status}</Badge>
                        <span>${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="success"
                        onClick={async () => {
                          await checkoutOrder({
                            variables: { orderId: order.id },
                          });
                          await refetch();
                          toast.success("Order paid");
                        }}
                      >
                        Checkout
                      </Button>
                      <Button
                        variant="danger"
                        onClick={async () => {
                          await cancelOrder({
                            variables: { orderId: order.id },
                          });
                          await refetch();
                          toast.success("Order cancelled");
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {!data?.getMyOrders?.length && (
              <div className="text-sm text-slate-600">No orders to manage.</div>
            )}
          </div>
        )}
        {canManagePayments && (
          <Card className="mt-6">
            <CardHeader>
              <h2 className="text-base font-semibold text-slate-900">
                Payment Methods (Admin only)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Add a payment method type for your account.
              </p>
            </CardHeader>
            <CardContent>
              <Button
                onClick={async () => {
                  await addPaymentMethod({
                    variables: { input: { type: "CARD" } },
                  });
                  toast.success("Payment method added");
                }}
              >
                Add CARD
              </Button>
            </CardContent>
          </Card>
        )}
      </AppShell>
    </Protected>
  );
}
