"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("@sassty/database");
const prisma = new database_1.PrismaClient();
async function main() {
    console.log("🌱 Starting SASSTY Enterprise Database Seeding...");
    const tenant = await prisma.tenant.upsert({
        where: { slug: "sassty-clothing" },
        update: {},
        create: {
            id: "11111111-1111-1111-1111-111111111111",
            name: "SASSTY Clothing Enterprise",
            slug: "sassty-clothing",
            domain: "sassty.com",
            isActive: true,
        },
    });
    console.log(`✅ Tenant Created: ${tenant.name}`);
    const adminUser = await prisma.user.upsert({
        where: { email: "vignesh@sassty.com" },
        update: {},
        create: {
            id: "22222222-2222-2222-2222-222222222222",
            tenantId: tenant.id,
            email: "vignesh@sassty.com",
            fullName: "Vignesh Gaddamidhi",
            role: database_1.Role.SUPER_ADMIN,
            isEmailVerified: true,
        },
    });
    console.log(`✅ Admin User Created: ${adminUser.email}`);
    const discountRule = await prisma.discountRule.create({
        data: {
            tenantId: tenant.id,
            name: "Festive Season 20% Discount",
            discountType: database_1.DiscountType.PERCENTAGE,
            value: 20,
            minOrderValue: 2000,
            maxDiscountAmount: 1000,
            usageLimitGlobal: 500,
            usageLimitPerUser: 1,
            isActive: true,
        },
    });
    await prisma.coupon.upsert({
        where: { code: "FESTIVE20" },
        update: {},
        create: {
            tenantId: tenant.id,
            discountRuleId: discountRule.id,
            code: "FESTIVE20",
            isActive: true,
        },
    });
    console.log("✅ Seeded Promotional Coupons: FESTIVE20");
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
