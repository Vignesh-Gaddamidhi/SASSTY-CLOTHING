"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPopupCampaign = createPopupCampaign;
exports.listActivePopups = listActivePopups;
exports.listAllTenantPopups = listAllTenantPopups;
exports.togglePopupStatus = togglePopupStatus;
exports.deletePopupCampaign = deletePopupCampaign;
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function createPopupCampaign(input) {
    return await prisma.popupCampaign.create({
        data: {
            tenantId: input.tenantId,
            title: input.title,
            type: input.type,
            headline: input.headline,
            bodyText: input.bodyText,
            ctaText: input.ctaText,
            ctaUrl: input.ctaUrl,
            couponCode: input.couponCode,
            backgroundColor: input.backgroundColor || "#4f46e5",
            textColor: input.textColor || "#ffffff",
            delaySeconds: input.delaySeconds || 0,
            triggerOnExit: input.triggerOnExit || false,
            startsAt: input.startsAt || new Date(),
            endsAt: input.endsAt,
            isActive: true,
        },
    });
}
async function listActivePopups(tenantId) {
    const now = new Date();
    return await prisma.popupCampaign.findMany({
        where: {
            tenantId,
            isActive: true,
            startsAt: { lte: now },
            OR: [{ endsAt: null }, { endsAt: { gte: now } }],
        },
        orderBy: { createdAt: "desc" },
    });
}
async function listAllTenantPopups(tenantId) {
    return await prisma.popupCampaign.findMany({
        where: { tenantId },
        orderBy: { createdAt: "desc" },
    });
}
async function togglePopupStatus(tenantId, popupId) {
    const popup = await prisma.popupCampaign.findFirst({
        where: { id: popupId, tenantId },
    });
    if (!popup) {
        throw new Error(`Popup campaign '${popupId}' not found.`);
    }
    return await prisma.popupCampaign.update({
        where: { id: popupId },
        data: { isActive: !popup.isActive },
    });
}
async function deletePopupCampaign(tenantId, popupId) {
    const popup = await prisma.popupCampaign.findFirst({
        where: { id: popupId, tenantId },
    });
    if (!popup) {
        throw new Error(`Popup campaign '${popupId}' not found.`);
    }
    await prisma.popupCampaign.delete({
        where: { id: popupId },
    });
    return { success: true, message: `Popup campaign '${popup.title}' deleted.` };
}
