"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { formatPrice } from "@/lib/menu";
import { useStoreData } from "@/components/StoreDataContext";
import type { OrderRecord } from "@/lib/site-types";

export default function ReceiptPrintPage() {
  return (
    <Suspense
      fallback={<div className="p-10 text-center text-sm">Loading receipt...</div>}
    >
      <ReceiptPrintInner />
    </Suspense>
  );
}

function ReceiptPrintInner() {
  const params = useParams<{ id: string }>();
  const { settings } = useStoreData();
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(`/api/admin/orders/${params.id}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          if (active) setError("Order not found.");
          return;
        }
        const data = (await res.json()) as { order: OrderRecord };
        if (active) setOrder(data.order);
      } catch {
        if (active) setError("Unable to load receipt.");
      }
    };
    const t0 = window.setTimeout(() => void load(), 0);
    return () => {
      active = false;
      window.clearTimeout(t0);
    };
  }, [params.id]);

  if (error) {
    return (
      <div className="p-10 text-center space-y-4">
        <p className="text-crimson font-medium">{error}</p>
        <Link href="/admin/orders" className="text-sm underline">
          Back to Orders
        </Link>
      </div>
    );
  }

  if (!order) {
    return <div className="p-10 text-center text-sm">Loading receipt...</div>;
  }

  const placedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(order.createdAt));

  return (
    <div className="min-h-screen bg-neutral-100 text-black py-6 px-4 print:bg-white print:p-0">
      <div className="max-w-[320px] mx-auto mb-4 flex items-center justify-between print:hidden">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-black"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Orders
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-full bg-black text-white px-4 py-1.5 text-xs font-semibold cursor-pointer"
        >
          <Printer className="h-3.5 w-3.5" />
          Print 80mm
        </button>
      </div>

      {/* 80mm Thermal Receipt Sheet */}
      <div className="w-[80mm] max-w-full mx-auto bg-white text-black font-mono text-[12px] leading-snug p-4 shadow-md border border-neutral-300 print:shadow-none print:border-0 print:w-[80mm]">
        <div className="text-center border-b border-dashed border-black pb-3 mb-3">
          <p className="text-[16px] font-bold uppercase tracking-wider">
            {settings.name}
          </p>
          <p>{settings.addressLine1}</p>
          <p>
            {settings.city}, {settings.postcode}
          </p>
          <p>
            Tel: {settings.phone} / {settings.phoneSecondary}
          </p>
        </div>

        <div className="border-b border-dashed border-black pb-2 mb-2 space-y-0.5">
          <p className="text-[14px] font-bold flex justify-between">
            <span>{order.reference}</span>
            <span className="uppercase">{order.orderType}</span>
          </p>
          <p>Placed: {placedDate}</p>
          <p>
            Requested: {order.requestedTime}
            {order.etaMinutes ? ` (ETA ${order.etaMinutes}m)` : ""}
          </p>
          <p>
            Payment: {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
          </p>
        </div>

        <div className="border-b border-dashed border-black pb-2 mb-2 space-y-0.5">
          <p className="font-bold">{order.customerName}</p>
          <p>Phone: {order.phone}</p>
          {order.orderType === "delivery" && (
            <p>
              Addr: {order.addressLine}, {order.postcode}
            </p>
          )}
        </div>

        <div className="border-b border-dashed border-black pb-2 mb-2 space-y-1.5">
          {order.items.map((item) => (
            <div key={item.cartKey}>
              <div className="flex justify-between gap-2 font-bold">
                <span>
                  {item.quantity}x {item.name}
                </span>
                <span>{formatPrice(item.unitPrice * item.quantity)}</span>
              </div>
              {item.subitemName && (
                <p className="pl-3 text-[11px]">- {item.subitemName}</p>
              )}
              {item.modifiers?.map((m) => (
                <p key={`${m.groupId}-${m.optionId}`} className="pl-3 text-[10px]">
                  {m.groupName}: {m.optionName}
                </p>
              ))}
            </div>
          ))}
        </div>

        {(order.freeBhajiRequested || order.notes) && (
          <div className="border-b border-dashed border-black pb-2 mb-2 space-y-1">
            {order.freeBhajiRequested && (
              <p className="font-bold">* FREE ONION BHAJIS (£35+ OFFER) *</p>
            )}
            {order.notes && <p>NOTE: {order.notes}</p>}
          </div>
        )}

        <div className="space-y-1 text-[13px] pb-3 border-b border-dashed border-black">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          {order.collectionDiscount > 0 && (
            <div className="flex justify-between">
              <span>Collection 10% Off</span>
              <span>-{formatPrice(order.collectionDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-[15px] pt-1">
            <span>TOTAL</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <p className="text-center text-[11px] pt-3">
          Thank you for ordering from {settings.name}!
        </p>
      </div>
    </div>
  );
}
