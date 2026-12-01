import { describe, expect, it } from 'vitest';
import { initialInvoicesState, invoicesReducer } from '../reducers/invoicesReducer';
import type { InvoicesState } from '../reducers/invoicesReducer';
import { makeInvoice } from '../test/factories';

const a = makeInvoice({ id: 'a' });
const b = makeInvoice({ id: 'b' });

describe('invoicesReducer', () => {
  it('starts in the loading state with no invoices', () => {
    expect(initialInvoicesState).toEqual({ invoices: [], loading: true, error: '' });
  });

  it('stores the invoices and stops loading when a load succeeds', () => {
    const next = invoicesReducer(initialInvoicesState, {
      type: 'load_succeeded',
      invoices: [a, b],
    });
    expect(next).toEqual({ invoices: [a, b], loading: false, error: '' });
  });

  it('records the error and stops loading when a load fails', () => {
    const next = invoicesReducer(initialInvoicesState, {
      type: 'load_failed',
      error: 'Network error',
    });
    expect(next.loading).toBe(false);
    expect(next.error).toBe('Network error');
  });

  it('clears the error and shows loading again on retry', () => {
    const failed: InvoicesState = { invoices: [], loading: false, error: 'Network error' };
    const next = invoicesReducer(failed, { type: 'load_started' });
    expect(next.loading).toBe(true);
    expect(next.error).toBe('');
  });

  it('appends a new invoice', () => {
    const state: InvoicesState = { invoices: [a], loading: false, error: '' };
    const next = invoicesReducer(state, { type: 'invoice_added', invoice: b });
    expect(next.invoices).toEqual([a, b]);
  });

  it('replaces only the invoice that was updated', () => {
    const state: InvoicesState = { invoices: [a, b], loading: false, error: '' };
    const paid = { ...a, status: 'Paid' as const };
    const next = invoicesReducer(state, { type: 'invoice_updated', invoice: paid });
    expect(next.invoices).toEqual([paid, b]);
  });

  it('does not change the previous state', () => {
    const state: InvoicesState = { invoices: [a], loading: false, error: '' };
    invoicesReducer(state, { type: 'invoice_added', invoice: b });
    expect(state.invoices).toEqual([a]);
  });
});