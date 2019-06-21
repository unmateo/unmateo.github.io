import { Component, OnInit, Input, AfterViewInit, AfterViewChecked, AfterContentChecked } from '@angular/core';

@Component({
  selector: 'app-ring-quarter',
  templateUrl: './ring-quarter.component.html',
  styleUrls: ['./ring-quarter.component.scss']
})
export class RingQuarterComponent implements OnInit {

  @Input() offset: string;
  @Input() color: string;

  constructor() { }

  ngOnInit() {
    console.log(this.offset);
    console.log(this.color);
  }

}
