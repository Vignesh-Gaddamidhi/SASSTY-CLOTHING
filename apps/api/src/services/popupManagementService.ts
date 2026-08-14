import { PrismaClient } from "@sassty/database";

const prisma = new PrismaClient();

export interface CreatePopupInput {
  tenantId: string;
  title: string;
  type: "ANNOUNCEMENT_BAR" | "EXIT_INTENT_MODAL" | "NEWSLETTER_MODAL" | "SLIDE_IN_BANNER";
  headline?: string;
  bodyText?: string;
  ctaText?: string;
  ctaUrl?: string;
  couponCode?: string;
  backgroundColor?: string;
  textColor?: string;
  delaySeconds?: number;
  triggerOnExit?: boolean;
  startsAt?: Date;
  endsAt?: Date;
}

export async function createPopupCampaign(input: CreatePopupInput) {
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

export async function listActivePopups(tenantId: string) {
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

export async function listAllTenantPopups(tenantId: string) {
  return await prisma.popupCampaign.findMany({
    where: { tenantId },
    orderBy: { createdAt: "desc" },
  });
}

export async function togglePopupStatus(tenantId: string, popupId: string) {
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

export async function deletePopupCampaign(tenantId: string, popupId: string) {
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
