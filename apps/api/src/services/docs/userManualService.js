"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserManualsReport = getUserManualsReport;
const manualCategories = [
    {
        id: "cat-catalog",
        categoryName: "Catalog & Inventory Management",
        description: "Guides for adding new products, managing size/color variant matrices, and running warehouse stock counts.",
        iconName: "Package",
        articlesCount: 3,
        guides: [
            {
                title: "Creating a New Luxury Product & Variant Matrix",
                targetRole: "Merchandiser / Catalog Specialist",
                summary: "Step-by-step process for publishing luxury garments with custom attributes (Fabric, Zari type, Care instructions).",
                steps: [
                    "Navigate to Admin Portal > Products > Add Product.",
                    "Fill in product title, base price in INR, and select appropriate luxury categories (e.g., Kanjeevaram, Silk Sarees).",
                    "Add size and color variants (S, M, L, XL) with individual SKU numbers and stock quantities.",
                    "Upload high-resolution product photography and click 'Publish to Storefront'.",
                ],
            },
            {
                title: "Warehouse Stock Adjustments & Low-Stock Alerts",
                targetRole: "Warehouse Manager",
                summary: "How to update stock levels after manual inventory audits and configure automated restock alerts.",
                steps: [
                    "Go to Inventory > Stock Adjustments.",
                    "Search for the SKU or scan the physical item barcode.",
                    "Enter the adjusted count and select the reason code (e.g., Audit Discrepancy, Damaged Return).",
                    "Set the reorder threshold to receive automatic email warnings when inventory falls below 5 units.",
                ],
            },
        ],
    },
    {
        id: "cat-orders",
        categoryName: "Order Processing & Fulfillment",
        description: "Standard operating procedures for order dispatch, pick-list printing, courier manifests, and returns.",
        iconName: "Truck",
        articlesCount: 2,
        guides: [
            {
                title: "Fulfilling Orders & Generating Courier Shipping Labels",
                targetRole: "Fulfillment Clerk",
                summary: "Daily workflow for picking items from warehouse racks, packing, and dispatching via integrated logistics.",
                steps: [
                    "Open Admin Portal > Orders > Fulfillment Queue.",
                    "Filter by 'Ready to Ship' and print the batch Pick List.",
                    "Pack the items securely in SASSTY luxury branded boxes.",
                    "Click 'Generate Shipping Label & AWB' to generate courier waybills and print shipping labels.",
                ],
            },
            {
                title: "Processing Customer Return Requests & Store Credit Refunds",
                targetRole: "Customer Support Agent",
                summary: "Handling quality check inspections upon return arrival and issuing instant store credit or original payment refunds.",
                steps: [
                    "Navigate to Orders > Returns & Exchanges.",
                    "Locate the Return ID and inspect QC status from the warehouse team.",
                    "If approved, select 'Issue Refund to Original Payment' or 'Generate Store Credit Gift Card'.",
                    "Click 'Confirm Refund' to update the customer account and automatically restock returned inventory.",
                ],
            },
        ],
    },
    {
        id: "cat-hr",
        categoryName: "HR & Staff Operations",
        description: "Employee onboarding, shift scheduling, time tracking, and staff role permission assignments.",
        iconName: "Users",
        articlesCount: 2,
        guides: [
            {
                title: "Staff Shift Scheduling & Roster Management",
                targetRole: "Store Manager / HR Lead",
                summary: "Managing weekly shift assignments for store personnel and monitoring daily check-ins.",
                steps: [
                    "Navigate to HR & Workforce > Shift Roster.",
                    "Select the target week and store location.",
                    "Assign staff members to morning or evening shifts.",
                    "Click 'Publish Roster' to send automated schedule notifications to employee mobile apps.",
                ],
            },
        ],
    },
    {
        id: "cat-marketing",
        categoryName: "Marketing & Promotional Campaigns",
        description: "Configuring discount coupon codes, flash sales, and abandoned cart recovery sequences.",
        iconName: "Megaphone",
        articlesCount: 2,
        guides: [
            {
                title: "Setting Up Promotional Coupon Codes & Minimum Cart Rules",
                targetRole: "Marketing Specialist",
                summary: "Creating promotional codes with percentage or fixed INR discounts and usage limits.",
                steps: [
                    "Go to Marketing > Coupon Manager.",
                    "Click 'Create Coupon' and specify the code (e.g., FESTIVE2026).",
                    "Define discount rules: 15% off with a minimum cart value of ₹10,000.",
                    "Set start/end dates and click 'Activate Campaign'.",
                ],
            },
        ],
    },
];
/**
 * Returns complete employee user guides and operational manuals.
 */
async function getUserManualsReport() {
    const totalGuides = manualCategories.reduce((acc, cat) => acc + cat.guides.length, 0);
    return {
        totalCategories: manualCategories.length,
        totalGuides,
        categories: manualCategories,
        updatedAt: new Date().toISOString(),
    };
}
