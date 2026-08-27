import type { Budget, Phase, Project } from "./types";

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

export const moneyK = (n: number) => {
  if (Math.abs(n) >= 1000) return `$${Math.round(n / 1000)}k`;
  return money(n);
};

export const prettyDate = (iso: string) => {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export function ownerLabel(project: Project, id: string) {
  if (id === "both") return "Both of you";
  const found = project.owners.find((o) => o.id === id);
  return found?.name ?? id;
}

export function statusLabel(status: string) {
  return status.replace(/-/g, " ");
}

export function budgetTotals(budget: Budget) {
  const estimate = budget.lines.reduce((s, l) => s + l.estimate, 0);
  const committed = budget.lines.reduce((s, l) => s + l.committed, 0);
  const spent = budget.lines.reduce((s, l) => s + l.spent, 0);
  const remaining = estimate - spent;
  const contingency =
    budget.lines.find((l) => l.id === budget.contingencyLineId)?.estimate ?? 0;
  return { estimate, committed, spent, remaining, contingency };
}

export function phaseProgress(phase: Phase) {
  if (phase.tasks.length === 0) return 0;
  const done = phase.tasks.filter((t) => t.status === "complete").length;
  return done / phase.tasks.length;
}

export function daysOnJob(startedOn: string) {
  const [y, m, d] = startedOn.split("-").map(Number);
  const start = new Date(y, m - 1, d).getTime();
  return Math.max(1, Math.round((Date.now() - start) / 86400000) + 1);
}
