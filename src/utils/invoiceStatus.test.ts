import { describe, expect, it } from 'vitest';
import { getDisplayStatus } from './invoiceStatus';
import { makeInvoice } from '../test/factories';

const today = '2026-11-27';

describe('getDisplayStatus', () => {
  it('shows a pending invoice before its due date as Pending', () => {
    expect(getDisplayStatus(makeInvoice({ dueDate: '2026-12-01' }), today)).toBe('Pending');
  });

  it('shows a pending invoice due today as Pending', () => {
    expect(getDisplayStatus(makeInvoice({ dueDate: today }), today)).toBe('Pending');
  });

  it('shows a pending invoice past its due date as Overdue', () => {
    expect(getDisplayStatus(makeInvoice({ dueDate: '2026-11-26' }), today)).toBe('Overdue');
  });

  it('never shows a paid invoice as Overdue', () => {
    const invoice = makeInvoice({ status: 'Paid', dueDate: '2026-01-01' });
    expect(getDisplayStatus(invoice, today)).toBe('Paid');
  });

  it('never shows a cancelled invoice as Overdue', () => {
    const invoice = makeInvoice({ status: 'Cancelled', dueDate: '2026-01-01' });
    expect(getDisplayStatus(invoice, today)).toBe('Cancelled');
  });

  it('shows a pending invoice with no due date as Pending', () => {
    expect(getDisplayStatus(makeInvoice({ dueDate: '' }), today)).toBe('Pending');
  });
});
