export class Job {
  company: string;
  period: string;
  role: string;
  description: string;
  
  constructor(company: string, period: string, role: string, description: string) {
    this.company = company;
    this.period = period;
    this.role = role;
    this.description = description;
  }
}