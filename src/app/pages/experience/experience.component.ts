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
      new Job("Nubi", "Octuber 2018 - Present", "Software Engineer", "Developed high performance python APIs for fintech products on a docker based architecture. ", 'right', '#06aa56'),
      new Job("Leafnoise", "Jun 2018 - October 2018", "Software Engineer", "Project leader at a national government office. Used multiple technologies including Python, Angular, Flask, Redis and Docker. Responsible for development, deployment and maintenance processes.", 'left', '#06aa56'),
      new Job("Hamburg Süd", "Jan 2015 - Jun 2018", "IT & Facilities Support", "Worked on the team responsible for local IT & facilities operations. Active Directive management,  software implementations, purchases, data center support, OS installations and device management.", 'right', '#e00606'),
      new Job("Ministerio de Agricultura", "Jan 2014 - Jan 2015", "IT 2nd Level Support", "Software installations, backups, OS migrations", 'left'),
      new Job("Telecentro", "Jul 2013 - Jan 2014", "IT Remote Support", "Telephonic support agent for internet services provider.", 'right'),
      new Job("Globant", "Feb 2013 - May 2013", "Trainee Developer", "Participated on a Java development training program.", 'left'),
    ]
  }

}

