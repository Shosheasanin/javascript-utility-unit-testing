import { describe, it, expect } from 'vitest';
import { hasMinimumLength } from '../src/validation/passwordValidationUtils.js';

// Tests for minimum password length during customer registration.
describe('hasMinimumLength', () => {
    it('should accept a password longer than the minimum length', () => {
        expect(hasMinimumLength('Password123', 8)).toBe(true);
    });

    it('should accept a password equal to the minimum length', () => {
        expect(hasMinimumLength('Pass1234', 8)).toBe(true);
    });

    it('should reject a password one character below the minimum', () => {
        expect(hasMinimumLength('Pass123', 8)).toBe(false);
    });

    it('should accept a password one character above the minimum', () => {
        expect(hasMinimumLength('Pass12345', 8)).toBe(true);
    });

    it('should reject a very short password', () => {
        expect(hasMinimumLength('abc', 8)).toBe(false);
    });

    it('should reject an empty password when minimum length is eight', () => {
        expect(hasMinimumLength('', 8)).toBe(false);
    });

    it('should support a different minimum length', () => {
        expect(hasMinimumLength('Password1234', 12)).toBe(true);
    });

    it('should accept a password containing only numbers based on length', () => {
        expect(hasMinimumLength('12345678', 8)).toBe(true);
    });

    it('should accept a password containing special characters', () => {
        expect(hasMinimumLength('Pass@123', 8)).toBe(true);
    });

    it('should accept a single character when minimum length is one', () => {
        expect(hasMinimumLength('a', 1)).toBe(true);
    });

    it('should accept an empty string when minimum length is zero', () => {
        expect(hasMinimumLength('', 0)).toBe(true);
    });
});
