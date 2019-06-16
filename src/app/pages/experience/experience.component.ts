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
    new Job("Leafnoise", "June 2018 - Present", "Software Engineer", "Python, Angular, Redis")
    ]
  }

}
