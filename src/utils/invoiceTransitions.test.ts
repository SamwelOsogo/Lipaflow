import { describe, expect, it } from 'vitest';
import { canTransition } from './invoiceTransitions';
import type { InvoiceStatus } from '../types';

describe('canTransition', () => {
  it.each<[InvoiceStatus, InvoiceStatus, boolean]>([
    ['Pending', 'Paid', true],
    ['Pending', 'Cancelled', true],
    ['Pending', 'Pending', false],
    ['Paid', 'Pending', false],
    ['Paid', 'Cancelled', false],
    ['Paid', 'Paid', false],
    ['Cancelled', 'Pending', false],
    ['Cancelled', 'Paid', false],
    ['Cancelled', 'Cancelled', false],
  ])('%s to %s is allowed: %s', (from, to, expected) => {
    expect(canTransition(from, to)).toBe(expected);
  });
});