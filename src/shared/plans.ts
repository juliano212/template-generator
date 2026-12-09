// Regras de negócio dos passes. A interface usa só para mostrar preços;
// quem decide de verdade é o servidor, que chama estas funções.

export type PlanId = 'semanal' | 'mensal';

export interface Plan {
  id: PlanId;
  label: string;
  priceCents: number;
  days: number;
  maxProjects: number;
}

export const PLANS: Record<PlanId, Plan> = {
  semanal: { id: 'semanal', label: 'Passe semanal', priceCents: 5000, days: 7, maxProjects: 1 },
  mensal: { id: 'mensal', label: 'Passe mensal', priceCents: 12000, days: 30, maxProjects: 5 },
};

/** Prazo para pedir reembolso integral, desde que nenhum .zip tenha sido baixado. */
export const REFUND_DAYS = 7;

const DAY = 24 * 60 * 60 * 1000;

export interface Pass {
  id: string;
  userId: string;
  plan: PlanId;
  paidAt: Date;
  refundedAt?: Date | null;
}

export interface Project {
  id: string;
  ownerId: string;
  niche: string;
  passId: string | null;
  downloads: number;
}

export function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function expiresAt(pass: Pass): Date {
  return new Date(pass.paidAt.getTime() + PLANS[pass.plan].days * DAY);
}

/** Passe pago, não reembolsado e dentro do prazo. */
export function isActive(pass: Pass, now: Date): boolean {
  return !pass.refundedAt && now >= pass.paidAt && now < expiresAt(pass);
}

function owns(userId: string, project: Project, pass: Pass): boolean {
  return project.ownerId === userId && pass.userId === userId && project.passId === pass.id;
}

/** Editar: só com o passe ativo que cobre o projeto. */
export function canEdit(userId: string, project: Project, pass: Pass, now: Date): boolean {
  return owns(userId, project, pass) && isActive(pass, now);
}

/** Baixar: qualquer projeto coberto por um passe pago e não reembolsado, mesmo depois de vencido. */
export function canDownload(userId: string, project: Project, pass: Pass): boolean {
  return owns(userId, project, pass) && !pass.refundedAt;
}

/** Vincular mais um projeto ao passe: só ativo e dentro do limite do plano. */
export function canAttachProject(pass: Pass, attachedCount: number, now: Date): boolean {
  return isActive(pass, now) && attachedCount < PLANS[pass.plan].maxProjects;
}

/** O nicho fica travado: trocar de nicho é outro projeto. */
export function nicheChangeAllowed(project: Project, nextNiche: string): boolean {
  return project.niche === nextNiche;
}

/** Reembolso integral: até 7 dias depois do pagamento e sem nenhum download nos projetos do passe. */
export function refundEligible(pass: Pass, projectsOfPass: Project[], now: Date): boolean {
  if (pass.refundedAt) return false;
  const withinWindow = now.getTime() - pass.paidAt.getTime() <= REFUND_DAYS * DAY;
  return withinWindow && projectsOfPass.every((p) => p.downloads === 0);
}
