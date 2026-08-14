"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerVendorPayoutSettlement = triggerVendorPayoutSettlement;
exports.getVendorLedgerReport = getVendorLedgerReport;
const ledgerTransactions = [
    {
        id: "PAY-9901",
        orderId: "ORD-V8821",
        grossSalesInr: 24999,
        commissionFeeInr: 2499.9, // 10%
        tdsTaxWithheldInr: 249.99, // 1%
        netVendorPayoutInr: 22249.11,
        payoutStatus: "PENDING_SETTLEMENT",
        createdAt: "2026-08-09T14:30:00.000Z",
    },
    {
        id: "PAY-9902",
        orderId: "ORD-V8822",
        grossSalesInr: 16998,
        commissionFeeInr: 1699.8,
        tdsTaxWithheldInr: 169.98,
        netVendorPayoutInr: 15128.22,
        payoutStatus: "SETTLED",
        settledAt: "2026-08-08T18:00:00.000Z",
        payoutReference: "UTR-HDFC-99182312",
        createdAt: "2026-08-08T11:15:00.000Z",
    },
    {
        id: "PAY-9903",
        orderId: "ORD-V8823",
        grossSalesInr: 24999,
        commissionFeeInr: 2499.9,
        tdsTaxWithheldInr: 249.99,
        netVendorPayoutInr: 22249.11,
        payoutStatus: "SETTLED",
        settledAt: "2026-08-07T17:30:00.000Z",
        payoutReference: "UTR-ICICI-88129301",
        createdAt: "2026-08-07T09:20:00.000Z",
    },
];
/**
 * Triggers automated payout settlement calculation for pending vendor balance.
 */
async function triggerVendorPayoutSettlement(vendorId) {
    const pendingTx = ledgerTransactions.filter((t) => t.payoutStatus === "PENDING_SETTLEMENT");
    pendingTx.forEach((tx) => {
        tx.payoutStatus = "SETTLED";
        tx.settledAt = new Date().toISOString();
        tx.payoutReference = `UTR-AXIS-${Math.floor(10000000 + Math.random() * 90000000)}`;
    });
    return getVendorLedgerReport(vendorId);
}
/**
 * Retrieves the vendor payout ledger summary and calculated commission breakdowns.
 */
async function getVendorLedgerReport(vendorId = "vendor-8821") {
    const grossTotal = ledgerTransactions.reduce((acc, t) => acc + t.grossSalesInr, 0);
    const commissionTotal = ledgerTransactions.reduce((acc, t) => acc + t.commissionFeeInr, 0);
    const tdsTotal = ledgerTransactions.reduce((acc, t) => acc + t.tdsTaxWithheldInr, 0);
    const netTotal = ledgerTransactions.reduce((acc, t) => acc + t.netVendorPayoutInr, 0);
    const pending = ledgerTransactions
        .filter((t) => t.payoutStatus === "PENDING_SETTLEMENT")
        .reduce((acc, t) => acc + t.netVendorPayoutInr, 0);
    const settled = ledgerTransactions
        .filter((t) => t.payoutStatus === "SETTLED")
        .reduce((acc, t) => acc + t.netVendorPayoutInr, 0);
    return {
        vendorId,
        vendorName: "Royal Silk House",
        commissionTierPercent: 10,
        totalGrossSalesInr: grossTotal,
        totalCommissionPaidInr: commissionTotal,
        totalTdsWithheldInr: tdsTotal,
        totalNetPayoutInr: netTotal,
        pendingBalanceInr: pending,
        settledBalanceInr: settled,
        bankAccountMasked: "HDFC Bank (A/C ending in ****8821)",
        transactions: ledgerTransactions,
        auditedAt: new Date().toISOString(),
    };
}
