import { describe, expect, it } from 'vitest';
import { canAttachProject, canDownload, canEdit, isActive, nicheChangeAllowed, refundEligible, type Pass, type Project } from '../src/shared/plans.js';

const day = 24 * 60 * 60 * 1000;
const paidAt = new Date('2026-01-01T12:00:00Z');
const at = (days: number) => new Date(paidAt.getTime() + days * day);
const pass = (plan: Pass['plan'], extra: Partial<Pass> = {}): Pass => ({ id: 'p1', userId: 'u1', plan, paidAt, ...extra });
const project = (extra: Partial<Project> = {}): Project => ({ id: 'x1', ownerId: 'u1', niche: 'barbearia', passId: 'p1', downloads: 0, ...extra });

describe('passes', () => {
  it('semanal vale 7 dias e mensal 30', () => {
    expect(isActive(pass('semanal'), at(6.9))).toBe(true);
    expect(isActive(pass('semanal'), at(7))).toBe(false);
    expect(isActive(pass('mensal'), at(29.9))).toBe(true);
    expect(isActive(pass('mensal'), at(30))).toBe(false);
  });

  it('semanal aceita 1 projeto e mensal 5', () => {
    expect(canAttachProject(pass('semanal'), 0, at(1))).toBe(true);
    expect(canAttachProject(pass('semanal'), 1, at(1))).toBe(false);
    expect(canAttachProject(pass('mensal'), 4, at(1))).toBe(true);
    expect(canAttachProject(pass('mensal'), 5, at(1))).toBe(false);
  });

  it('não vincula projeto a passe vencido', () => {
    expect(canAttachProject(pass('mensal'), 0, at(31))).toBe(false);
  });

  it('edita só com passe ativo, baixa mesmo depois de vencer', () => {
    expect(canEdit('u1', project(), pass('semanal'), at(3))).toBe(true);
    expect(canEdit('u1', project(), pass('semanal'), at(8))).toBe(false);
    expect(canDownload('u1', project(), pass('semanal'))).toBe(true);
  });

  it('ninguém baixa ou edita projeto de outra pessoa', () => {
    expect(canDownload('u2', project(), pass('mensal'))).toBe(false);
    expect(canDownload('u1', project({ ownerId: 'u2' }), pass('mensal'))).toBe(false);
    expect(canDownload('u1', project({ passId: 'outro' }), pass('mensal'))).toBe(false);
    expect(canEdit('u2', project(), pass('mensal'), at(1))).toBe(false);
  });

  it('passe reembolsado não baixa nem edita', () => {
    const refunded = pass('mensal', { refundedAt: at(2) });
    expect(canDownload('u1', project(), refunded)).toBe(false);
    expect(canEdit('u1', project(), refunded, at(3))).toBe(false);
  });

  it('nicho fica travado no projeto', () => {
    expect(nicheChangeAllowed(project(), 'barbearia')).toBe(true);
    expect(nicheChangeAllowed(project(), 'academia')).toBe(false);
  });

  it('reembolso só em até 7 dias e sem downloads', () => {
    expect(refundEligible(pass('mensal'), [project()], at(6))).toBe(true);
    expect(refundEligible(pass('mensal'), [project()], at(8))).toBe(false);
    expect(refundEligible(pass('mensal'), [project({ downloads: 1 })], at(1))).toBe(false);
    expect(refundEligible(pass('mensal', { refundedAt: at(1) }), [project()], at(2))).toBe(false);
  });
});
