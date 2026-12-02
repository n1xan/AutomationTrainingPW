import { describe, test, expect } from 'vitest';
import { slaHours, isOverdue } from './sla';
import { ServiceRequest } from './types';
import { toRequest, ValidationError } from './validation'
import { aRequest } from './testData';

describe('sla tests', () => {
  test('returns 4 hours for priority 1', () => {
    expect(slaHours(1)).toBe(4);
  });

  test('returns 24 hours for priority 3', () => {
    // Arrange
    const priority = 3;
    const expectedValue = 24;

    // Act
    const actualValue = slaHours(priority);
    
    // Assert
    expect(actualValue).toBe(expectedValue);
  });

  test('returns 72 hours for priority 5', () => {
    expect(slaHours(5)).toBe(72);
  });
  
  test('marks an open P1 request as overdue after 5 hours', () => {
        // Arrange
        const request: ServiceRequest = aRequest({
            priority: 1, hoursOpen: 5
        });

        // Act
        const result = isOverdue(request);

        // Assert
        expect(result).toBe(true);
    });

  test.each([
    aRequest({ priority: 1}),
    aRequest({ priority: 4}),
    aRequest({ priority: 5}),
    aRequest({ priority: 2}),
  ])('Request Parsing for valid requests by priority: $priority', (request: unknown) => {

    expect(() => { toRequest(request) }).not.toThrow(ValidationError);
    
    expect(toRequest(request)).toBeDefined();
  })

  test('toRequest throws Error when Title with less than 4 sybmols', () => {
        // Arrange
        const request: unknown = aRequest({title: 'ttt'});

        // Act, Assert
        expect(() => { toRequest(request) }).toThrow('At least 5 characters');
    });

    test('toRequest throws Error when Priority not within 1-5 is passed', () => {
        // Arrange
        const request: unknown = aRequest({priority: 2134});

        // Act, Assert
        expect(() => { toRequest(request) }).toThrow('Priority not in range 1-5');
    });
});
