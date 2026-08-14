export interface PayrollCalculationInput {
  tenantId?: string;
  employeeProfileId: string;
  month: number;
  year: number;
  baseSalary: number;
  unpaidLeaveDays: number;
  overtimeHours: number;
  allowances: number;
}

export interface PayrollBreakdownResult {
  baseSalary: number;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  pfDeduction: number;
  taxDeduction: number;
}

export function calculateSalaryBreakdown(input: PayrollCalculationInput): PayrollBreakdownResult {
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

export async function executeEmployeePayroll(tenantId: string, input: PayrollCalculationInput) {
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

export async function getPayrollSummaryReport(tenantId: string, month: number, year: number) {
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
