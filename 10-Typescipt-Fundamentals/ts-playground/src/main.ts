import { readRequests } from './files.ts';
import { toRequest } from './validation.ts'
export {}

function main(): void {

   const raw = readRequests('src/data/requests.json');   // unknown[]
   const requests = toRequest(raw);
//   const { valid, invalid } = validateAll(raw);
//   const report = buildReport(valid);
//   printReport(report, invalid);
//   writeSummary('out/summary.json', report);
//   process.exitCode = invalid.length > 0 ? 1 : 0;
}

main();

//C:\GIT\AutomationTrainingPW\10-Typescipt-Fundamentals\ts-playground\data\requests.json