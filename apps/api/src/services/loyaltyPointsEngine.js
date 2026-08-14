"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.awardPurchasePoints = awardPurchasePoints;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function awardPurchasePoints(customerProfileId, orderAmount) {
    const pointsEarned = Math.floor(orderAmount / 100) * 10; // 10 points per ₹100
    let reward = await prisma.rewardPoints.findUnique({
        where: { customerProfileId },
    });
    if (!reward) {
        reward = await prisma.rewardPoints.create({
            data: {
                customerProfileId,
                pointsBalance: 0,
                lifetimeEarned: 0,
            },
        });
    }
    const updated = await prisma.rewardPoints.update({
        where: { id: reward.id },
        data: {
            pointsBalance: { increment: pointsEarned },
            lifetimeEarned: { increment: pointsEarned },
            transactions: {
                create: {
                    points: pointsEarned,
                    type: database_1.PointTransactionType.EARNED_PURCHASE,
                    description: `Earned ${pointsEarned} points for order purchase`,
                },
            },
        },
    });
    return {
        pointsEarned,
        newBalance: updated.pointsBalance,
    };
}
