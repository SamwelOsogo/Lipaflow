import { describe, expect, it } from 'vitest';
import { calculateTotals, formatKES, VAT_RATE } from './money';

describe('VAT_RATE', () => {
  it('is 16%', () => {
    expect(VAT_RATE).toBe(0.16);
  });
});

describe('calculateTotals', () => {
  it('adds 16% VAT to the subtotal', () => {
    const totals = calculateTotals([{ quantity: 2, price: 500 }]);
    expect(totals).toEqual({ subtotal: 1000, vat: 160, total: 1160 });
  });

  it('adds up several items', () => {
    const totals = calculateTotals([
      { quantity: 2, price: 500 },
      { quantity: 1, price: 250 },
    ]);
    expect(totals).toEqual({ subtotal: 1250, vat: 200, total: 1450 });
  });

  it('rounds money to two decimal places', () => {
    const totals = calculateTotals([{ quantity: 3, price: 19.99 }]);
    expect(totals).toEqual({ subtotal: 59.97, vat: 9.6, total: 69.57 });
  });

  it('accepts text values, as the form sends them while typing', () => {
    const totals = calculateTotals([{ quantity: '2', price: '500' }]);
    expect(totals).toEqual({ subtotal: 1000, vat: 160, total: 1160 });
  });

  it('treats invalid numbers as zero', () => {
    const totals = calculateTotals([
      { quantity: 'abc', price: '100' },
      { quantity: 2, price: 50 },
        { quantity: 2, price: 'xyz' },
    ]);
    expect(totals).toEqual({ subtotal: 100, vat: 16, total: 116 });
  });

  it('returns zeros when there are no items', () => {
    expect(calculateTotals([])).toEqual({ subtotal: 0, vat: 0, total: 0 });
  });
});

describe('formatKES', () => {
  it('formats with thousands separators and two decimals', () => {
    expect(formatKES(1160)).toContain('1,160.00');
  });
});