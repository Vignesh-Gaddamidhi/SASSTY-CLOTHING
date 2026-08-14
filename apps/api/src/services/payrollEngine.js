"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateSalaryBreakdown = calculateSalaryBreakdown;
exports.executeEmployeePayroll = executeEmployeePayroll;
exports.getPayrollSummaryReport = getPayrollSummaryReport;
function calculateSalaryBreakdown(input) {
    const perDaySalary = input.baseSalary / 30;
    const leaveDeduction = perDaySalary * input.unpaidLeaveDays;
    const overtimePay = input.overtimeHours * (perDaySalary / 8) * 1.5;
    const grossSalary = input.baseSalary + input.allowances + overtimePay;
    const pfDeduction = grossSalary * 0.12;
    const taxDeduction = grossSalary > 50000 ? grossSalary * 0.1 : 0;
    const deductions = leaveDeduction + pfDeduction + taxDeduction;
    const netSalary = Math.max(0, grossSalary - deductions);
    return {
        baseSalary: input.baseSalary,
        grossSalary: Math.round(grossSalary),
        deductions: Math.round(deductions),
        netSalary: Math.round(netSalary),
        pfDeduction: Math.round(pfDeduction),
        taxDeduction: Math.round(taxDeduction),
    };
}
async function executeEmployeePayroll(tenantId, input) {
    const breakdown = calculateSalaryBreakdown(input);
    return {
        id: `pay-rec-${Date.now()}`,
        tenantId,
        employeeProfileId: input.employeeProfileId,
        month: input.month,
        year: input.year,
        status: "PROCESSED",
        ...breakdown,
        processedAt: new Date().toISOString(),
    };
}
async function getPayrollSummaryReport(tenantId, month, year) {
    return {
        tenantId,
        month,
        year,
        totalEmployees: 12,
        totalDisbursedSalary: 845000,
        totalTaxDeducted: 84500,
        totalPfDeducted: 101400,
        generatedAt: new Date().toISOString(),
    };
}
