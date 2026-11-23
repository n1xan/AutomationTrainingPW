//Define a ServiceRequest type with id, title, category, priority, status and optional assignee. 
type ServiceRequest  = {
    readonly id: number;
    title: string;
    category: string;
    priority: string;
    status: string;
    assignee?:string;
};

const sr1 : ServiceRequest = {
    id: 123,
    title: "SR1 Title",
    category: "Water Management",
    priority: "LOW",
    status: "Open"
}
console.log(`Service Request: ${sr1.title}`);

// Create an array of 6 requests
const reqestsCollection = [];
for (let index = 0; index < 6; index++) {
    const sr: ServiceRequest = {
        id: 123 + index,
        title: `SR${index} Title `,
        category: "Water Management",
        priority: index % 3 === 0 ? "LOW" : "HIGH",
        status: index % 2 === 0 ? "Open" : "Submitted"
    }

    reqestsCollection.push(sr);
}

console.log(reqestsCollection);

//Write assign(request, clerk) that returns a new request with the assignee set; prove the original is unchanged
const assign = (request2: ServiceRequest, role: string): ServiceRequest => ({...request2, assignee: role});

sr1.category = "Electricity";
console.log(assign(sr1, "clerk"));
console.log(sr1);

//Count the requests per status into an object { Submitted: n, ... } and print it with Object.entries
const submittedRequests = [];
const openRequests = [];

reqestsCollection.forEach( requ => {requ.status === "Submitted" ? submittedRequests.push(requ) : openRequests.push(requ)})

console.log(`Submitted: ${submittedRequests.length}, Open: ${openRequests.length}`);
