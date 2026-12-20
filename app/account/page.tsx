import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AccountView } from "@/components/AccountView";

export const metadata: Metadata = {
  title: "My Account",
  description:
    "Manage your Ruchi Indian Takeaway saved delivery details, view your order history and reorder your favourite dishes.",
};

export default function AccountPage() {
  return (
    <>
      <PageHeader
        eyebrow="Member Area"
        title="My Account"
        description="View your saved delivery details, review previous orders and reorder your favourites in one click."
        breadcrumb="My Account"
      />
      <AccountView />
    </>
  );
}
