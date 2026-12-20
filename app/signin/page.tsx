import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { AuthView } from "@/components/AuthView";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in or create your Ruchi Indian Takeaway account to save your delivery details, view order history and reorder faster.",
};

function AuthFallback() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20">
      <div className="h-96 rounded-3xl bg-parchment border border-sand animate-pulse" />
    </div>
  );
}

export default function SignInPage() {
  return (
    <>
      <PageHeader
        eyebrow="Customer Account"
        title="Sign In"
        description="Sign in to place orders faster with saved delivery details and access your personal order history."
        breadcrumb="Sign In"
      />
      <Suspense fallback={<AuthFallback />}>
        <AuthView />
      </Suspense>
    </>
  );
}
