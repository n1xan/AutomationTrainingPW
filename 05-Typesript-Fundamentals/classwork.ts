const statuses1: string[] = ['Submitted', 'In Review', 'Resolved'];

statuses1[0];                    // 'Submitted'
statuses1[statuses1.length - 1];  // 'Resolved'
statuses1.at(-1);                // 'Resolved'
statuses1[5];                    // undefined
statuses1.length;                // 3

//----------------------------------------------------------------------------------------

const ids = ['REQ-1', 'REQ-2', 'REQ-3'];

ids.includes('REQ-2');     // true
ids.indexOf('REQ-3');      // 2
ids.indexOf('REQ-9');      // -1  (not found)
ids.join(', ');            // 'REQ-1, REQ-2, REQ-3'

'Roads,Lighting,Parks'.split(',');  // string[]

//----------------------------------------------------------------------------------------
const original = ['Citizen', 'Clerk'];
const sameArray = original;

const originalMember = original.pop();
sameArray.push('Admin');
console.log(original);   // ['Citizen', 'Clerk', 'Admin'] !

const copy = [...original];
const all = [...original, 'Supervisor'];


//----------------------------------------------------------------------------------------
const roles = ['Citizen', 'Clerk'];

// push: add to the end, returns the NEW LENGTH (not the array)
const len = roles.push('Admin');        // len = 3
// roles: ['Citizen', 'Clerk', 'Admin']

// pop: remove from the end, returns the REMOVED element
const last = roles.pop();               // last = 'Admin'
// roles: ['Citizen', 'Clerk']

// unshift: add to the start, returns the NEW LENGTH
roles.unshift('Guest');                 // 3
// roles: ['Guest', 'Citizen', 'Clerk']

// shift: remove from the start, returns the REMOVED element
const first = roles.shift();            // first = 'Guest'
// roles: ['Citizen', 'Clerk']




//----------------------------------------------------------------------------------------
function slaHours(priority: number): number {
  if (priority === 1) {
    return 4;
  }
  return priority <= 3 ? 24 : 72;
}

const hours = slaHours(2);   // 24
// slaHours('2');
// Error: Argument of type 'string' is not assignable
// to parameter of type 'number'



function formatRequest(id: number, title: string,
                       prefix = 'REQ', note?: string): string {
  const base = `${prefix}-${id}: ${title}`;
  return note ? `${base} (${note})` : base;
}

formatRequest(7, 'Pothole');          // 'REQ-7: Pothole'
formatRequest(7, 'Pothole', 'INC');   // 'INC-7: Pothole'
console.log(formatRequest(7, 'Pothole', 'INC', 'Large One'));


function logStatus(id: string, status: string | undefined) : void {
  if (!status) {
    console.log(`${id}: no status`);
    return;
  }
  console.log(`${id}: ${status}`);
}

//------------------------------------------------------------------------------
const isUrgent = (priority: number): boolean => priority <= 2;
console.log(() => priority <= 2);

const priority1 = 1;

const isNotUrgent = (): boolean => priority1 < 2;
const isNotUrgentVariable: boolean = priority1 < 2;

const toId = (n: number) => `REQ-${n}`;

const greet = (name: string) => {
  const time = new Date().getHours() < 12 ? 'morning' : 'day';
  return `Good ${time}, ${name}`;
};

// you already used one:
// test('title', async ({ page }) => { /* ... */ });
//------------------------------------------------------------------------------


function retry(times: number, action: () => boolean): boolean {
  for (let i = 0; i < times; i++) {
    if (action()) return true;
  }
  
  return false;
}

retry(5, () => Math.random() > 0)

console.log(retry(5, () => retry(5, () => Math.random() > 0)));





//------------------------------------------

// type ServiceRequest = {
//   readonly id: number;
//   title: string;
//   category: string;
//   priority: number;
//   assignee?: string;
// };

// const r: ServiceRequest = { id: 1, title: 'Pothole', category: 'Roads', priority: 3 };

// const counts = { Submitted: 4, 'In Review': 2, Resolved: 7 };

// Object.keys(counts);     // ['Submitted', 'In Review', 'Resolved']
// Object.values(counts);   // [4, 2, 7]

// for (const [a, b] of Object.entries(counts)) {
//   console.log(`${a}: ${b}`);
// }
