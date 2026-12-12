
import { describe, it, expect } from 'vitest';
import { add } from '../src/math/basicMathUtils.js';

// Tests for addition used in shopping cart calculations.
describe('add', () => {

    it('should add two positive numbers', () => {
        expect(add(80, 5)).toBe(85);
    });

    it('should add zero correctly', () => {
        expect(add(50, 0)).toBe(50);
    });

    it('should add a positive and a negative number', () => {
        expect(add(50, -10)).toBe(40);
    });

    it('should add two negative numbers', () => {
        expect(add(-5, -10)).toBe(-15);
    });

    it('should add decimal numbers', () => {
        expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it('should add two zeros', () => {
        expect(add(0, 0)).toBe(0);
    });

});
