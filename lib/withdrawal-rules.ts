import {
  HeartPulse,
  Gem,
  GraduationCap,
  Home,
  Landmark,
  Hammer,
  Briefcase,
  Banknote,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";

// EPFO 2026 withdrawal rules (13 provisions merged into 3 categories — see CONTEXT.md).

export type WithdrawalReason =
  | "medical"
  | "marriage"
  | "education"
  | "house"
  | "homeLoan"
  | "renovation"
  | "unemployed"
  | "fullWithdrawal"
  | "special";

export const REASON_META: { id: WithdrawalReason; icon: LucideIcon }[] = [
  { id: "medical", icon: HeartPulse },
  { id: "marriage", icon: Gem },
  { id: "education", icon: GraduationCap },
  { id: "house", icon: Home },
  { id: "homeLoan", icon: Landmark },
  { id: "renovation", icon: Hammer },
  { id: "unemployed", icon: Briefcase },
  { id: "fullWithdrawal", icon: Banknote },
  { id: "special", icon: HelpCircle },
];

export interface WithdrawalInput {
  reason: WithdrawalReason;
  serviceYears: number;
  monthlySalary: number;
  employeeShare: number;
  totalBalance: number;
  isEmployed: boolean;
  /** Only needed when isEmployed is false. */
  monthsSinceLeaving?: number;
  age: number;
}

export interface WithdrawalResult {
  eligible: boolean;
  maxAmount: number;
  balanceAfterWithdrawal: number;
  minBalanceRequired: number;
  tdsApplies: boolean;
  /** Reason the request is/isn't eligible, in plain terms — for building the explanation. */
  requirement: string;
  frequencyNote?: string;
}

const MIN_BALANCE_RATIO = 0.25;

// Reasons that must leave 25% of totalBalance behind — full settlements (unemployed, retirement) don't,
// and homeLoan has its own explicit 90% ceiling that already exceeds the 75% floor this rule would impose.
const PARTIAL_REASONS = new Set<WithdrawalReason>([
  "medical",
  "marriage",
  "education",
  "house",
  "renovation",
  "special",
]);

const MIN_SERVICE_MONTHS: Partial<Record<WithdrawalReason, number>> = {
  marriage: 12,
  education: 12,
  house: 12,
  homeLoan: 36,
  renovation: 60,
};

const FREQUENCY_NOTE: Partial<Record<WithdrawalReason, string>> = {
  marriage: "Up to 5 times in your career",
  education: "Up to 10 times in your career",
  house: "Up to 5 times in your career",
  special: "Up to 2 times per year",
};

function rawMaxAmount(input: WithdrawalInput): number {
  const { reason, monthlySalary, employeeShare, totalBalance, monthsSinceLeaving } = input;
  switch (reason) {
    case "medical":
      return Math.min(employeeShare, 6 * monthlySalary);
    case "marriage":
    case "education":
      return 0.5 * employeeShare;
    case "house":
      return Math.min(24 * monthlySalary, totalBalance * 0.75);
    case "homeLoan":
      return 0.9 * totalBalance;
    case "renovation":
      return 12 * monthlySalary;
    case "special":
      return employeeShare;
    case "unemployed":
      return (monthsSinceLeaving ?? 0) >= 12 ? totalBalance : totalBalance * 0.75;
    case "fullWithdrawal":
      return totalBalance;
  }
}

function checkServiceEligibility(input: WithdrawalInput): { eligible: boolean; requirement: string } {
  const { reason, serviceYears, isEmployed, monthsSinceLeaving, age } = input;

  if (reason === "unemployed") {
    const months = monthsSinceLeaving ?? 0;
    return isEmployed || months < 1
      ? { eligible: false, requirement: "You must be unemployed for at least 1 month." }
      : { eligible: true, requirement: "" };
  }

  if (reason === "fullWithdrawal") {
    return age >= 58
      ? { eligible: true, requirement: "" }
      : { eligible: false, requirement: `You must be 58 or older. You're ${age}.` };
  }

  const minMonths = MIN_SERVICE_MONTHS[reason];
  if (!minMonths) return { eligible: true, requirement: "" };

  const serviceMonths = serviceYears * 12;
  return serviceMonths >= minMonths
    ? { eligible: true, requirement: "" }
    : {
        eligible: false,
        requirement: `You need at least ${minMonths / 12} year${minMonths / 12 === 1 ? "" : "s"} of service. You currently have ${serviceYears} years.`,
      };
}

export function checkEligibility(input: WithdrawalInput): WithdrawalResult {
  const { eligible, requirement } = checkServiceEligibility(input);
  const minBalanceRequired = PARTIAL_REASONS.has(input.reason) ? input.totalBalance * MIN_BALANCE_RATIO : 0;

  if (!eligible) {
    return {
      eligible: false,
      maxAmount: 0,
      balanceAfterWithdrawal: input.totalBalance,
      minBalanceRequired,
      tdsApplies: false,
      requirement,
      frequencyNote: FREQUENCY_NOTE[input.reason],
    };
  }

  const cap = PARTIAL_REASONS.has(input.reason) ? input.totalBalance - minBalanceRequired : input.totalBalance;
  const maxAmount = Math.max(0, Math.floor(Math.min(rawMaxAmount(input), cap)));
  const balanceAfterWithdrawal = input.totalBalance - maxAmount;
  const tdsApplies = input.serviceYears < 5 && maxAmount > 50000;

  return {
    eligible: true,
    maxAmount,
    balanceAfterWithdrawal,
    minBalanceRequired,
    tdsApplies,
    requirement,
    frequencyNote: FREQUENCY_NOTE[input.reason],
  };
}

// ponytail: no test runner in this project — cheap dev-time self-check instead of a full suite.
function selfCheck() {
  const base: WithdrawalInput = {
    reason: "medical",
    serviceYears: 3.2,
    monthlySalary: 45000,
    employeeShare: 162290,
    totalBalance: 324580,
    isEmployed: true,
    age: 32,
  };

  const medical = checkEligibility(base);
  console.assert(medical.eligible && medical.maxAmount === 162290, "medical: expected min(employeeShare, 6*salary)");

  const renovation = checkEligibility({ ...base, reason: "renovation" });
  console.assert(!renovation.eligible, "renovation: 3.2yrs < 60 months should be ineligible");

  const homeLoan = checkEligibility({ ...base, reason: "homeLoan" });
  console.assert(homeLoan.eligible && homeLoan.maxAmount === Math.floor(324580 * 0.9), "homeLoan: expected 90% of balance");

  const unemployed12 = checkEligibility({ ...base, reason: "unemployed", isEmployed: false, monthsSinceLeaving: 12 });
  console.assert(unemployed12.eligible && unemployed12.maxAmount === 324580, "unemployed 12mo: expected 100%");

  const unemployed3 = checkEligibility({ ...base, reason: "unemployed", isEmployed: false, monthsSinceLeaving: 3 });
  console.assert(unemployed3.eligible && unemployed3.maxAmount === Math.floor(324580 * 0.75), "unemployed 3mo: expected 75%");

  const retirement = checkEligibility({ ...base, reason: "fullWithdrawal", age: 32 });
  console.assert(!retirement.eligible, "fullWithdrawal: age 32 should be ineligible");

  const house = checkEligibility({ ...base, reason: "house" });
  console.assert(house.maxAmount <= base.totalBalance * 0.75, "house: must respect 25% retention cap");
}

if (process.env.NODE_ENV !== "production") selfCheck();
