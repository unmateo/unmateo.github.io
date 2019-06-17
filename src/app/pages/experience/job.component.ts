import { Component, OnInit, Input } from '@angular/core';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-job',
  templateUrl: './job.component.html',
  styleUrls: ['./experience.component.scss']
})
export class JobComponent implements OnInit {
  @Input() job: Job;

  constructor() {
  }

  ngOnInit() {
  }


}