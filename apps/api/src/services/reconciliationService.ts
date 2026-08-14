import {
  PrismaClient,
  TransactionStatus,
  LedgerAccountCategory,
  LedgerEntryType,
} from "@sassty/database";

const prisma = new PrismaClient();

export interface ReconciliationDiscrepancy {
  orderId: string;
  orderNumber: string;
  transactionRef: string;
  gatewayTxId: string;
  orderGrandTotal: number;
  gatewayAmount: number;
  ledgerCreditTotal: number;
  ledgerDebitTotal: number;
  discrepancyType:
    "MISSING_LEDGER_ENTRY" | "AMOUNT_MISMATCH" | "UNVERIFIED_GATEWAY_WEBHOOK" | "BALANCED";
  status: "OK" | "AUDIT_FLAGGED";
  variance: number;
}

export interface SystemAuditSummary {
  reconciledCount: number;
  flaggedCount: number;
  totalAuditedAmount: number;
  totalVariance: number;
  discrepancies: ReconciliationDiscrepancy[];
}

export async function runEndToEndFinancialAudit(tenantId: string): Promise<SystemAuditSummary> {
  const transactions = await prisma.transaction.findMany({
    where: { tenantId },
    include: {
      order: {
        include: {
          ledgerEntries: true,
        },
      },
      ledgerEntries: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const discrepancies: ReconciliationDiscrepancy[] = [];
  let reconciledCount = 0;
  let flaggedCount = 0;
  let totalAuditedAmount = 0;
  let totalVariance = 0;

  for (const tx of transactions) {
    const gatewayAmount = Number(tx.amount);
    totalAuditedAmount += gatewayAmount;

    const order = tx.order;
    const orderGrandTotal = order ? Number(order.grandTotal) : gatewayAmount;

    const ledgerEntries = tx.ledgerEntries;
    const creditTotal = ledgerEntries
      .filter((e) => e.entryType === LedgerEntryType.CREDIT)
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const debitTotal = ledgerEntries
      .filter((e) => e.entryType === LedgerEntryType.DEBIT)
      .reduce((sum, e) => sum + Number(e.amount), 0);

    let discrepancyType: ReconciliationDiscrepancy["discrepancyType"] = "BALANCED";
    let status: ReconciliationDiscrepancy["status"] = "OK";
    let variance = 0;

    if (tx.status === TransactionStatus.SUCCESS && ledgerEntries.length === 0) {
      discrepancyType = "MISSING_LEDGER_ENTRY";
      status = "AUDIT_FLAGGED";
      variance = gatewayAmount;
    } else if (Math.abs(orderGrandTotal - gatewayAmount) > 0.01) {
      discrepancyType = "AMOUNT_MISMATCH";
      status = "AUDIT_FLAGGED";
      variance = Math.abs(orderGrandTotal - gatewayAmount);
    } else if (
      Math.abs(creditTotal - debitTotal) > 0.01 &&
      tx.status === TransactionStatus.SUCCESS
    ) {
      discrepancyType = "AMOUNT_MISMATCH";
      status = "AUDIT_FLAGGED";
      variance = Math.abs(creditTotal - debitTotal);
    }

    if (status === "AUDIT_FLAGGED") {
      flaggedCount++;
      totalVariance += variance;
    } else {
      reconciledCount++;
    }

    discrepancies.push({
      orderId: tx.orderId || "N/A",
      orderNumber: order?.orderNumber || "DIRECT_TXN",
      transactionRef: tx.transactionRef,
      gatewayTxId: tx.gatewayTxId || "N/A",
      orderGrandTotal,
      gatewayAmount,
      ledgerCreditTotal: creditTotal,
      ledgerDebitTotal: debitTotal,
      discrepancyType,
      status,
      variance,
    });
  }

  return {
    reconciledCount,
    flaggedCount,
    totalAuditedAmount,
    totalVariance,
    discrepancies,
  };
}

export async function repairLedgerDiscrepancy(tenantId: string, transactionRef: string) {
  return await prisma.$transaction(async (tx) => {
    const targetTx = await tx.transaction.findFirst({
      where: { tenantId, transactionRef },
      include: { ledgerEntries: true },
    });

    if (!targetTx) {
      throw new Error(`Transaction ref '${transactionRef}' not found.`);
    }

    if (targetTx.ledgerEntries.length > 0) {
      return { success: true, message: "Transaction already has ledger entries." };
    }

    await tx.financialLedger.create({
      data: {
        tenantId,
        transactionId: targetTx.id,
        orderId: targetTx.orderId || null,
        account: LedgerAccountCategory.REVENUE_SALES,
        entryType: LedgerEntryType.CREDIT,
        amount: targetTx.amount,
        currency: targetTx.currency,
        description: `Audit Repair: Revenue credit for Tx ${targetTx.transactionRef}`,
      },
    });

    await tx.financialLedger.create({
      data: {
        tenantId,
        transactionId: targetTx.id,
        orderId: targetTx.orderId || null,
        account: LedgerAccountCategory.ACCOUNTS_RECEIVABLE,
        entryType: LedgerEntryType.DEBIT,
        amount: targetTx.amount,
        currency: targetTx.currency,
        description: `Audit Repair: Cash clearing debit for Tx ${targetTx.transactionRef}`,
      },
    });

    return {
      success: true,
      message: `Ledger discrepancy repaired for transaction ${transactionRef}. Balanced double-entry records created.`,
    };
  });
}
