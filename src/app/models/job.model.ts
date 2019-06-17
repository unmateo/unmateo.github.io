export class Job {
  company: string;
  period: string;
  role: string;
  description: string;
  color: string;
  position: string;

  constructor(company: string, period: string, role: string, description: string, position: string, color?:string) {
    this.company = company;
    this.period = period;
    this.role = role;
    this.description = description;
    this.color = color? color:'black';
    this.position = position;
  }
}