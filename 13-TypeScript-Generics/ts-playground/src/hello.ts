import {ServiceRequest} from './types.ts'
import { aRequest } from './testDataBuilder.ts'

const request = "";

const text = JSON.stringify(request, null, 2);   // object → string
const back = JSON.parse(text) as ServiceRequest;   // string → object (trust!)

const someRequestWithLongTitle = aRequest({title:'sssssssssssssssssssssssssssssssssss'});
console.log(JSON.stringify(someRequestWithLongTitle));

// Dates do not survive the round trip:
type DateObj = {
    at: Date;
}
const obj: DateObj = { at: new Date() };


const dateString = JSON.stringify(obj); //{"at": "2026-04-123"}
const typedDateString = JSON.parse(dateString) as DateObj;   // a string


