import { describe, it, expect } from 'vitest';
import { sum } from '../src/math/statisticsUtils.js';

// Tests for calculating shopping cart and order totals.
describe('sum', () => {
    it('should calculate the sum of positive numbers', () => {
        expect(sum([10, 20, 30])).toBe(60);
    });

    it('should calculate the sum of a single number', () => {
        expect(sum([50])).toBe(50);
    });

    it('should calculate the sum of zeros', () => {
        expect(sum([0, 0, 0])).toBe(0);
    });

    it('should calculate the sum of negative numbers', () => {
        expect(sum([-10, -20, -30])).toBe(-60);
    });

    it('should calculate the sum of positive and negative numbers', () => {
        expect(sum([100, -20, 30])).toBe(110);
    });

    it('should calculate the sum of decimal numbers', () => {
        expect(sum([19.99, 5.50, 10.25])).toBeCloseTo(35.74);
    });

    it('should calculate the sum of numbers including zero', () => {
        expect(sum([10, 0, 20])).toBe(30);
    });

    it('should calculate the sum of repeated numbers', () => {
        expect(sum([25, 25, 25, 25])).toBe(100);
    });

    it('should return zero for an empty array', () => {
        expect(sum([])).toBe(0);
    });
});