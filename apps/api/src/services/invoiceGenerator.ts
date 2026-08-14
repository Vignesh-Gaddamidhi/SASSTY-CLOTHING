import PDFDocument from "pdfkit";
import { calculateLineGst } from "./gstTaxEngine";

export interface InvoiceOrderData {
  orderNumber: string;
  createdAt: Date;
  paymentMethod: string;
  paymentStatus: string;
  originState?: string; // Warehouse dispatch state
  subtotal: number;
  taxAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  shippingFee: number;
  discountTotal: number;
  grandTotal: number;
  currency: string;
  shippingDetails: {
    fullName: string;
    email: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    gstin?: string | null;
  };
  items: Array<{
    title: string;
    sku: string;
    size: string;
    colorName: string;
    unitPrice: number;
    quantity: number;
    hsnCode?: string;
  }>;
}

export function buildPdfInvoiceStream(
  order: InvoiceOrderData,
  writeStream: NodeJS.WritableStream
): void {
  const doc = new PDFDocument({ margin: 40, size: "A4" });
  doc.pipe(writeStream);

  const primaryColor = "#1e293b";
  const accentColor = "#4f46e5";
  const textColor = "#334155";
  const warehouseOriginState = order.originState || "Telangana";

  // Header Brand Info
  doc
    .fillColor(primaryColor)
    .fontSize(20)
    .font("Helvetica-Bold")
    .text("ATELIER SASSTY", 40, 40)
    .fontSize(8)
    .font("Helvetica")
    .fillColor("#64748b")
    .text("LUXURY APPAREL & ENTERPRISE OS", 40, 66)
    .text("GSTIN: 36AABCS9912A1Z5 | State: Telangana (36)", 40, 78);

  // Invoice Title & Meta
  doc
    .fillColor(accentColor)
    .fontSize(16)
    .font("Helvetica-Bold")
    .text("TAX INVOICE", 400, 40, { align: "right" })
    .fontSize(9)
    .font("Helvetica")
    .fillColor(textColor)
    .text(`Invoice #: ${order.orderNumber}`, 300, 62, { align: "right" })
    .text(`Date: ${order.createdAt.toLocaleDateString("en-IN")}`, 300, 75, { align: "right" })
    .text(`Payment: ${order.paymentMethod} (${order.paymentStatus})`, 300, 88, { align: "right" });

  doc.moveTo(40, 106).lineTo(555, 106).strokeColor("#e2e8f0").lineWidth(1).stroke();

  // Billed / Shipped Addresses
  doc
    .fontSize(10)
    .font("Helvetica-Bold")
    .fillColor(primaryColor)
    .text("Place of Supply & Delivery Address:", 40, 118);

  doc
    .fontSize(9)
    .font("Helvetica")
    .fillColor(textColor)
    .text(order.shippingDetails.fullName, 40, 133)
    .text(`${order.shippingDetails.addressLine}`, 40, 146)
    .text(
      `${order.shippingDetails.city}, ${order.shippingDetails.state} - ${order.shippingDetails.postalCode}`,
      40,
      159
    )
    .text(`Phone: ${order.shippingDetails.phone} | Email: ${order.shippingDetails.email}`, 40, 172);

  if (order.shippingDetails.gstin) {
    doc.text(`Recipient GSTIN: ${order.shippingDetails.gstin}`, 40, 185);
  }

  // GST Table Header
  const tableTop = 205;
  doc.rect(40, tableTop, 515, 20).fill("#f8fafc");

  doc
    .fillColor(primaryColor)
    .fontSize(8)
    .font("Helvetica-Bold")
    .text("ITEM & SKU", 48, tableTop + 6)
    .text("HSN", 210, tableTop + 6, { width: 35, align: "center" })
    .text("QTY", 250, tableTop + 6, { width: 30, align: "center" })
    .text("TAXABLE", 285, tableTop + 6, { width: 65, align: "right" })
    .text("GST %", 355, tableTop + 6, { width: 40, align: "center" })
    .text("TAX (INR)", 400, tableTop + 6, { width: 60, align: "right" })
    .text("TOTAL (INR)", 465, tableTop + 6, { width: 80, align: "right" });

  // GST Table Rows
  let currentY = tableTop + 25;
  let totalCgstAcc = 0;
  let totalSgstAcc = 0;
  let totalIgstAcc = 0;

  doc.font("Helvetica").fontSize(8).fillColor(textColor);

  order.items.forEach((item) => {
    const gstInfo = calculateLineGst({
      originState: warehouseOriginState,
      destinationState: order.shippingDetails.state,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      hsnCode: item.hsnCode,
    });

    totalCgstAcc += gstInfo.cgstAmount;
    totalSgstAcc += gstInfo.sgstAmount;
    totalIgstAcc += gstInfo.igstAmount;

    doc
      .font("Helvetica-Bold")
      .text(item.title, 48, currentY, { width: 155, height: 10 })
      .font("Helvetica")
      .fillColor("#64748b")
      .text(`SKU: ${item.sku} (${item.size})`, 48, currentY + 11)
      .fillColor(textColor)
      .text(gstInfo.hsnCode, 210, currentY, { width: 35, align: "center" })
      .text(`${item.quantity}`, 250, currentY, { width: 30, align: "center" })
      .text(`Rs. ${gstInfo.taxableValue.toLocaleString("en-IN")}`, 285, currentY, {
        width: 65,
        align: "right",
      })
      .text(`${gstInfo.gstRate}%`, 355, currentY, { width: 40, align: "center" })
      .text(`Rs. ${gstInfo.totalTax.toLocaleString("en-IN")}`, 400, currentY, {
        width: 60,
        align: "right",
      })
      .text(`Rs. ${gstInfo.lineTotal.toLocaleString("en-IN")}`, 465, currentY, {
        width: 80,
        align: "right",
      });

    currentY += 26;
  });

  doc
    .moveTo(40, currentY + 4)
    .lineTo(555, currentY + 4)
    .strokeColor("#e2e8f0")
    .stroke();

  // Financial Breakdown Box
  const summaryY = currentY + 12;
  const isIntraStateSupply = totalIgstAcc === 0;

  doc
    .font("Helvetica")
    .fontSize(8)
    .text("Taxable Subtotal:", 350, summaryY, { width: 100, align: "right" })
    .text(`Rs. ${order.subtotal.toLocaleString("en-IN")}`, 455, summaryY, {
      width: 90,
      align: "right",
    });

  if (isIntraStateSupply) {
    doc
      .text("CGST Total:", 350, summaryY + 14, { width: 100, align: "right" })
      .text(`Rs. ${totalCgstAcc.toLocaleString("en-IN")}`, 455, summaryY + 14, {
        width: 90,
        align: "right",
      })
      .text("SGST Total:", 350, summaryY + 28, { width: 100, align: "right" })
      .text(`Rs. ${totalSgstAcc.toLocaleString("en-IN")}`, 455, summaryY + 28, {
        width: 90,
        align: "right",
      });
  } else {
    doc
      .text("IGST Total:", 350, summaryY + 14, { width: 100, align: "right" })
      .text(`Rs. ${totalIgstAcc.toLocaleString("en-IN")}`, 455, summaryY + 14, {
        width: 90,
        align: "right",
      });
  }

  doc
    .text("Shipping Fee:", 350, summaryY + 42, { width: 100, align: "right" })
    .text(`Rs. ${order.shippingFee.toLocaleString("en-IN")}`, 455, summaryY + 42, {
      width: 90,
      align: "right",
    });

  doc.rect(340, summaryY + 58, 215, 22).fill(primaryColor);

  doc
    .fillColor("#ffffff")
    .font("Helvetica-Bold")
    .fontSize(9)
    .text("TOTAL INVOICE VALUE:", 345, summaryY + 64, { width: 105, align: "right" })
    .text(`Rs. ${order.grandTotal.toLocaleString("en-IN")}`, 455, summaryY + 64, {
      width: 90,
      align: "right",
    });

  // Footer Note
  doc
    .fillColor("#94a3b8")
    .fontSize(7.5)
    .font("Helvetica")
    .text(
      `Supply Type: ${isIntraStateSupply ? "Intra-State (CGST + SGST)" : "Inter-State (IGST)"} | Computer-Generated Tax Invoice under CGST Act, 2017.`,
      40,
      760,
      { align: "center", width: 515 }
    );

  doc.end();
}
