import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ring-quarter',
  templateUrl: './ring-quarter.component.html',
  styleUrls: ['./ring-quarter.component.scss']
})
export class RingQuarterComponent {

  @Input() offset: string;
  @Input() color: string;


}
