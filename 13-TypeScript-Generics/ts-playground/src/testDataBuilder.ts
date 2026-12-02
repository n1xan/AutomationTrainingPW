import { ServiceRequest } from './types.ts';

const defaults: Omit<ServiceRequest, 'id'> = {
  title: 'Broken street light',
  category: 'Lighting',
  hoursOpen: 9,
  priority: 3,
  status: 'Submitted',
};

export function aRequest(overrides: Partial<ServiceRequest> = {}): ServiceRequest {
  return { id: nextId(), ...defaults, ...overrides };
}

const urgent = aRequest({ priority: 1  });
const resolved = aRequest({ status: 'Resolved', title: 'Fixed lamp' });

function nextId(): number {
    return Math.random();
}

function main() {
    console.log(`Urgent requests: ${JSON.stringify(urgent)}`)
    console.log(`Resolved requests: ${JSON.stringify(resolved)}`)
}

main();