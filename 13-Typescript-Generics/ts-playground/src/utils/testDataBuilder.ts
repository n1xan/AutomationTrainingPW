import { ServiceRequest } from "../types";

const defaults: Omit<ServiceRequest, 'id'> = {
  title: 'Broken street light',
  priority: 3,
  hoursOpen: 6,
  status: 'Submitted',
};

export function aRequest(overrides: Partial<ServiceRequest> = {}): ServiceRequest {
  return { id: nextId(), ...defaults, ...overrides };
}

function nextId(): number {
    return Math.random();
}