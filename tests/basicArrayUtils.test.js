import { describe, it, expect } from 'vitest';
import { isEmpty } from '../src/arrays/basicArrayUtils.js';

// Tests for checking whether the shopping cart is empty.
describe('isEmpty', () => {
    it('should return true for an empty array', () => {
        expect(isEmpty([])).toBe(true);
    });

    it('should return false for an array with one element', () => {
        expect(isEmpty(['Product A'])).toBe(false);
    });

    it('should return false for an array with multiple elements', () => {
        expect(isEmpty(['Product A', 'Product B'])).toBe(false);
    });

    it('should return false for an array containing a product object', () => {
        expect(isEmpty([{ id: 1, price: 19.99, quantity: 2 }])).toBe(false);
    });

    it('should return false for an array containing zero', () => {
        expect(isEmpty([0])).toBe(false);
    });

    it('should return false for an array containing an empty string', () => {
        expect(isEmpty([''])).toBe(false);
    });

    it('should return false for an array containing null', () => {
        expect(isEmpty([null])).toBe(false);
    });

    it('should return false for an array containing undefined', () => {
        expect(isEmpty([undefined])).toBe(false);
    });

    it('should return false for an array containing an empty array', () => {
        expect(isEmpty([[]])).toBe(false);
    });

    it('should return true after all products are removed', () => {
        const cart = ['Product A', 'Product B'];
        cart.pop();
        cart.pop();

        expect(isEmpty(cart)).toBe(true);
    });
});