import { describe, expect, it} from 'vitest';
import { getErrorMessage } from './errors';
describe('getErrorMessage',() => {
    it('returns err.message when given an error instance',() => {
        expect(getErrorMessage(new Error('Network failed'))).toBe('Network failed');
    });
    it('returns fallback message when given a non-Error value',() => {
        expect(getErrorMessage('something broke')).toBe('Something went wrong. Please try again.');
    expect(getErrorMessage(null)).toBe('Something went wrong. Please try again.');
    });
    });
