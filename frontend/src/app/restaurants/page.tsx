"use client";

import { gql } from "@apollo/client";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client/react";
import { AppShell } from "@/components/app-shell";
import { Protected } from "@/components/protected";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui/page";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const GET_RESTAURANTS = gql`query { getRestaurants { id name country } }`;
const GET_MENU = gql`query($restaurantId: String!) { getMenuItems(restaurantId: $restaurantId) { id name price } }`;
const CREATE_ORDER = gql`mutation($input: CreateOrderInput!) { createOrder(input: $input) { id total status } }`;

export default function RestaurantsPage() {
  const { data } = useQuery<{ getRestaurants: { id: string; name: string; country: string }[] }>(GET_RESTAURANTS);
  const [loadMenu, { data: menuData }] = useLazyQuery<{ getMenuItems: { id: string; name: string; price: number }[] }>(GET_MENU);
  const [createOrder, { loading }] = useMutation(CREATE_ORDER);

  return (
    <Protected>
      <AppShell>
        <PageHeader
          title="Restaurants"
          description="Choose a restaurant to browse its menu."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {data?.getRestaurants?.map(
            (restaurant: { id: string; name: string; country: string }) => (
              <button
                key={restaurant.id}
                type="button"
                onClick={() =>
                  loadMenu({ variables: { restaurantId: restaurant.id } })
                }
                className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium text-slate-900">
                      {restaurant.name}
                    </div>
                    <div className="mt-1 text-sm text-slate-600">
                      {restaurant.country}
                    </div>
                  </div>
                  <Badge>Menu</Badge>
                </div>
              </button>
            ),
          )}

          {!data?.getRestaurants?.length && (
            <div className="text-sm text-slate-600">No restaurants found.</div>
          )}
        </div>

        {menuData?.getMenuItems && (
          <Card className="mt-6">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">Menu</h2>
              <p className="mt-1 text-sm text-slate-600">
                Add items to create an order (qty 1).
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {menuData.getMenuItems.map(
                  (item: { id: string; name: string; price: number }) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 rounded-lg border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="text-sm text-slate-900">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-slate-600">
                          ${item.price.toFixed(2)}
                        </div>
                      </div>
                      <Button
                        loading={loading}
                        onClick={async () => {
                          await createOrder({
                            variables: {
                              input: {
                                items: [{ menuItemId: item.id, quantity: 1 }],
                              },
                            },
                          });
                          toast.success("Order created");
                        }}
                      >
                        Add to order
                      </Button>
                    </div>
                  ),
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </AppShell>
    </Protected>
  );
}
