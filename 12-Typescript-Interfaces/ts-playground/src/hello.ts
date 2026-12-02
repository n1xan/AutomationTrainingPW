// Define a User interface and a Clerk interface that extends it; 
// Create three test users

interface User {
  email: string;
  role: 'Citizen' | 'Clerk' | 'Supervisor';
}

interface Clerk extends User {
  department: string;
  canApprove: boolean;
}

export function main() {

    const clerk1: Clerk = {
    email: 'clerk1@city.test', 
    role: 'Clerk',
    department: 'Roads', 
    canApprove: true,
    };

    const clerk2: Clerk = {
    email: 'clerk2@city.test', 
    role: 'Clerk',
    department: 'Water', 
    canApprove: true,
    };

    const clerk3: Clerk = {
    email: 'clerk3@city.test', 
    role: 'Citizen',
    department: 'Water', 
    canApprove: true,
    };

    const userCollection: Clerk[] = [clerk1, clerk2, clerk3];

    console.log(clerk1, clerk2, clerk3);
}

main();