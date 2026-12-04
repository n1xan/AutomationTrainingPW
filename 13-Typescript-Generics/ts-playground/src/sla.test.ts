import { describe, test, expect } from 'vitest';
import { slaHours, isOverdue } from './sla';
import { ServiceRequest } from './types';
import { toRequest } from './validation'
import { aRequest } from './utils/testDataBuilder';

describe('sla tests', () => {
  test('returns 4 hours for priority 1', () => {
    expect(slaHours(1)).toBe(4);
  });

  test('returns 24 hours for priority 4', () => {
    expect(slaHours(3)).toBe(24);
  });

  test('returns 72 hours for priority 5', () => {
    expect(slaHours(5)).toBe(72);
  });
  
  test('marks an open P1 request as overdue after 5 hours', () => {
        // Arrange
        const request: ServiceRequest = aRequest({priority: 1, hoursOpen: 5});

        // Act
        const result = isOverdue(request);

        // Assert
        expect(result).toBe(true);
    });

  test.each([
    aRequest({priority: 1}),
    aRequest({priority: 4}),
    aRequest({priority: 5}),
    aRequest({priority: 2}),
  ])('Request Parsing for valid requests by priority: $priority', (request: unknown) => {
    expect(() => { toRequest(request) }).not.toThrow(Error);
    expect(toRequest(request)).toBeDefined();
  })

  test('toRequest throws Error when Title with less than 4 sybmols is passed', () => {
        // Arrange
        const request: unknown = aRequest({title: "333"});

        // Act, Assert
        expect(() => { toRequest(request) }).toThrow('At least 5 characters');
    });

    test('toRequest throws Error when Priority not within 1-5 is passed', () => {
        // Arrange
        const request: unknown = aRequest({priority: 24235});

        // Act, Assert
        expect(() => { toRequest(request) }).toThrow('Priority not in range 1-5');
    });
});
