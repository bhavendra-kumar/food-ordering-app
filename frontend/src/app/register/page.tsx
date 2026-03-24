"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { setAuth } from "@/lib/auth";
import { toast } from "sonner";
import Link from "next/link";
import { AuthShell, PageHeader } from "@/components/ui/page";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const SIGNUP = gql`
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      accessToken
      user { id name email role country }
    }
  }
`;

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "MEMBER", country: "INDIA" });
  const [signup, { loading }] = useMutation<{ signup: { accessToken: string; user: { id: string; name: string; email: string; role: "ADMIN" | "MANAGER" | "MEMBER"; country: "INDIA" | "AMERICA" } } }>(SIGNUP);
  const router = useRouter();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await signup({ variables: { input: form } });
      if (!data) throw new Error("No response");
      setAuth(data.signup.accessToken, data.signup.user);
      toast.success("Account created");
      router.push("/restaurants");
    } catch {
      toast.error("Could not register");
    }
  };

  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <PageHeader
            title="Register"
            description="Create an account with a role and country."
            className="mb-0"
          />
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <Field label="Name" htmlFor="name">
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>

            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>

            <Field label="Password" htmlFor="password" hint="Use at least 8 characters.">
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Role" htmlFor="role">
                <Select
                  id="role"
                  name="role"
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  value={form.role}
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="MANAGER">MANAGER</option>
                  <option value="MEMBER">MEMBER</option>
                </Select>
              </Field>

              <Field label="Country" htmlFor="country">
                <Select
                  id="country"
                  name="country"
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  value={form.country}
                >
                  <option value="INDIA">INDIA</option>
                  <option value="AMERICA">AMERICA</option>
                </Select>
              </Field>
            </div>

            <Button type="submit" loading={loading} className="w-full">
              {loading ? "Creating…" : "Create account"}
            </Button>
          </form>

          <p className="mt-4 text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              className="font-medium text-slate-900 underline underline-offset-4"
              href="/login"
            >
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
