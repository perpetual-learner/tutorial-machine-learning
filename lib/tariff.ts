// TNB tariff math for the MD savings calculator.
// Post-July-2025 structure, figures supplied by FaradayBESS (do not edit
// without a confirmed tariff source): combined maximum-demand charge for
// C&I medium-voltage customers.

export const TARIFF = {
  /** Caj Kapasiti — capacity charge, RM per kW of maximum demand */
  kapasitiRMPerKW: 30.19,
  /** Caj Rangkaian — network charge, RM per kW of maximum demand */
  rangkaianRMPerKW: 66.87,
} as const;

/** Combined MD charge: RM 97.06 / kW / month */
export const MD_RM_PER_KW =
  Math.round((TARIFF.kapasitiRMPerKW + TARIFF.rangkaianRMPerKW) * 100) / 100;

/**
 * Blended energy rate used ONLY to draw the energy portion of the bill
 * visualizer for context. It is a user-adjustable assumption, not a quoted
 * tariff — the savings figure never depends on it.
 */
export const DEFAULT_ENERGY_RM_PER_KWH = 0.4;

export const MD_REDUCTION_PRESETS = [0.1, 0.15, 0.2, 0.25] as const;

export interface BillInputs {
  /** metered maximum demand, kW */
  peakKW: number;
  /** monthly consumption, kWh */
  monthlyKWh: number;
  /** blended energy rate, RM/kWh (visualizer context only) */
  energyRate: number;
  /** MD reduction achieved by the BESS, 0–1 */
  mdReduction: number;
}

export interface BillBreakdown {
  kapasitiRM: number;
  rangkaianRM: number;
  mdChargeRM: number;
  energyRM: number;
  totalRM: number;
}

export function billFor(peakKW: number, monthlyKWh: number, energyRate: number): BillBreakdown {
  const kapasitiRM = peakKW * TARIFF.kapasitiRMPerKW;
  const rangkaianRM = peakKW * TARIFF.rangkaianRMPerKW;
  const mdChargeRM = kapasitiRM + rangkaianRM;
  const energyRM = monthlyKWh * energyRate;
  return { kapasitiRM, rangkaianRM, mdChargeRM, energyRM, totalRM: mdChargeRM + energyRM };
}

export function savings(inputs: BillInputs) {
  const before = billFor(inputs.peakKW, inputs.monthlyKWh, inputs.energyRate);
  const shavedKW = inputs.peakKW * inputs.mdReduction;
  const after = billFor(inputs.peakKW - shavedKW, inputs.monthlyKWh, inputs.energyRate);
  const monthlyRM = before.mdChargeRM - after.mdChargeRM; // = shavedKW * MD_RM_PER_KW
  return { before, after, shavedKW, monthlyRM, annualRM: monthlyRM * 12 };
}

export function formatRM(v: number, digits = 0): string {
  return `RM ${v.toLocaleString("en-MY", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function formatKW(v: number): string {
  return `${v.toLocaleString("en-MY", { maximumFractionDigits: 0 })} kW`;
}
