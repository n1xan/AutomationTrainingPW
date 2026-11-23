//Write a function-free script that takes a priority (1–5) 
// and prints the SLA in hours using if / else if, 
// then rewrite it with switch

// let priority1: 1 | 2 | 3 | 4 | 5 | 6 = 0;

// // if prio >= 5 -> 1 day
// if (priority1 >= 5) {
//     console.log(`SLA is ${1 * 24} hours.`);
// } else if (priority1 >= 4) {
//     // if prio >= 4 -> 3 day
//     console.log(`SLA is ${3 * 24} hours.`);
// } else if(priority1 >= 2) {
//     console.log(`SLA is ${3 * 24} hours.`);
// } else if (priority1 >= 1) {
//     console.log(`When the time comes.`);
// } else {
//         console.log("Invalid Status");
// }

// switch (Number(priority1)) {
//     case 5:
//         console.log(`SLA is ${1 * 24} hours.`);
//         break;
//     case 4:
//         console.log(`SLA is ${3 * 24} hours.`);
//         break;
//     case 3:
//     case 2:
//         console.log(`SLA is ${3 * 24} hours.`);
//         break;
//     case 1:
//         console.log(`When the time comes.`);
//         break;
//     default:
//         console.log("Invalid Status");
// }

// if prio 3, 2 -> 7 day

for(let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("Supervizor")
    } else if (i % 3 === 0) {
        console.log("Clerk")
    } else if (i % 5 === 0) {
        console.log("Citizen")
    } else {
        console.log(i);
    }
}