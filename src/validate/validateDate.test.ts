import { validateDate } from './validateDate';

describe('validateDate', () => {
  test('пропускает дату в формате ДД.ММ.ГГГГ', () => {
    const result = validateDate('25.12.2030');

    expect(result.isValid).toBe(true);
  });

  test('не пропускает спецсимволы', () => {
    const result = validateDate('25@12@2030');

    expect(result.isValid).toBe(false);
  });

  test('не пропускает буквенные значения', () => {
    const result = validateDate('aa.bb.cccc');

    expect(result.isValid).toBe(false);
  });

  test('выдаёт предупреждение для прошедшей даты', () => {
    const result = validateDate('01.01.2020');

    expect(result.isValid).toBe(false);
  });
});