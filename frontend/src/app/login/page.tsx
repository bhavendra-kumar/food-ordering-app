"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { setAuth } from "@/lib/auth";
import { AuthShell, PageHeader } from "@/components/ui/page";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      user {
        id
        name
        email
        role
        country
      }
    }
  }
`;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, { loading }] = useMutation<{ login: { accessToken: string; user: { id: string; name: string; email: string; role: "ADMIN" | "MANAGER" | "MEMBER"; country: "INDIA" | "AMERICA" } } }>(LOGIN);
  const router = useRouter();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await login({ variables: { input: { email, password } } });
      if (!data) throw new Error("No response");
      setAuth(data.login.accessToken, data.login.user);
      toast.success("Logged in");
      router.push("/restaurants");
    } catch {
      toast.error("Invalid credentials");
    }
  };

  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <PageHeader
            title="Login"
            description="Sign in to access restaurants, orders, and checkout."
            className="mb-0"
          />
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field label="Password" htmlFor="password">
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>

            <Button
              type="submit"
              loading={loading}
              className="w-full"
            >
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>
          <p className="mt-4 text-sm text-slate-600">
            No account?{" "}
            <Link
              className="font-medium text-slate-900 underline underline-offset-4"
              href="/register"
            >
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
