"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.creditStoreWallet = creditStoreWallet;
exports.debitStoreWallet = debitStoreWallet;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function creditStoreWallet(customerProfileId, amount, type, description, referenceId) {
    if (amount <= 0) {
        throw new Error("Credit amount must be greater than zero.");
    }
    return await prisma.$transaction(async (tx) => {
        let wallet = await tx.wallet.findUnique({
            where: { customerProfileId },
        });
        if (!wallet) {
            wallet = await tx.wallet.create({
                data: {
                    customerProfileId,
                    balance: 0.0,
                    currency: "INR",
                },
            });
        }
        const updatedWallet = await tx.wallet.update({
            where: { id: wallet.id },
            data: {
                balance: { increment: amount },
            },
        });
        await tx.walletTransaction.create({
            data: {
                walletId: wallet.id,
                amount,
                type,
                description,
                referenceId,
            },
        });
        return {
            walletId: wallet.id,
            customerProfileId,
            amountChanged: amount,
            newBalance: Number(updatedWallet.balance),
            transactionType: type,
            referenceId,
        };
    });
}
async function debitStoreWallet(customerProfileId, amountToDebit, description, referenceId) {
    if (amountToDebit <= 0) {
        throw new Error("Debit amount must be greater than zero.");
    }
    return await prisma.$transaction(async (tx) => {
        const wallet = await tx.wallet.findUnique({
            where: { customerProfileId },
        });
        const currentBalance = Number(wallet?.balance || 0);
        if (!wallet || currentBalance < amountToDebit) {
            throw new Error(`Insufficient wallet balance. Available: ₹${currentBalance}, Requested: ₹${amountToDebit}`);
        }
        const updatedWallet = await tx.wallet.update({
            where: { id: wallet.id },
            data: {
                balance: { decrement: amountToDebit },
            },
        });
        await tx.walletTransaction.create({
            data: {
                walletId: wallet.id,
                amount: -amountToDebit,
                type: database_1.WalletTransactionType.DEBIT_PURCHASE,
                description,
                referenceId,
            },
        });
        return {
            walletId: wallet.id,
            customerProfileId,
            amountChanged: -amountToDebit,
            newBalance: Number(updatedWallet.balance),
            transactionType: database_1.WalletTransactionType.DEBIT_PURCHASE,
            referenceId,
        };
    });
}
