import { describe, it, expect } from 'vitest';
import { isEmail } from '../src/validation/emailValidationUtils.js';

// Tests for email validation during customer registration.
describe('isEmail', () => {
    it('should accept a valid email address', () => {
        expect(isEmail('customer@example.com')).toBe(true);
    });

    it('should accept an email with a subdomain', () => {
        expect(isEmail('customer@mail.example.com')).toBe(true);
    });

    it('should accept an email containing numbers', () => {
        expect(isEmail('customer123@example.com')).toBe(true);
    });

    it('should accept an email with uppercase letters', () => {
        expect(isEmail('Customer@Example.com')).toBe(true);
    });

    it('should reject an email without an at symbol', () => {
        expect(isEmail('customerexample.com')).toBe(false);
    });

    it('should reject an email without a username', () => {
        expect(isEmail('@example.com')).toBe(false);
    });

    it('should reject an email without a domain', () => {
        expect(isEmail('customer@')).toBe(false);
    });

    it('should reject an empty string', () => {
        expect(isEmail('')).toBe(false);
    });

    it('should reject an email containing spaces', () => {
        expect(isEmail('customer name@example.com')).toBe(false);
    });

    it('should reject an email with multiple at symbols', () => {
        expect(isEmail('customer@@example.com')).toBe(false);
    });

    it('should reject an email without a domain extension', () => {
        expect(isEmail('customer@example')).toBe(false);
    });
});