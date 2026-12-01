import { describe, expect, it } from 'vitest';
import { validateEmail, validateName, validatePhone } from './validators';

describe('validateName', () => {
  it('requires a name', () => {
    expect(validateName('')).toBe('Name is required');
    expect(validateName('   ')).toBe('Name is required');
  });

  it('requires at least two characters', () => {
    expect(validateName('A')).toBe('Name must be at least 2 characters');
  });

  it.each(['Al', 'Wanjiku Kamau', '  Otieno  '])('accepts "%s"', (name) => {
    expect(validateName(name)).toBe('');
  });
});

describe('validatePhone', () => {
  it('requires a phone number', () => {
    expect(validatePhone('')).toBe('Phone number is required');
  });

  it.each(['0712345678', '0112345678', '+254712345678', '254712345678', '0712 345 678'])(
    'accepts %s',
    (phone) => {
      expect(validatePhone(phone)).toBe('');
    }
  );

  it.each(['071234567', '07123456789', '0612345678', '+25571234567', 'abcdefghij'])(
    'rejects %s',
    (phone) => {
      expect(validatePhone(phone)).not.toBe('');
    }
  );
});

describe('validateEmail', () => {
  it('treats an empty email as valid, because it is optional', () => {
    expect(validateEmail('')).toBe('');
    expect(validateEmail('   ')).toBe('');
  });

  it.each(['a@b.co', 'wanjiku@example.com'])('accepts %s', (email) => {
    expect(validateEmail(email)).toBe('');
  });

  it.each(['abc', 'a@b', '@b.co', 'a b@c.co'])('rejects %s', (email) => {
    expect(validateEmail(email)).not.toBe('');
  });
});