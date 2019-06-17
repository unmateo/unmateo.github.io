export class Job {
  company: string;
  period: string;
  role: string;
  description: string;
  color: string;

  constructor(company: string, period: string, role: string, description: string, color?:string) {
    this.company = company;
    this.period = period;
    this.role = role;
    this.description = description;
    this.color = color? color:'black';
  }
}