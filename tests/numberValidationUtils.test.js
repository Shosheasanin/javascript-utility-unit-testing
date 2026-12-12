import { describe, it, expect } from 'vitest';
import { isInteger, inRange } from '../src/validation/numberValidationUtils.js';

// Tests for validating product quantities.
describe('isInteger', () => {
    it('should accept a positive integer', () => {
        expect(isInteger(5)).toBe(true);
    });

    it('should accept zero', () => {
        expect(isInteger(0)).toBe(true);
    });

    it('should accept a negative integer', () => {
        expect(isInteger(-5)).toBe(true);
    });

    it('should accept a whole number written as a decimal', () => {
        expect(isInteger(5.0)).toBe(true);
    });

    it('should reject a positive decimal number', () => {
        expect(isInteger(2.5)).toBe(false);
    });

    it('should reject a negative decimal number', () => {
        expect(isInteger(-2.5)).toBe(false);
    });

    it('should reject a numeric string', () => {
        expect(isInteger('5')).toBe(false);
    });

    it('should reject NaN', () => {
        expect(isInteger(NaN)).toBe(false);
    });

    it('should reject Infinity', () => {
        expect(isInteger(Infinity)).toBe(false);
    });

    it('should reject null', () => {
        expect(isInteger(null)).toBe(false);
    });

    it('should reject undefined', () => {
        expect(isInteger(undefined)).toBe(false);
    });

    it('should reject a boolean value', () => {
        expect(isInteger(true)).toBe(false);
    });
});

// Tests for validating quantity and discount ranges.
describe('inRange', () => {
    it('should accept a value within the range', () => {
        expect(inRange(5, 1, 10)).toBe(true);
    });

    it('should accept the minimum boundary', () => {
        expect(inRange(1, 1, 10)).toBe(true);
    });

    it('should accept the maximum boundary', () => {
        expect(inRange(10, 1, 10)).toBe(true);
    });

    it('should reject a value below the minimum', () => {
        expect(inRange(0, 1, 10)).toBe(false);
    });

    it('should reject a value above the maximum', () => {
        expect(inRange(11, 1, 10)).toBe(false);
    });

    it('should accept zero within the range', () => {
        expect(inRange(0, 0, 100)).toBe(true);
    });

    it('should accept a negative value within the range', () => {
        expect(inRange(-5, -10, 0)).toBe(true);
    });

    it('should accept a decimal value within the range', () => {
        expect(inRange(12.5, 0, 100)).toBe(true);
    });

    it('should accept a value when both boundaries are equal', () => {
        expect(inRange(5, 5, 5)).toBe(true);
    });

    it('should reject a value outside equal boundaries', () => {
        expect(inRange(6, 5, 5)).toBe(false);
    });

    it('should reject a value when the range is reversed', () => {
        expect(inRange(5, 10, 1)).toBe(false);
    });

    it('should reject NaN', () => {
        expect(inRange(NaN, 1, 10)).toBe(false);
    });
});