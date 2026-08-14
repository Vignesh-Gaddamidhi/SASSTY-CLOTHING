import { WalletTransactionType } from "@sassty/database";

export interface WalletBalanceResult {
  customerProfileId: string;
  balance: number;
  currency: string;
}

export interface WalletTransactionResult {
  id: string;
  customerProfileId: string;
  amount: number;
  type: WalletTransactionType;
  description: string;
  referenceId?: string;
  createdAt: string;
}

const walletBalances: Record<string, number> = {
  "cust-101": 1500,
  "cust-102": 450,
};

const walletHistory: WalletTransactionResult[] = [
  {
    id: "tx-1",
    customerProfileId: "cust-101",
    amount: 1500,
    type: "CREDIT" as WalletTransactionType,
    description: "Welcome Loyalty Bonus",
    createdAt: new Date().toISOString(),
  },
];

export async function getStoreWalletBalance(
  customerProfileId: string
): Promise<WalletBalanceResult> {
  const balance = walletBalances[customerProfileId] || 0;
  return {
    customerProfileId,
    balance,
    currency: "INR",
  };
}

export async function creditStoreWallet(
  customerProfileId: string,
  amount: number,
  type: WalletTransactionType,
  description?: string,
  referenceId?: string
): Promise<WalletTransactionResult> {
  const current = walletBalances[customerProfileId] || 0;
  walletBalances[customerProfileId] = current + amount;

  const tx: WalletTransactionResult = {
    id: `tx-${Date.now()}`,
    customerProfileId,
    amount,
    type,
    description: description || "Wallet Credit",
    referenceId,
    createdAt: new Date().toISOString(),
  };

  walletHistory.unshift(tx);
  return tx;
}

export async function debitStoreWallet(
  customerProfileId: string,
  amount: number,
  description?: string,
  referenceId?: string
): Promise<WalletTransactionResult> {
  const current = walletBalances[customerProfileId] || 0;
  if (current < amount) {
    throw new Error(`Insufficient wallet balance. Current: ₹${current}, Required: ₹${amount}`);
  }

  walletBalances[customerProfileId] = current - amount;

  const tx: WalletTransactionResult = {
    id: `tx-${Date.now()}`,
    customerProfileId,
    amount,
    type: "DEBIT" as WalletTransactionType,
    description: description || "Wallet Debit",
    referenceId,
    createdAt: new Date().toISOString(),
  };

  walletHistory.unshift(tx);
  return tx;
}

export async function getStoreWalletHistory(
  customerProfileId: string
): Promise<WalletTransactionResult[]> {
  return walletHistory.filter((t) => t.customerProfileId === customerProfileId);
}
