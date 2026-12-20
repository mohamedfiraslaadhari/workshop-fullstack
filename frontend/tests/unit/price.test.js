import { describe, it, expect } from 'vitest';
import { formatPrice } from '../../src/utils/price';

describe('formatPrice', () => {
  it('formate les centimes en euros', () => {
    expect(formatPrice(1299)).toBe('12.99 €');
  });

  it('gère zéro', () => {
    expect(formatPrice(0)).toBe('0.00 €');
  });

  it('gère les grands nombres', () => {
    expect(formatPrice(999999)).toBe('9999.99 €');
  });

  it('arrondit correctement', () => {
    expect(formatPrice(1299.99)).toBe('13.00 €');
  });
});