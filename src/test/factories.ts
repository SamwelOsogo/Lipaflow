import type { Invoice } from '../types';

export function makeInvoice(overrides: Partial<Invoice> = {}): Invoice {
  return {
    id: 'inv-1',
    customerId: 'cus-1',
    dueDate: '2026-12-01',
    items: [{ description: 'Cement', quantity: 1, price: 100 }],
    subtotal: 100,
    vat: 16,
    total: 116,
    status: 'Pending',
    createdAt: '2026-11-01T08:00:00.000Z',
    ...overrides,
  };
}