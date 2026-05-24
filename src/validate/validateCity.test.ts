import { validateCityName } from './validateCity';

describe('validateCityName', () => {
  test('выдаёт предупреждение при экранировании', () => {
    const result = validateCityName('<Moscow>');

    expect(result.isValid).toBe(false);
  });

  test('пропускает название с восклицательным знаком и дефисами', () => {
    const result = validateCityName('Saint-Louis-du-Ha! Ha!');

    expect(result.isValid).toBe(true);
  });

  test('пропускает название со спецсимволами', () => {
    const result = validateCityName('Ağrı');

    expect(result.isValid).toBe(true);
  });

  test('пропускает название из одной буквы', () => {
    const result = validateCityName('A');

    expect(result.isValid).toBe(true);
  });
});