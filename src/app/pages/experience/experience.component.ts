import { Component, OnInit } from '@angular/core';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent implements OnInit {
  jobs: Array<Job>;
  
  constructor() { }

  ngOnInit() {
    this.jobs = [
    new Job("Leafnoise", "Jun 2018 - Present", "Software Engineer", "Python, Angular, Flask, Redis, MongoDB", 'left', '#06aa56'),
    new Job("Hamburg Süd", "Jan 2015 - Jun 2018", "IT 3rd level support", "Active Directory, Powershell", 'right', '#e00606'),
    new Job("Ministerio de Agricultura", "Jan 2014 - Jan 2015", "IT 2nd level support", "Printers, Installation, Migrations", 'left'),
    new Job("Telecentro", "Jul 2013 - Jan 2014", "IT remote 2nd level support", "Internet services", 'right'),
    new Job("Globant", "Feb 2013 - Jun 2014", "Trainee", "Java development", 'left'),
    ]
  }

}

