import { describe, expect, it } from 'vitest';
import { summarizeOwed } from './owed';
import { makeInvoice } from '../test/factories';

const today = '2026-11-27';

describe('summarizeOwed', () => {
  it('splits pending and overdue invoices', () => {
    const invoices = [
      makeInvoice({ id: 'a', total: 1000, dueDate: '2026-12-10' }),
      makeInvoice({ id: 'b', total: 500, dueDate: '2026-11-01' }),
    ];
    expect(summarizeOwed(invoices, today)).toEqual({ waiting: 1000, overdue: 500 });
  });


  
  it('ignores paid and cancelled invoices', () => {
    const invoices = [
      makeInvoice({ id: 'a', total: 1000, status: 'Paid' }),
      makeInvoice({ id: 'b', total: 500, status: 'Cancelled', dueDate: '2026-01-01' }),
    ];
    expect(summarizeOwed(invoices, today)).toEqual({ waiting: 0, overdue: 0 });
  });

  it('adds money without floating-point drift', () => {
    const invoices = [
      makeInvoice({ id: 'a', total: 0.1 }),
      makeInvoice({ id: 'b', total: 0.2 }),
    ];
    expect(summarizeOwed(invoices, today).waiting).toBe(0.3);
  });

  it('returns zeros for no invoices', () => {
    expect(summarizeOwed([], today)).toEqual({ waiting: 0, overdue: 0 });
  });
});