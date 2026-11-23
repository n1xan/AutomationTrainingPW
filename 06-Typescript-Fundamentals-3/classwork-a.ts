// Define a ServiceRequest type 
// with id, title, category, priority, status and optional assignee. 
// Create an array of 6 requests

type ServiceRequestType = {
    readonly id: number,
    title: string,
    category: string,
    priority: number,
    status: 'ACTIVE' | 'SUBMITTED' | 'CLOSED',
    assignee?: string | null 
}

const collectionOfRequests: ServiceRequestType[] = []
//     {id: 2331, title: "Request Title 1", category: "Water supply", priority: 1, status: "ACTIVE"},
//     {id: 2332, title: "Request Title 2", category: "Water supply", priority: 2, status: "ACTIVE"},
//     {id: 2333, title: "Request Title 3", category: "Water supply", priority: 3, status: "CLOSED"},
//     {id: 2334, title: "Request Title 4", category: "Water supply", priority: 4, status: "ACTIVE"},
//     {id: 2335, title: "Request Title 5", category: "Water supply", priority: 5, status: "SUBMITTED"},
//     {id: 2336, title: "Request Title 6", category: "Water supply", priority: 6, status: "ACTIVE"},
//     {id: 2336, title: "Request Title 6", category: "Water supply", priority: 6, status: "ACTIVE", assignee: null},
// ]

for(let j = 0; j < 6; j++){
    const rr: ServiceRequestType = {
        id: 2331 + j, 
        title: `Request Title ${j + 1}`, 
        category: "Water supply", 
        priority: j % 2 == 0 ? 1 : 2,
        status: j % 3 == 0 ? 'ACTIVE' : 'CLOSED'
    };
    
    collectionOfRequests.push(rr);
}

console.log(collectionOfRequests);

const unassinedReq: ServiceRequestType = {id: 111, title: "Request Title 1", category: "Water supply", priority: 1, status: "ACTIVE"};

console.log(unassinedReq);
console.log(assigned(unassinedReq, 'clerk'))
console.log(unassinedReq);

function assigned(rrr: ServiceRequestType, name: string | null) : ServiceRequestType {
    const copyReq: ServiceRequestType = {...rrr, assignee: name}
    return copyReq;
}