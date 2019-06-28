import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-ring',
  templateUrl: './ring.component.html',
  styleUrls: ['./ring.component.scss']
})
export class RingComponent implements OnInit {
  
  @Input() colors: Array<string>;
  @Input() color: string;
  @Input() icon: string;

  constructor() { }

  ngOnInit() {
    if (this.color){
      this.colors = [this.color, this.color, this.color, this.color]
    }
  }

}
