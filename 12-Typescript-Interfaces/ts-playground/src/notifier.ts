// Write a Notifier interface and an EmailNotifier class 
// that implements it (console.log is enough)
interface RequestsPage {
  searchRequests(term: string): void
  filterRequests(criteria: string, criteriaValue: string): void
  listExistingRequests(): void
  getTitle(): string;
}

class AllRequestsPage implements RequestsPage {
  createNewRequest(): void
  searchRequests(term: string): void
  filterRequests(criteria: string, criteriaValue: string): void
  listExistingRequests(): void
  getTitle() { return "All Service Requests {545}"}
}

class MyRequestsPage implements RequestsPage {
  createNewRequest(): void
  searchRequests(term: string): void
  filterRequests(criteria: string, criteriaValue: string): void
  listExistingRequests(): void
  createNewRequest(): void
  getTitle() { return "My Requests"}
}

interface Notifier {
  send(to: string, message: string): void
}

class EmailNotifier implements Notifier {
  send(to: string, message: string): void {
    console.log(`Sending Email to: ${to}... Message: ${message}`);
  }
}

class SmsNotifier implements Notifier {
  send(to: string, message: string): void {
    console.log(`Sending Sms to: ${to}... Message: ${message}`);
  }
}

export function main() {
    let notifier1: Notifier = new SmsNotifier();
    let notifier2: Notifier = new EmailNotifier();

    let notifiers: Notifier[] = [notifier1, notifier2];

    for(let i = 0; i < notifiers.length; i ++) {
      notifiers[i]?.send('John', 'Important Message, whatever channel you choose.');
    }

    console.log("Hello");
}

main();