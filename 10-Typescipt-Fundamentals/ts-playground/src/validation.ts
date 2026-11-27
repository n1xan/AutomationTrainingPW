import {ServiceRequest, Status} from './types.ts'

export function toRequest(value: unknown): ServiceRequest {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Must be an object');
  }
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'number') {
    throw new Error(`${v.id} - Must be a number`);
  }

  if (typeof v.title !== 'string' || v.title.length < 5) {
    throw new Error('At least 5 characters');
  }

  if (typeof v.priority !== 'number' || v.priority < 1 || v.priority > 5) {
    throw new Error('Priority not in range 1-5');
  }

  if (v.status != 'Submitted' && v.status != 'In Review' && v.status !=  'Resolved') {
    throw new Error('Status is not within expected values.');
  }

  if (typeof v.hoursOpen !== 'number' || v.hoursOpen < 0) {
    throw new Error('Cannot have negative hours open.');
  }

  return v as ServiceRequest;
}

export function validateAll(values: unknown[]) {

  const validValues: ServiceRequest[] = [];
  const invalidValues: unknown[] = [];

  for(let i = 0; i < values.length; i ++) {
    try {
      validValues.push(toRequest(values[i]));
    } catch(e) {
      invalidValues.push(values[i])
    }
  }

  return {validValues, invalidValues}
}
