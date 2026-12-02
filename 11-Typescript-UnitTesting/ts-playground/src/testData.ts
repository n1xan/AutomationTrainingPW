import { ServiceRequest } from './types.ts';

const defaults: Omit<ServiceRequest, 'id'> = {
  title: 'Broken street light',
  hoursOpen: 9,
  priority: 3,
  status: 'Submitted',
};

function nextId(): number {
    return Math.random();
}

export function aRequest(overrides: Partial<ServiceRequest> = {}): ServiceRequest {
  return { id: nextId(), ...defaults, ...overrides };
}