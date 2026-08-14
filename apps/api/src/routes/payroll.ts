import { Router, Request, Response } from "express";
import { z } from "zod";
import {
  calculateSalaryBreakdown,
  executeEmployeePayroll,
  getPayrollSummaryReport,
  PayrollCalculationInput,
} from "../services/payrollEngine";

const router = Router();

const calculatePayrollSchema = z.object({
  tenantId: z.string().optional(),
  employeeProfileId: z.string().default("emp-default-id"),
  month: z
    .number()
    .min(1)
    .max(12)
    .default(new Date().getMonth() + 1),
  year: z.number().default(new Date().getFullYear()),
  baseSalary: z.number().positive(),
  unpaidLeaveDays: z.number().min(0).default(0),
  overtimeHours: z.number().min(0).default(0),
  allowances: z.number().min(0).default(0),
});

// Calculate Salary Breakdown Preview
router.post("/calculate", (req: Request, res: Response): void => {
  try {
    const parseResult = calculatePayrollSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({ success: false, error: parseResult.error.format() });
      return;
    }

    const inputData: PayrollCalculationInput = {
      tenantId: parseResult.data.tenantId,
      employeeProfileId: parseResult.data.employeeProfileId || "emp-default-id",
      month: parseResult.data.month ?? new Date().getMonth() + 1,
      year: parseResult.data.year ?? new Date().getFullYear(),
      baseSalary: parseResult.data.baseSalary,
      unpaidLeaveDays: parseResult.data.unpaidLeaveDays ?? 0,
      overtimeHours: parseResult.data.overtimeHours ?? 0,
      allowances: parseResult.data.allowances ?? 0,
    };

    const calculation = calculateSalaryBreakdown(inputData);
    res.status(200).json({ success: true, data: calculation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Execute Employee Payroll Record
router.post("/execute", async (req: Request, res: Response): Promise<void> => {
  try {
    const parseResult = calculatePayrollSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({ success: false, error: parseResult.error.format() });
      return;
    }

    const tenantId = req.body.tenantId || "11111111-1111-1111-1111-111111111111";

    const inputData: PayrollCalculationInput = {
      tenantId: parseResult.data.tenantId,
      employeeProfileId: parseResult.data.employeeProfileId || "emp-default-id",
      month: parseResult.data.month ?? new Date().getMonth() + 1,
      year: parseResult.data.year ?? new Date().getFullYear(),
      baseSalary: parseResult.data.baseSalary,
      unpaidLeaveDays: parseResult.data.unpaidLeaveDays ?? 0,
      overtimeHours: parseResult.data.overtimeHours ?? 0,
      allowances: parseResult.data.allowances ?? 0,
    };

    const record = await executeEmployeePayroll(tenantId, inputData);
    res.status(200).json({ success: true, data: record });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Payroll Summary Report
router.get("/summary", async (req: Request, res: Response): Promise<void> => {
  try {
    const tenantId = (req.query.tenantId as string) || "11111111-1111-1111-1111-111111111111";
    const month = req.query.month ? Number(req.query.month) : new Date().getMonth() + 1;
    const year = req.query.year ? Number(req.query.year) : new Date().getFullYear();

    const report = await getPayrollSummaryReport(tenantId, month, year);
    res.status(200).json({ success: true, data: report });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
