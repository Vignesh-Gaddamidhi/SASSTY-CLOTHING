"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  FileText,
  ChevronDown,
  ChevronUp,
  Truck,
  ExternalLink,
  Printer,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

interface OrderItem {
  id: string;
  title: string;
  brand: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image: string;
}

interface DetailedOrder {
  id: string;
  date: string;
  paymentMethod: string;
  shippingAddress: string;
  carrier: string;
  trackingNumber: string;
  status: "In Transit" | "Delivered" | "Processing";
  subtotal: number;
  shippingCost: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  items: OrderItem[];
}

const DETAILED_ORDERS: DetailedOrder[] = [
  {
    id: "SASSTY-2026-8842",
    date: "August 2, 2026",
    paymentMethod: "Visa ending in 4242",
    shippingAddress: "Plot No. 42, Jubilee Hills, Road No. 36, Hyderabad, Telangana 500033",
    carrier: "DHL Express Worldwide",
    trackingNumber: "DHL-9018274635-IN",
    status: "In Transit",
    subtotal: 32700,
    shippingCost: 0,
    taxAmount: 2943,
    discountAmount: 3270,
    totalAmount: 32373,
    items: [
      {
        id: "i1",
        title: "Double-Breasted Cashmere Overcoat",
        brand: "ATELIER SASSTY",
        size: "M",
        color: "Obsidian Black",
        price: 28500,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=400&auto=format&fit=crop",
      },
      {
        id: "i2",
        title: "Heavyweight 320 GSM Drop-Shoulder Tee",
        brand: "SASSTY STREET",
        size: "L",
        color: "Off White",
        price: 4200,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "SASSTY-2026-7210",
    date: "July 14, 2026",
    paymentMethod: "Mastercard ending in 8819",
    shippingAddress: "Plot No. 42, Jubilee Hills, Road No. 36, Hyderabad, Telangana 500033",
    carrier: "FedEx International Priority",
    trackingNumber: "FDX-7712093841-IN",
    status: "Delivered",
    subtotal: 22400,
    shippingCost: 0,
    taxAmount: 2016,
    discountAmount: 0,
    totalAmount: 24416,
    items: [
      {
        id: "i3",
        title: "Structured Silk Tuxedo Blazer",
        brand: "SASSTY COUTURE",
        size: "40R",
        color: "Midnight Blue",
        price: 22400,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400&auto=format&fit=crop",
      },
    ],
  },
];

export default function ExpandedOrderHistoryPage() {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>("SASSTY-2026-8842");

  const toggleExpand = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  // Client-side printable PDF window generator
  const handlePrintInvoice = (order: DetailedOrder) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const invoiceHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice #${order.id} - SASSTY CLOTHING</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
            .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #111; padding-bottom: 20px; }
            .brand { font-size: 28px; font-weight: bold; letter-spacing: 4px; }
            .details { margin-top: 30px; display: flex; justify-content: space-between; font-size: 13px; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-top: 30px; font-size: 12px; }
            th { text-align: left; padding: 12px 8px; border-bottom: 1px solid #111; text-transform: uppercase; letter-spacing: 1px; }
            td { padding: 12px 8px; border-bottom: 1px solid #eee; }
            .totals { margin-top: 30px; margin-left: auto; width: 300px; font-size: 13px; }
            .row { display: flex; justify-content: space-between; padding: 6px 0; }
            .grand-total { font-weight: bold; border-top: 2px solid #111; padding-top: 8px; font-size: 15px; }
            .footer { margin-top: 60px; text-align: center; font-size: 11px; color: #777; border-top: 1px solid #eee; padding-top: 20px; text-transform: uppercase; letter-spacing: 1px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="brand">SASSTY</div>
            <div>
              <div style="font-weight: bold; font-size: 16px;">OFFICIAL INVOICE</div>
              <div style="font-size: 12px; color: #666;">#${order.id}</div>
            </div>
          </div>

          <div class="details">
            <div>
              <strong>Billed & Shipped To:</strong><br>
              Gaddamidhi Srishailam<br>
              ${order.shippingAddress}<br>
              Payment: ${order.paymentMethod}
            </div>
            <div style="text-align: right;">
              <strong>Order Date:</strong> ${order.date}<br>
              <strong>Carrier:</strong> ${order.carrier}<br>
              <strong>Tracking:</strong> ${order.trackingNumber}
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item Description</th>
                <th>Brand</th>
                <th>Spec</th>
                <th>Qty</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${order.items
                .map(
                  (item) => `
                <tr>
                  <td><strong>${item.title}</strong></td>
                  <td>${item.brand}</td>
                  <td>${item.size} / ${item.color}</td>
                  <td>${item.quantity}</td>
                  <td style="text-align: right;">₹${(item.price * item.quantity).toLocaleString("en-IN")}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>

          <div class="totals">
            <div class="row"><span>Subtotal:</span> <span>₹${order.subtotal.toLocaleString("en-IN")}</span></div>
            <div class="row"><span>Discount:</span> <span>-₹${order.discountAmount.toLocaleString("en-IN")}</span></div>
            <div class="row"><span>GST Tax (9%):</span> <span>₹${order.taxAmount.toLocaleString("en-IN")}</span></div>
            <div class="row"><span>Express Shipping:</span> <span>${order.shippingCost === 0 ? "FREE" : `₹${order.shippingCost}`}</span></div>
            <div class="row grand-total"><span>Grand Total:</span> <span>₹${order.totalAmount.toLocaleString("en-IN")}</span></div>
          </div>

          <div class="footer">
            Thank you for shopping with SASSTY CLOTHING • Luxury Multi-Tenant Atelier Platform
          </div>

          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(invoiceHtml);
    printWindow.document.close();
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-8 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-6 mb-8 gap-4">
        <div>
          <Link
            href="/account"
            className="text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="font-serif text-3xl font-bold uppercase tracking-tight text-foreground">
            ORDER HISTORY & INVOICES
          </h1>
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-secondary/80 px-4 py-2 border border-border">
          Total Orders: {DETAILED_ORDERS.length}
        </span>
      </div>

      {/* Orders Accordion Table */}
      <div className="space-y-6">
        {DETAILED_ORDERS.map((order) => {
          const isExpanded = expandedOrderId === order.id;

          return (
            <div
              key={order.id}
              className="border border-border bg-background shadow-sm overflow-hidden transition-all"
            >
              {/* Accordion Row Bar */}
              <div
                onClick={() => toggleExpand(order.id)}
                className="p-6 bg-secondary/30 hover:bg-secondary/60 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors select-none"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <span className="font-serif font-bold text-base text-foreground">
                      #{order.id}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${
                        order.status === "In Transit"
                          ? "bg-amber-400 text-black"
                          : "bg-emerald-500 text-white"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Placed on {order.date} • {order.items.length}{" "}
                    {order.items.length === 1 ? "Item" : "Items"}
                  </p>
                </div>

                <div className="flex items-center space-x-6 justify-between sm:justify-end">
                  <div className="text-right">
                    <span className="text-xs text-muted-foreground font-semibold block">
                      Total Amount
                    </span>
                    <span className="font-bold text-sm text-foreground">
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    className="p-2 border border-border/80 bg-background hover:bg-secondary text-foreground"
                    aria-label="Expand order details"
                  >
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Order Breakdown Details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-border p-6 space-y-6"
                  >
                    {/* Items Breakdown */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Item Breakdown
                      </h4>
                      <div className="divide-y divide-border/60">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="py-3 flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center space-x-4">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-16 w-12 object-cover bg-secondary border border-border flex-shrink-0"
                              />
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-luxury text-amber-600 dark:text-amber-400 block">
                                  {item.brand}
                                </span>
                                <h5 className="font-bold uppercase tracking-wider text-foreground">
                                  {item.title}
                                </h5>
                                <p className="text-[11px] text-muted-foreground">
                                  Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="font-bold text-foreground">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metadata & Cost Breakdown Matrix */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
                      {/* Shipping & Payment Info */}
                      <div className="space-y-2 text-xs">
                        <p className="font-bold uppercase tracking-wider text-foreground">
                          Delivery & Tracking Information
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          <strong>Address:</strong> {order.shippingAddress}
                          <br />
                          <strong>Carrier:</strong> {order.carrier}
                          <br />
                          <strong>Tracking ID:</strong> {order.trackingNumber}
                        </p>
                      </div>

                      {/* Financial Calculations */}
                      <div className="space-y-1.5 text-xs uppercase tracking-wider bg-secondary/30 p-4 border border-border">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Subtotal</span>
                          <span className="font-bold text-foreground">
                            ₹{order.subtotal.toLocaleString("en-IN")}
                          </span>
                        </div>
                        {order.discountAmount > 0 && (
                          <div className="flex justify-between text-emerald-500 font-bold">
                            <span>Promo Discount</span>
                            <span>-₹{order.discountAmount.toLocaleString("en-IN")}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-muted-foreground">
                          <span>GST Tax (9%)</span>
                          <span className="font-bold text-foreground">
                            ₹{order.taxAmount.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Express Shipping</span>
                          <span className="font-bold text-foreground">
                            {order.shippingCost === 0 ? "FREE" : `₹${order.shippingCost}`}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-foreground pt-2 border-t border-border">
                          <span>Grand Total</span>
                          <span className="text-amber-600 dark:text-amber-400">
                            ₹{order.totalAmount.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Bar: Track & PDF Invoice Download */}
                    <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href="/track-order"
                        className="inline-flex items-center space-x-2 bg-secondary text-foreground px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-border hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Truck className="h-4 w-4" />
                        <span>Live Shipment Status</span>
                      </Link>

                      <button
                        onClick={() => handlePrintInvoice(order)}
                        className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity shadow-sm"
                      >
                        <Printer className="h-4 w-4" />
                        <span>DOWNLOAD PDF INVOICE</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
