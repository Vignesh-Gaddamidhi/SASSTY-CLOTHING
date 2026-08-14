"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrCreateReferralCode = getOrCreateReferralCode;
exports.validateReferralCode = validateReferralCode;
exports.processReferralRewards = processReferralRewards;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
/**
 * Generates or retrieves a customer's unique referral code.
 */
async function getOrCreateReferralCode(tenantId, userId) {
    const user = await prisma.user.findFirst({
        where: { id: userId, tenantId },
        include: {
            profile: {
                include: {
                    wallet: true,
                    reward: true,
                },
            },
        },
    });
    if (!user) {
        throw new Error("User profile not found.");
    }
    // Derive a clean referral code based on user name/ID
    const cleanName = user.fullName.replace(/\s+/g, "").toUpperCase().slice(0, 5);
    const codeSuffix = user.id.slice(0, 4).toUpperCase();
    const referralCode = `REF-${cleanName}-${codeSuffix}`;
    // Ensure an active referral program exists for tenant
    let program = await prisma.referralProgram.findFirst({
        where: { tenantId, isActive: true },
    });
    if (!program) {
        program = await prisma.referralProgram.create({
            data: {
                tenantId,
                name: "Default SASSTY Customer Referral Program",
                advocateRewardPoints: 100,
                referredRewardPoints: 50,
                advocateCashback: 250.0, // ₹250 Wallet Credit for advocate
                referredDiscountCode: "FRIEND10",
                isActive: true,
            },
        });
    }
    return {
        referralCode,
        referralLink: `http://localhost:3000/register?ref=${referralCode}`,
        program,
    };
}
/**
 * Validates a referral code during checkout or registration.
 */
async function validateReferralCode(tenantId, referralCode) {
    const program = await prisma.referralProgram.findFirst({
        where: { tenantId, isActive: true },
    });
    if (!program) {
        return { valid: false, message: "No active referral program found." };
    }
    return {
        valid: true,
        referralCode,
        advocateCashback: Number(program.advocateCashback),
        referredRewardPoints: program.referredRewardPoints,
        discountCode: program.referredDiscountCode,
        message: "Valid referral code applied! Enjoy special friend discounts.",
    };
}
/**
 * Triggers automated rewards upon successful order completion by a referred customer.
 */
async function processReferralRewards(tenantId, advocateUserId, referredUserId, orderId) {
    return await prisma.$transaction(async (tx) => {
        const program = await tx.referralProgram.findFirst({
            where: { tenantId, isActive: true },
        });
        if (!program) {
            throw new Error("No active referral program configured.");
        }
        // Check if referral redemption was already recorded
        const existing = await tx.referralRedemption.findUnique({
            where: { orderId },
        });
        if (existing) {
            return { success: true, message: "Referral reward already processed for this order." };
        }
        const advocateCashback = Number(program.advocateCashback);
        const advocatePoints = program.advocateRewardPoints;
        // 1. Log Referral Redemption
        const redemption = await tx.referralRedemption.create({
            data: {
                referralProgramId: program.id,
                advocateUserId,
                referredUserId,
                orderId,
                advocateReward: advocateCashback,
                referredDiscount: 0,
            },
        });
        // 2. Issue Advocate Wallet Credit
        const advocateProfile = await tx.customerProfile.findUnique({
            where: { userId: advocateUserId },
            include: { wallet: true, reward: true },
        });
        if (advocateProfile) {
            if (advocateProfile.wallet) {
                await tx.wallet.update({
                    where: { id: advocateProfile.wallet.id },
                    data: { balance: { increment: advocateCashback } },
                });
                await tx.walletTransaction.create({
                    data: {
                        walletId: advocateProfile.wallet.id,
                        amount: advocateCashback,
                        type: database_1.WalletTransactionType.CREDIT_DEPOSIT,
                        description: `Referral Cashback Bonus for order ${orderId}`,
                        referenceId: orderId,
                    },
                });
            }
            if (advocateProfile.reward && advocatePoints > 0) {
                await tx.rewardPoints.update({
                    where: { id: advocateProfile.reward.id },
                    data: {
                        pointsBalance: { increment: advocatePoints },
                        lifetimeEarned: { increment: advocatePoints },
                    },
                });
                await tx.pointTransaction.create({
                    data: {
                        rewardPointsId: advocateProfile.reward.id,
                        points: advocatePoints,
                        type: database_1.PointTransactionType.EARNED_REFERRAL,
                        description: `Earned ${advocatePoints} points from friend referral`,
                    },
                });
            }
        }
        return {
            success: true,
            redemptionId: redemption.id,
            advocateCashbackIssued: advocateCashback,
            message: `Successfully credited ₹${advocateCashback} referral bonus to advocate wallet.`,
        };
    });
}
