import { describe, it, expect } from 'vitest';
import { roundTo } from '../src/math/roundingUtils.js';

// Tests for rounding product prices, discounts and order totals.
describe('roundTo', () => {
    it('should round down to two decimal places', () => {
        expect(roundTo(19.994, 2)).toBe(19.99);
    });

    it('should round up to two decimal places', () => {
        expect(roundTo(19.996, 2)).toBe(20);
    });

    it('should round to one decimal place', () => {
        expect(roundTo(12.36, 1)).toBe(12.4);
    });

    it('should round to zero decimal places', () => {
        expect(roundTo(19.6, 0)).toBe(20);
    });

    it('should preserve an already rounded number', () => {
        expect(roundTo(19.99, 2)).toBe(19.99);
    });

    it('should round zero correctly', () => {
        expect(roundTo(0, 2)).toBe(0);
    });

    it('should round a negative number', () => {
        expect(roundTo(-12.346, 2)).toBe(-12.35);
    });

    it('should round to three decimal places', () => {
        expect(roundTo(12.3456, 3)).toBe(12.346);
    });

    it('should round a halfway value correctly', () => {
        expect(roundTo(12.125, 2)).toBe(12.13);
    });

    it('should handle floating-point rounding accurately', () => {
        expect(roundTo(1.005, 2)).toBe(1.01);
    });
});