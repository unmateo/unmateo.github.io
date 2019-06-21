import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-ring',
  templateUrl: './ring.component.html',
  styleUrls: ['./ring.component.scss']
})
export class RingComponent implements OnInit {
  
  @Input() colors: Array<string> = ["4CC790","eb992e","b24cc7","2e90eb"];

  constructor() { }

  ngOnInit() {
  }

}
