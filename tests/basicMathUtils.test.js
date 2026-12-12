import { describe, it, expect } from 'vitest';
import { add, subtract, multiply } from '../src/math/basicMathUtils.js';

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

// Tests for subtraction used in discount and refund calculations.
describe('subtract', () => {
    it('should subtract two positive numbers', () => {
        expect(subtract(100, 20)).toBe(80);
    });

    it('should subtract zero', () => {
        expect(subtract(50, 0)).toBe(50);
    });

    it('should return zero for equal numbers', () => {
        expect(subtract(50, 50)).toBe(0);
    });

    it('should return a negative result', () => {
        expect(subtract(20, 50)).toBe(-30);
    });

    it('should subtract a negative number', () => {
        expect(subtract(50, -10)).toBe(60);
    });

    it('should subtract two negative numbers', () => {
        expect(subtract(-10, -5)).toBe(-5);
    });

    it('should subtract decimal numbers', () => {
        expect(subtract(19.99, 5.50)).toBeCloseTo(14.49);
    });
});

// Tests for multiplication used in product price and quantity calculations.
describe('multiply', () => {
    it('should multiply two positive numbers', () => {
        expect(multiply(25, 4)).toBe(100);
    });

    it('should multiply a number by zero', () => {
        expect(multiply(50, 0)).toBe(0);
    });

    it('should multiply zero by a number', () => {
        expect(multiply(0, 50)).toBe(0);
    });

    it('should multiply a number by one', () => {
        expect(multiply(50, 1)).toBe(50);
    });

    it('should multiply a positive and a negative number', () => {
        expect(multiply(10, -3)).toBe(-30);
    });

    it('should multiply two negative numbers', () => {
        expect(multiply(-5, -4)).toBe(20);
    });

    it('should multiply decimal numbers', () => {
        expect(multiply(19.99, 3)).toBeCloseTo(59.97);
    });
});