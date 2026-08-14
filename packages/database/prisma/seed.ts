import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting SASSTY Enterprise Database Seeding...");

  // 1. Seed/Upsert Main Tenant by ID
  const tenant = await prisma.tenant.upsert({
    where: { id: "11111111-1111-1111-1111-111111111111" },
    update: {
      name: "SASSTY Clothing Enterprise",
      slug: "sassty-clothing",
      domain: "sassty.com",
      isActive: true,
    },
    create: {
      id: "11111111-1111-1111-1111-111111111111",
      name: "SASSTY Clothing Enterprise",
      slug: "sassty-clothing",
      domain: "sassty.com",
      isActive: true,
    },
  });

  console.log(`✅ Tenant Configured: ${tenant.name} (${tenant.id})`);

  // 2. Seed/Upsert User by ID
  const adminUser = await prisma.user.upsert({
    where: { id: "22222222-2222-2222-2222-222222222222" },
    update: {
      email: "vignesh@sassty.com",
      fullName: "Vignesh Gaddamidhi",
      role: Role.SUPER_ADMIN,
      isEmailVerified: true,
    },
    create: {
      id: "22222222-2222-2222-2222-222222222222",
      tenantId: tenant.id,
      email: "vignesh@sassty.com",
      fullName: "Vignesh Gaddamidhi",
      role: Role.SUPER_ADMIN,
      isEmailVerified: true,
    },
  });

  console.log(`✅ User Configured: ${adminUser.email} (${adminUser.id})`);

  // 3. Seed/Upsert Customer Profile, Wallet & Rewards
  const profile = await prisma.customerProfile.upsert({
    where: { userId: adminUser.id },
    update: {
      phone: "+919876543210",
      tier: "PLATINUM",
    },
    create: {
      tenantId: tenant.id,
      userId: adminUser.id,
      phone: "+919876543210",
      tier: "PLATINUM",
    },
  });

  await prisma.wallet.upsert({
    where: { customerProfileId: profile.id },
    update: {},
    create: {
      customerProfileId: profile.id,
      balance: 1000.0,
      currency: "INR",
    },
  });

  await prisma.rewardPoints.upsert({
    where: { customerProfileId: profile.id },
    update: {},
    create: {
      customerProfileId: profile.id,
      pointsBalance: 500,
      lifetimeEarned: 500,
    },
  });

  console.log("✅ Customer Profile, Wallet & Rewards Configured.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("🎉 Seeding Completed Successfully.");
  })
  .catch(async (e) => {
    console.error("❌ Seeding Failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
